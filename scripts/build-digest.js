#!/usr/bin/env node
/* Static pre-render of the digest list, plus the page's live counts.

   Runs automatically on every Vercel deploy (vercel.json buildCommand →
   `npm run build`), so production always ships a fresh static block and
   fresh numbers. Running it manually (`node scripts/build-digest.js`) is
   only needed for LOCAL PREVIEW after updating data/recap.json.

   CI-safe: exits non-zero with a loud message if recap.json is missing,
   malformed, empty, or if the markers are gone from digest.html. A broken
   data file blocks the deploy instead of shipping a broken digest.

   TWO JOBS:

   1. STATIC BLOCK. Reads data/recap.json, renders the 10 most recent entries
   with EXACTLY the markup the client-side renderer in digest.html produces:
   same classes, so the same styles apply. The only intentional difference is
   a semantic <time datetime> element for the date, where the client renderer
   emits a <div>; both are the card's last child so they land in the same
   place. Rewrites everything between <!-- STATIC-DIGEST:START --> and
   <!-- STATIC-DIGEST:END --> in digest.html.

   2. DIGEST COUNTS. Every count the page displays is derived from
   data/recap.json here, never hand-edited, so the numbers advance on their
   own as the workflow merges new posts:
     - weekly-roundups: the HIGHEST roundup number parsed from the weekly
       titles ("Starknet roundup 233", "Starknet roundup 219-220" → 220).
       A count of weekly ENTRIES would be wrong twice over: double issues
       are one entry for two roundups, and the Substack archive only starts
       at roundup 51 (the earlier ones predate the publication), so the
       issue numbering is the real published total.
     - monthly-recaps: the count of entries titled "monthly recap". The
       numbering and the entry count agree here (the archive holds every
       recap from #1), and the build fails loudly if they ever diverge.
     - research-articles: the count of entries the shared classify() calls
       research, i.e. a title with neither "monthly recap" nor "roundup" in
       it. Same taxonomy as the page's filter pills, by construction.
   The values are stamped into every element carrying a data-count
   attribute; the numbers committed in digest.html are only the last stamp.

   3. DESCRIPTION AND BLOG POSTS (2026-12-24). The meta description (and
   its og/twitter twins) states the same three counts, and the Blog node of
   the ld+json lists the ten newest issues as BlogPosting items.

   Each card also carries the issue's subtitle and a small WebP rendition of
   its cover from Substack's image CDN, with width and height.

   Idempotent: running it twice produces the same file. On load, the page's
   JS replaces the whole static block with the full hydrated archive; without
   JS, these 10 entries stay readable. No dependencies. */

const fs = require('fs');
const path = require('path');
const ld = require('./lib/ld-json');

const ROOT = path.join(__dirname, '..', 'public');
const DATA = path.join(ROOT, 'data', 'recap.json');
const PAGE = path.join(ROOT, 'digest.html');
const START = '<!-- STATIC-DIGEST:START -->';
const END = '<!-- STATIC-DIGEST:END -->';
const N = 10;

/* ---- mirrors of the client renderer's helpers (keep in sync with digest.html) ---- */
const SUBSTACK_URL = 'https://starknetresearch.substack.com/';
const MN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const CAT_LABELS = { monthly: 'Monthly digest', weekly: 'Weekly digest', research: 'Research' };
const esc = s => String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const escA = s => esc(s).replace(/"/g,'&quot;');
function classify(title){
  const t = (title || '').toLowerCase();
  if (t.indexOf('monthly recap') !== -1) return 'monthly';
  if (t.indexOf('roundup') !== -1) return 'weekly';
  return 'research';
}
const fmtDate = d => MN[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
/* (2026-12-24) the issue's own one-line summary (its Substack subtitle),
   cut at a word near 180 characters */
function excerpt(text, n){
  const t = String(text || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (t.length <= n) return t;
  let cut = t.slice(0, n);
  const sp = cut.lastIndexOf(' ');
  if (sp > 60) cut = cut.slice(0, sp);
  return cut.replace(/[\s,.;:!?-]+$/, '') + '…';
}
/* (2026-12-24) covers: a small WebP rendition through Substack's own image
   CDN instead of the original (one weekly cover was a 1.2 MB PNG). A
   substackcdn fetch URL keeps its signature and gets width, format and
   quality parameters; a bare S3 URL is wrapped in the same fetch path. The
   width and height come from the size Substack writes into the file name. */
const COVER_T = w => 'w_' + w + ',c_limit,f_webp,q_auto:good,fl_progressive:steep';
function coverSrc(url, w){
  if (!url) return '';
  const m = /^(https:\/\/substackcdn\.com\/image\/fetch\/)([^/]*)\/(.+)$/.exec(url);
  if (m) { const sig = (/^\$s_![^!]*!/.exec(m[2]) || [''])[0]; return m[1] + (sig ? sig + ',' : '') + COVER_T(w) + '/' + m[3]; }
  if (/^https:\/\/substack-post-media\.s3\.amazonaws\.com\//.test(url)) return 'https://substackcdn.com/image/fetch/' + COVER_T(w) + '/' + encodeURIComponent(url);
  return url;
}
function coverImg(url, first){
  let dims = /_(\d+)x(\d+)\.\w+$/.exec(decodeURIComponent(url));
  let w = 640, h = 360;
  if (dims) { const W = +dims[1], H = +dims[2]; w = Math.min(640, W); h = Math.round(w * H / W); }
  const small = coverSrc(url, 640);
  const set = small === url ? '' : ' srcset="' + escA(small) + ' 640w, ' + escA(coverSrc(url, 1280)) + ' 1280w" sizes="(max-width: 820px) 100vw, (max-width: 1240px) 50vw, 33vw"';
  return '<img src="' + escA(small) + '"' + set + ' width="' + w + '" height="' + h + '" loading="' + (first ? 'eager' : 'lazy') + '" decoding="async" alt="">';
}

let COVER_N = {};
function cardHTML(post, i){
  const d = new Date(post.post_date || post.published_at || post.date || 0);
  const title = post.title || '(untitled)';
  const link = post.canonical_url || (post.slug ? SUBSTACK_URL + 'p/' + post.slug : SUBSTACK_URL);
  const cover = post.cover_image || '';
  const cat = classify(title);
  const desc = excerpt(post.subtitle || post.description, 180);
  /* (2026-11-20) recent weekly roundups reuse one Substack cover, so where a
     cover is shared the issue number is set over it (a cover of its own is
     left clear); keep in sync with digest.html */
  const issue = cat === 'weekly' && cover && (COVER_N[cover] || 0) > 1 ? (/roundup\s*#?(\d+)/i.exec(title) || [])[1] || '' : '';
  const dateHtml = isNaN(d.getTime()) || !d.getTime() ? '' :
    '<time class="dgw-date" datetime="' + d.toISOString().slice(0, 10) + '">' + esc(fmtDate(d)) + '</time>';
  return '<a class="recap-card dgw-card" data-umami-event="digest-entry-click" data-cat="' + cat + '" href="' + escA(link) + '" target="_blank" rel="noopener">' +
    '<span class="recap-cover dgw-cover">' + (cover ? coverImg(cover, i === 0) : '') + (issue ? '<span class="dgw-issue" aria-hidden="true"><small>No.</small>' + esc(issue) + '</span>' : '') + '</span>' +
    '<span class="dgw-top">' +
      '<span class="dgw-cat">' + CAT_LABELS[cat] + '</span>' +
    '</span>' +
    '<span class="dgw-title">' + esc(title) + ' <span class="dgw-ext" aria-hidden="true">↗</span></span>' +
    (desc ? '<span class="dgw-desc">' + esc(desc) + '</span>' : '') +
    dateHtml +
  '</a>';
}

/* ---- CI validation: fail the build loudly rather than ship a broken digest ---- */
function die(msg){ console.error('build-digest FAILED: ' + msg); process.exit(1); }
if (!fs.existsSync(DATA)) die('data/recap.json not found');
if (!fs.existsSync(PAGE)) die('digest.html not found');
let raw;
try { raw = JSON.parse(fs.readFileSync(DATA, 'utf8')); }
catch (e) { die('data/recap.json is not valid JSON: ' + e.message); }
if (!Array.isArray(raw) || raw.length === 0) die('data/recap.json must be a non-empty array (got ' + (Array.isArray(raw) ? 'empty array' : typeof raw) + ')');
raw.forEach(p => { if (p && p.cover_image) COVER_N[p.cover_image] = (COVER_N[p.cover_image] || 0) + 1; });
const bad = raw.findIndex(p => !p || typeof p !== 'object' || !(p.title || p.canonical_url || p.slug));
if (bad !== -1) die('data/recap.json entry #' + bad + ' has neither title nor a resolvable URL');

const posts = raw
  .slice()
  .sort((a, b) => new Date(b.post_date || b.published_at || b.date || 0) - new Date(a.post_date || a.published_at || a.date || 0))
  .slice(0, N);
if (posts.length === 0) die('no posts to render');

/* ---- the displayed counts, derived from the same data (see the header) ---- */
let weeklyRoundups = 0;   // highest roundup number in the archive's titles
let monthlyRecaps = 0;    // count of monthly recap entries
let monthlyMaxNum = 0;    // highest recap number, cross-check only
let researchArticles = 0; // count of entries classify() marks research
for (const p of raw) {
  const cat = classify(p.title);
  if (cat === 'weekly') {
    // "roundup 233" and the double issues "roundup 219-220" both parse; the
    // range's END is the number the issue ran to
    const m = /roundup\s*#?\s*(\d+)(?:\s*-\s*(\d+))?/i.exec(p.title || '');
    if (m) weeklyRoundups = Math.max(weeklyRoundups, +(m[2] || m[1]));
  } else if (cat === 'monthly') {
    monthlyRecaps++;
    const m = /recap\s*#\s*(\d+)/i.exec(p.title || '');
    if (m) monthlyMaxNum = Math.max(monthlyMaxNum, +m[1]);
  } else {
    researchArticles++;
  }
}
if (!weeklyRoundups) die('no roundup number could be parsed from any weekly title');
if (!monthlyRecaps) die('no monthly recap entries in data/recap.json');
if (!researchArticles) die('no research entries in data/recap.json (classify() found nothing outside roundups and recaps)');
if (monthlyMaxNum && monthlyMaxNum !== monthlyRecaps)
  die('monthly recap numbering (#' + monthlyMaxNum + ') and entry count (' + monthlyRecaps + ') disagree: a recap is missing from or duplicated in the data');

const COUNTS = { 'weekly-roundups': weeklyRoundups, 'monthly-recaps': monthlyRecaps, 'research-articles': researchArticles };

const block = START +
  '\n    <!-- Pre-rendered from data/recap.json: regenerated automatically on deploy (npm run build). Run node scripts/build-digest.js for local preview. -->\n    ' +
  posts.map((p, i) => cardHTML(p, i)).join('\n    ') + '\n    ' + END;

let page = fs.readFileSync(PAGE, 'utf8');
const si = page.indexOf(START), ei = page.indexOf(END);
if (si < 0 || ei < 0 || ei < si) die('STATIC-DIGEST markers not found (or reversed) in digest.html');
page = page.slice(0, si) + block + page.slice(ei + END.length);

/* stamp every data-count element; each key must hit at least once, so a
   reworded page that drops a marker fails the build instead of shipping a
   number that silently stops advancing */
for (const key of Object.keys(COUNTS)) {
  let hits = 0;
  page = page.replace(
    new RegExp('(<[^>]*\\bdata-count="' + key + '"[^>]*>)[^<]*(</)', 'g'),
    (_, open, close) => { hits++; return open + COUNTS[key] + close; }
  );
  if (!hits) die('no data-count="' + key + '" element found in digest.html');
}

/* ---- the description carries the same three counts (2026-12-24) ----
   In the meta description, og:description and twitter:description.
   src/app/digest/route.ts re-stamps the numbers hourly from the live feed
   by matching this sentence's shape, so keep "<n> weekly roundups, <n>
   monthly recaps and <n> research pieces" intact if the wording changes. */
const DESC = 'Every week of Starknet shipping: ' + weeklyRoundups + ' weekly roundups, ' + monthlyRecaps +
  ' monthly recaps and ' + researchArticles + ' research pieces from the Starknet Research newsletter, newest first.';
let descHits = 0;
page = page.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(")/g,
  (_, a, b) => { descHits++; return a + escA(DESC) + b; });
if (descHits !== 3) die('expected 3 description metas in digest.html, found ' + descHits);

/* ---- the Blog node lists the ten newest issues (2026-12-24) ---- */
const BLOG_ID = 'https://starknetthesis.io/digest#newsletter';
let blogHits = 0;
page = ld.editBlocks(page, body => {
  const node = ld.nodes(body).find(n => n.node['@id'] === BLOG_ID);
  if (!node) return body;
  blogHits++;
  return ld.setMember(body, node.s, 'blogPost', posts.map(p => {
    const d = new Date(p.post_date || p.published_at || p.date || 0);
    const item = { '@type': 'BlogPosting', headline: p.title || '(untitled)', url: p.canonical_url || (p.slug ? SUBSTACK_URL + 'p/' + p.slug : SUBSTACK_URL) };
    if (d.getTime()) item.datePublished = d.toISOString().slice(0, 10);
    item.author = { '@id': 'https://starknetthesis.io/#lyskey' };
    return item;
  }));
});
if (!blogHits) die('the Blog node (' + BLOG_ID + ') is missing from the ld+json');

fs.writeFileSync(PAGE, page);

/* ---- /about states the same three counts and the archive's first date
   (2026-12-24): every data-count element and the <time data-first-issue> */
const ABOUT = path.join(ROOT, 'about.html');
if (fs.existsSync(ABOUT)) {
  let about = fs.readFileSync(ABOUT, 'utf8');
  for (const key of Object.keys(COUNTS)) {
    about = about.replace(new RegExp('(<[^>]*\\bdata-count="' + key + '"[^>]*>)[^<]*(</)', 'g'), (_, open, close) => open + COUNTS[key] + close);
  }
  const first = raw.map(p => new Date(p.post_date || p.published_at || p.date || 0)).filter(d => d.getTime()).sort((a, b) => a - b)[0];
  if (first) {
    const LONG = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const iso = first.toISOString().slice(0, 10);
    const long = first.getUTCDate() + ' ' + LONG[first.getUTCMonth()] + ' ' + first.getUTCFullYear();
    about = about.replace(/<time datetime="[^"]*" data-first-issue>[^<]*<\/time>/, '<time datetime="' + iso + '" data-first-issue>' + long + '</time>');
  }
  fs.writeFileSync(ABOUT, about);
  console.log('about.html: counts and first issue stamped');
}
console.log('digest.html: static block rebuilt with ' + posts.length + ' entries (latest: ' + (posts[0] && posts[0].title) + ')');
console.log('digest.html: counts stamped: weekly-roundups ' + weeklyRoundups + ', monthly-recaps ' + monthlyRecaps + ', research-articles ' + researchArticles);
