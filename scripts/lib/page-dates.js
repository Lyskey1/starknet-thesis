'use strict';
/* One date per page (2026-12-24): the single source of every "last
   modified" the site publishes. Read by scripts/build-page-meta.js (the
   visible "Updated" line and the JSON-LD dates), scripts/build-sitemap.js
   (<lastmod>) and scripts/build-agent-files.js (the Markdown copies,
   llms.txt and thesis.json), so the four can never disagree again.

   A page's date is the newest of:

     1. its last CONTENT commit: the newest git commit that touched one of
        its source files (SOURCES) and changed something other than build
        output. A commit is skipped when the file, with the generated parts
        blanked out (see normalize()), reads the same before and after it:
        that drops the digest workflow's static-block refreshes, the
        ecosystem directory rebuilds, the count stamps, and this stamping
        itself (the PAGE-META line and the JSON-LD dates);
     2. the newest item the page prints from a data file: the newest post in
        data/recap.json (/ and /digest), the newest entry for that page in
        data/news.json (/privacy, /quantum, /btcfi), the last commit of
        data/ecosystem.json (/ecosystem);
     3. the date already stamped in the page (the PAGE-META <time>, else
        the JSON-LD dateModified) and the committed sitemap <lastmod>, so a
        date never moves backwards.

   GIT HISTORY MAY BE SHALLOW. Vercel clones shallow unless the project sets
   VERCEL_DEEP_CLONE=true. A shallow boundary commit looks as if it added
   every file, so its date says nothing: when the walk reaches one, the git
   date is "unknown" and items 2 and 3 decide alone. Same when git is
   missing altogether.

   Dates are UTC calendar days, written YYYY-MM-DD. No dependencies. */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const PUB = path.join(ROOT, 'public');
const ORIGIN = 'https://starknetthesis.io';

/* route -> page file (null for the React landing), its git sources, and
   the data that can date it */
const PAGES = [
  { route: '/', file: null, sources: ['src/views', 'src/data', 'src/components', 'src/app/page.tsx', 'src/app/layout.tsx'], recap: true },
  { route: '/privacy', file: 'privacy.html', news: 'privacy' },
  { route: '/quantum', file: 'quantum.html', news: 'quantum' },
  { route: '/btcfi', file: 'btcfi.html', news: 'btcfi' },
  { route: '/strk', file: 'strk.html' },
  { route: '/ecosystem', file: 'ecosystem.html', dataGit: ['public/data/ecosystem.json'] },
  { route: '/digest', file: 'digest.html', recap: true },
  { route: '/about', file: 'about.html' },
  { route: '/l1', file: 'l1.html' },
  { route: '/answers', file: 'answers.html' },
];
for (const p of PAGES) if (p.file && !p.sources) p.sources = ['public/' + p.file];

const day = (ms) => new Date(ms).toISOString().slice(0, 10);
const maxDay = (list) => list.filter(Boolean).sort().pop() || null;
const isDay = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);

const git = (args) => {
  try { return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }); }
  catch { return null; }
};

/* the shallow boundary, whose commits date nothing */
function shallowSet() {
  const out = new Set();
  const gitDir = (git(['rev-parse', '--git-dir']) || '').trim();
  if (!gitDir) return out;
  try { fs.readFileSync(path.resolve(ROOT, gitDir, 'shallow'), 'utf8').split('\n').forEach((l) => l.trim() && out.add(l.trim())); }
  catch { /* full history */ }
  return out;
}

/* ---------------- what counts as build output inside a page ----------------
   The marker blocks that scripts write, the count stamps, and inside the
   JSON-LD the generated fields. The text is only compared, never written,
   so reformatting it here is free. */
const GENERATED_BLOCKS = ['PAGE-META', 'STATIC-DIGEST', 'STATIC-ECO'];
const LD_GENERATED = ['dateModified', 'datePublished', 'itemListElement', 'numberOfItems', 'blogPost'];
function normalize(src) {
  let s = src;
  for (const name of GENERATED_BLOCKS) {
    s = s.replace(new RegExp('<!-- ' + name + ':START -->[\\s\\S]*?<!-- ' + name + ':END -->', 'g'), '<!-- ' + name + ' -->');
  }
  s = s.replace(/\/\* VIDEOS:(\w+):START \*\/[\s\S]*?\/\* VIDEOS:\1:END \*\//g, '/* VIDEOS */');
  s = s.replace(/(\bdata-count="[^"]*"[^>]*>)[^<]*</g, '$1<');
  /* the ecosystem title counts, written by build-ecosystem.js */
  s = s.replace(/Starknet Ecosystem: \d+ Projects and \d+ Voices/g, 'Starknet Ecosystem: N Projects and N Voices');
  s = s.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, a, body, c) => {
    try {
      const strip = (v) => {
        if (Array.isArray(v)) return v.map(strip);
        if (v && typeof v === 'object') {
          const o = {};
          for (const k of Object.keys(v)) if (!LD_GENERATED.includes(k)) o[k] = strip(v[k]);
          /* the Person node is stamped whole by build-page-meta.js */
          if (o['@type'] === 'Person' && o['@id'] === ORIGIN + '/#lyskey') return { '@id': o['@id'] };
          return o;
        }
        return v;
      };
      return a + JSON.stringify(strip(JSON.parse(body))) + c;
    } catch { return all; }
  });
  return s;
}

/* ---------------- git dates ---------------- */
const cache = new Map();
/* newest commit (ms) that changed real content in one of `paths`; null when
   unknown (no git, a shallow boundary reached first, or no history) */
function contentCommitDate(paths, { normalizeFiles = true } = {}) {
  const key = paths.join('|') + normalizeFiles;
  if (cache.has(key)) return cache.get(key);
  const shallow = shallowSet();
  const log = git(['log', '--format=%H %ct', '-n', '60', '--', ...paths]);
  let result = null;
  if (log) {
    for (const line of log.trim().split('\n').filter(Boolean)) {
      const [sha, ts] = line.split(' ');
      if (shallow.has(sha)) break;
      if (normalizeFiles && touchesOnlyGenerated(sha, paths)) continue;
      const ms = Number(ts) * 1000;
      if (isFinite(ms) && ms > 0) { result = ms; break; }
    }
  }
  cache.set(key, result);
  return result;
}

/* true when every .html among the files `sha` changed under `paths` reads
   the same before and after once the generated parts are blanked, and the
   commit changed nothing else under `paths` */
function touchesOnlyGenerated(sha, paths) {
  const changed = (git(['diff-tree', '--no-commit-id', '--name-only', '-r', '--root', sha, '--', ...paths]) || '').trim().split('\n').filter(Boolean);
  if (!changed.length) return false;
  for (const f of changed) {
    if (!f.endsWith('.html')) return false;
    const after = git(['show', sha + ':' + f]);
    const before = git(['show', sha + '^:' + f]);
    if (after == null || before == null) return false;
    if (normalize(after) !== normalize(before)) return false;
  }
  return true;
}

/* first commit that added the page's first source file (ms), or null */
function firstCommitDate(paths) {
  const shallow = shallowSet();
  if (shallow.size) return null; // the boundary would pose as the creation
  const log = git(['log', '--diff-filter=A', '--format=%ct', '--', ...paths]);
  if (!log) return null;
  const all = log.trim().split('\n').map(Number).filter((n) => isFinite(n) && n > 0);
  return all.length ? Math.min(...all) * 1000 : null;
}

/* ---------------- data dates ---------------- */
function readJson(rel) {
  try { return JSON.parse(fs.readFileSync(path.join(PUB, rel), 'utf8')); } catch { return null; }
}
function newestRecapDay() {
  const posts = readJson('data/recap.json');
  if (!Array.isArray(posts)) return null;
  const times = posts.map((p) => Date.parse(p && p.post_date)).filter(isFinite);
  return times.length ? day(Math.max(...times)) : null;
}
/* news dates are written by hand ("3 December, 2026", "Jul 16, 2026",
   "May 2026"); read as the calendar day they name */
function newsDay(s) {
  const t = Date.parse(String(s || '').replace(/(\d+) (\w+),/, '$2 $1,'));
  if (!isFinite(t)) return null;
  const d = new Date(t);
  const pad = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}
function newestNewsDay(key) {
  const news = readJson('data/news.json');
  const list = (news && news[key]) || [];
  const today = day(Date.now());
  return maxDay(list.map((t) => newsDay(t && t.date)).filter((d) => d && d <= today));
}

/* ---------------- stamped dates ---------------- */
function stampedDay(file) {
  if (!file) return null;
  let src;
  try { src = fs.readFileSync(path.join(PUB, file), 'utf8'); } catch { return null; }
  const meta = src.match(/<!-- PAGE-META:START -->[\s\S]*?<time datetime="(\d{4}-\d{2}-\d{2})"[\s\S]*?<!-- PAGE-META:END -->/);
  const ld = [...src.matchAll(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/g)].map((m) => m[1]);
  return maxDay([meta && meta[1], ...ld]);
}
function landingStampedDay() {
  const j = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'generated', 'page-dates.json'), 'utf8')); } catch { return null; } })();
  return j && j['/'] && isDay(j['/'].dateModified) ? j['/'].dateModified : null;
}
function sitemapDays() {
  const out = {};
  try {
    const xml = fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
      out[m[1].replace(ORIGIN, '').replace(/\/$/, '') || '/'] = m[2].slice(0, 10);
    }
  } catch { /* no sitemap yet */ }
  return out;
}

/* ---------------- the answer ---------------- */
let memo = null;
function pageDates() {
  if (memo) return memo;
  const sm = sitemapDays();
  const recap = newestRecapDay();
  const out = {};
  for (const p of PAGES) {
    const parts = {};
    const g = contentCommitDate(p.sources);
    parts.git = g ? day(g) : null;
    if (p.recap) parts.recap = recap;
    if (p.news) parts.news = newestNewsDay(p.news);
    if (p.dataGit) { const d = contentCommitDate(p.dataGit, { normalizeFiles: false }); parts.data = d ? day(d) : null; }
    parts.stamped = p.file ? stampedDay(p.file) : landingStampedDay();
    parts.sitemap = sm[p.route] || null;
    const modified = maxDay(Object.values(parts));
    const first = firstCommitDate(p.sources);
    out[p.route] = {
      route: p.route,
      file: p.file,
      url: ORIGIN + (p.route === '/' ? '/' : p.route),
      dateModified: modified,
      firstCommit: first ? day(first) : null,
      gitKnown: !!parts.git,
      parts,
    };
  }
  memo = out;
  return out;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/* "2026-12-24" -> "24 December 2026" */
function longDay(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return d + ' ' + MONTHS[m - 1] + ' ' + y;
}

module.exports = { pageDates, longDay, normalize, PAGES, ORIGIN };
