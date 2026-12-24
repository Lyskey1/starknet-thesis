#!/usr/bin/env node
/* The "For AI agents" layer (2026-12-04).

   Writes, into public/, from the same sources the human pages are built
   from (never hand-written, so it cannot drift):

     index.md, privacy.md, quantum.md, btcfi.md, strk.md, ecosystem.md,
     digest.md   a Markdown copy of each page, in reading order, every tab
                 panel and accordion body included, sourced claims with
                 their source and check date;
     thesis.json the site as data: pages, sections, data files;
     llms.txt    the llms.txt index, pointing agents at the copies above.

   Runs in `npm run build` after build-search-index.js and before
   `next build`, so the files exist before Next copies public/. It reads
   the static pages AFTER build-digest.js, build-ecosystem.js,
   build-privacy-matrix.js, build-videos.js and build-page-meta.js have
   stamped them. Every "Last modified" comes from scripts/lib/page-dates.js,
   the one date source the pages, their JSON-LD and the sitemap share.

   The landing is a React route, so its copy cannot be read from HTML
   before `next build`. It is composed instead from the modules the route
   renders (src/data/home.ts, src/data/perishable.ts and the src/lib/data
   readers, transpiled here with the repo's own TypeScript), plus the few
   literal lines of the hero, read from its .tsx with the TypeScript parser.

   The build FAILS if a copy carries an HTML tag, an undecoded entity,
   "undefined" or "[object Object]", if a page's h2/h3 heading is missing
   from its copy, if a copy is larger than its page, or if any author
   string other than Lyskey appears. No dependencies beyond typescript,
   which the repo already has for `next build`. */
'use strict';
const fs = require('fs');
const path = require('path');
const { Converter, finish, decode, norm, hasClass, findAll, walk } = require('./lib/html-to-md');
const { pageDates } = require('./lib/page-dates');

const ROOT = path.join(__dirname, '..');
const PUB = path.join(ROOT, 'public');
const ORIGIN = 'https://starknetthesis.io';
const AUTHOR = 'Lyskey';
const LIVE_LINE = 'Figures marked live are refreshed in the browser; the values here are the last ones committed to the site.';

const PAGES = [
  { slug: '', file: null, md: 'index.md', route: '/', label: 'Overview', live: 'The hero’s three figures are fetched live when the page loads and when it regenerates (hourly); no value for them is committed to the site, so this copy lists their sources instead.' },
  { slug: 'privacy', file: 'privacy.html', md: 'privacy.md', route: '/privacy', label: 'Privacy', news: 'privacy', live: true },
  { slug: 'quantum', file: 'quantum.html', md: 'quantum.md', route: '/quantum', label: 'Quantum', news: 'quantum', live: true },
  { slug: 'btcfi', file: 'btcfi.html', md: 'btcfi.md', route: '/btcfi', label: 'BTCFi', news: 'btcfi', live: true },
  { slug: 'strk', file: 'strk.html', md: 'strk.md', route: '/strk', label: 'STRK', live: true },
  { slug: 'ecosystem', file: 'ecosystem.html', md: 'ecosystem.md', route: '/ecosystem', label: 'Ecosystem' },
  { slug: 'digest', file: 'digest.html', md: 'digest.md', route: '/digest', label: 'Digest', live: true },
  { slug: 'about', file: 'about.html', md: 'about.md', route: '/about', label: 'About' },
  { slug: 'l1', file: 'l1.html', md: 'l1.md', route: '/l1', label: 'Starknet L1' },
  { slug: 'answers', file: 'answers.html', md: 'answers.md', route: '/answers', label: 'Answers' },
];
const pageUrl = (p) => ORIGIN + (p.route === '/' ? '/' : p.route);
const mdUrl = (p) => ORIGIN + '/' + p.md;
const JSON_URL = ORIGIN + '/thesis.json';
const LLMS_URL = ORIGIN + '/llms.txt';

const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(PUB, rel), 'utf8'));
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

/* ---------------- shared page facts ---------------- */
/* one date per page, the same the page prints under its h1 (2026-12-24) */
const DATES = pageDates();
const LASTMOD = Object.fromEntries(Object.entries(DATES).map(([route, d]) => [route, d.dateModified]));

function headFacts(src) {
  const title = decode((src.match(/<title>([^<]*)<\/title>/) || [])[1] || '').trim();
  const description = decode((src.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '').trim();
  const dm = src.match(/"dateModified"\s*:\s*"([^"]+)"/);
  return { title, description, dateModified: dm ? dm[1].slice(0, 10) : null };
}

/* the site's disclosure, verbatim from the pages' legal line */
const DISCLOSURE = (() => {
  const src = fs.readFileSync(path.join(PUB, 'quantum.html'), 'utf8');
  const m = src.match(/<p class="vc-legal">([^<]+)<\/p>/);
  if (!m) throw new Error('build-agent-files: the footer disclosure (.vc-legal) is missing from quantum.html');
  return norm(decode(m[1]));
})();

function header(p, facts, extra) {
  const lines = [
    `# ${facts.title}`,
    '',
    facts.description,
    '',
    `- Page: ${pageUrl(p)}`,
    `- Last modified: ${facts.dateModified}`,
    `- Author: ${AUTHOR}`,
    `- Disclosure: ${DISCLOSURE}`,
  ];
  if (p.live) lines.push(`- Live numbers: ${typeof p.live === 'string' ? p.live : LIVE_LINE}`);
  if (extra) lines.push(...extra);
  lines.push('- Section anchors are written {#id}: append #id to the page URL to cite a section.');
  return lines.join('\n');
}
const footerLine = (p) => `---\n\nSource page: ${pageUrl(p)} · Index for agents: ${LLMS_URL} · Site as JSON: ${JSON_URL}\n`;

/* ---------------- per-page hooks (data the page renders from JSON) ---------------- */
function newsBlocks(key) {
  const when = (t) => { const d = Date.parse(String(t.date || '').replace(/(\d+) (\w+),/, '$2 $1,')); return isFinite(d) ? d : -Infinity; };
  const news = (readJson('data/news.json')[key] || []).map((t, i) => ({ t, i })).sort((a, b) => when(b.t) - when(a.t) || a.i - b.i).map((x) => x.t);
  if (!news.length) return [];
  const lines = news.map((t) => {
    const title = norm(t.title || t.fallbackText || '');
    return `- ${t.date ? t.date + ': ' : ''}${t.url ? `[${title}](${t.url})` : title}`;
  });
  return [{ type: 'raw', text: lines.join('\n') }];
}

/* strk: the numbers dashboard's metric registry (`const M=[...]` in the
   page's script): label, seeded value, source. The chart and chips are
   drawn from it in the browser, so the HTML holds no values for them. */
function strkMetrics(src) {
  const m = src.match(/const M=\[([\s\S]*?)\n\];/);
  if (!m) throw new Error('build-agent-files: strk.html metric registry (const M=[...]) not found');
  const rows = [];
  for (const line of m[1].split('\n')) {
    const k = line.match(/^\s*\{k:'([^']+)',label:'([^']+)',type:'([^']+)'(?:,value:(-?[\d.]+))?/);
    if (!k) continue;
    const src2 = line.match(/source:\{name:'([^']+)',url:'([^']+)'\}/);
    rows.push({ label: k[2], type: k[3], value: k[4] != null ? +k[4] : null, source: src2 ? { name: src2[1], url: src2[2] } : null });
  }
  if (rows.length < 10) throw new Error('build-agent-files: strk metric registry parsed to ' + rows.length + ' rows');
  const abbr = (v) => { const a = Math.abs(v); return a >= 1e9 ? (v / 1e9).toFixed(2) + 'B' : a >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : a >= 1e3 ? (v / 1e3).toFixed(1) + 'K' : String(Math.round(v)); };
  const fmt = (r) => {
    if (r.value == null) return 'live only (no committed value)';
    const v = r.value;
    switch (r.type) {
      case 'price': return '$' + v.toFixed(4);
      case 'usd': return '$' + abbr(v);
      case 'usdflow': return (v < 0 ? '−$' : '+$') + abbr(Math.abs(v));
      case 'amtstrk': return abbr(v) + ' STRK';
      case 'btc': return v.toLocaleString('en-US') + ' BTC';
      case 'pct': return v + '%';
      case 'sec': return v + ' s';
      default: return v.toLocaleString('en-US');
    }
  };
  const lines = ['| Metric | Seeded value | Source |', '| --- | --- | --- |'];
  rows.forEach((r) => lines.push(`| ${r.label} | ${fmt(r)} | ${r.source ? `[${r.source.name}](${r.source.url})` : 'see the page'} |`));
  return [
    { type: 'label', text: 'The dashboard’s metrics (live in the browser; seeded values as committed)' },
    { type: 'raw', text: lines.join('\n') },
  ];
}

/* strk: the official allocation (`const CATS=[...]`, the donut's data) */
function strkAllocation(src) {
  const m = src.match(/const CATS=\[([\s\S]*?)\n\];/);
  if (!m) throw new Error('build-agent-files: strk.html allocation (const CATS=[...]) not found');
  const rows = [...m[1].matchAll(/\{n:'([^']+)',p:([\d.]+)(,[^}]*vest:true)?/g)].map((x) => `- ${x[1]}: ${x[2]}%${x[3] ? ' (contractual vesting)' : ''}`);
  if (rows.length < 5) throw new Error('build-agent-files: strk allocation parsed to ' + rows.length);
  return [{ type: 'raw', text: rows.join('\n') }];
}
/* strk: the per-app ranking, rendered in the browser from the committed seed */
function strkApps() {
  const f = path.join(PUB, 'assets', 'data', 'prism-dau-seed.json');
  if (!fs.existsSync(f)) return [{ type: 'p', text: 'Ranking unavailable.' }];
  const seed = JSON.parse(fs.readFileSync(f, 'utf8'));
  const apps = (seed.apps || []).filter((a) => a && a.name);
  if (!apps.length) return [{ type: 'p', text: 'Ranking unavailable.' }];
  const lines = ['| # | App | Category | Active users | TX | TX / user |', '| --- | --- | --- | --- | --- | --- |'];
  apps.forEach((a, i) => lines.push(`| ${i + 1} | ${a.name} | ${a.category || ''} | ${a.users.toLocaleString('en-US')} | ${a.txs.toLocaleString('en-US')} | ${a.users ? (a.txs / a.users).toFixed(1) : ''} |`));
  const fetched = seed.derived && seed.derived.fetched ? String(seed.derived.fetched).slice(0, 10) : '';
  const window = (seed.derived && seed.derived.window) || '24h';
  return [
    { type: 'raw', text: lines.join('\n') },
    { type: 'p', text: `${window} window, seed read ${fetched} (source: ${seed.attribution ? seed.attribution.sourceUrl : seed.endpoint})` },
  ];
}
/* strk: the centralized exchanges, a literal in the page's script */
function strkCex(src) {
  const m = src.match(/const CEX\s*=\s*\[([\s\S]*?)\];/);
  if (!m) return [];
  const rows = [...m[1].matchAll(/\{name:"([^"]+)",url:"([^"]+)"\}/g)].map((x) => `- [${x[1]}](${x[2]})`);
  return rows.length ? [{ type: 'raw', text: rows.join('\n') }] : [];
}

/* btcfi: the track-record timeline is drawn from a literal in the page's
   script (`var milestones = [...]`); the markup holds only its rail */
function btcfiMilestones(src) {
  const m = src.match(/var milestones = \[([\s\S]*?)\];/);
  if (!m) throw new Error('build-agent-files: btcfi.html milestones literal not found');
  const js = (v) => JSON.parse('"' + v.replace(/\\'/g, "'").replace(/"/g, '\\"') + '"');
  const items = [...m[1].matchAll(/\{year:'([^']*)', name:'((?:[^'\\]|\\.)*)', desc:'((?:[^'\\]|\\.)*)'\}/g)]
    .map((x) => `- ${x[1]}: ${js(x[2])}. ${js(x[3])}`);
  if (items.length < 5) throw new Error('build-agent-files: btcfi milestones parsed to ' + items.length);
  return [{ type: 'raw', text: items.join('\n') }];
}

/* ecosystem: the directory, every account in category order */
function ecosystemDirectory(src) {
  const cats = [];
  const re = /"id":\s*"([^"]+)",\s*"group":\s*"([^"]*)",\s*"label":\s*"([^"]+)"/g;
  let x;
  while ((x = re.exec(src))) if (!cats.some((c) => c.id === x[1])) cats.push({ id: x[1], group: x[2], label: decode(x[3]) });
  const eco = readJson('data/ecosystem.json');
  const out = [];
  for (const group of ['projects', 'people']) {
    out.push({ type: 'h', level: 3, text: group === 'projects' ? 'The projects' : 'The voices', id: '' });
    for (const c of cats.filter((k) => k.group === group)) {
      const list = eco[c.id] || [];
      if (!list.length) continue;
      out.push({ type: 'h', level: 4, text: `${c.label} (${list.length})`, id: c.id });
      out.push({
        type: 'raw',
        text: list.map((a) => {
          const name = a.displayName || a.name.replace(/^@/, '');
          const desc = norm(a.description || a.desc || '');
          return `- ${name} ([@${a.handle}](${String(a.url).replace(/ /g, '%20')}))${desc ? ': ' + desc : ''} · category: ${c.label}`;
        }).join('\n'),
      });
    }
  }
  return out;
}

/* ecosystem: the hero's h1 and sub line ship in the page's own markup
   inside #ecoGlobe (2026-12-24; js/eco-globe.js adopts them into its
   scene); the scene's second card is still written by the script, so its
   copy is read from there. The two counts come from the same split the
   globe makes (a category's group in the page's DEFAULTS) */
function ecosystemHero(src) {
  const js = read('public/js/eco-globe.js');
  const strip = (h) => norm(decode(h.replace(/<[^>]+>/g, '')));
  const mount = (src.match(/<section id="ecoGlobe"[^>]*>([\s\S]*?)<\/section>/) || [])[1] || '';
  const h1 = mount.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
  const sub = mount.match(/<p class="vch-sub">([\s\S]*?)<\/p>/);
  const b = js.match(/eg-copy-b"><h2>(.*?)<\/h2>'\s*\+\s*'<p>(.*?)<\/p>/);
  if (!h1) throw new Error('build-agent-files: the ecosystem h1 is gone from #ecoGlobe in ecosystem.html');
  const eco = readJson('data/ecosystem.json');
  const groups = {};
  for (const x of src.matchAll(/"id":\s*"([^"]+)",\s*"group":\s*"([^"]*)"/g)) groups[x[1]] = x[2];
  const count = (g) => Object.entries(eco).filter(([k]) => groups[k] === g).reduce((n, [, v]) => n + (v || []).length, 0);
  const out = [{ type: 'h', level: 2, text: strip(h1[1]), id: '' }];
  if (sub) out.push({ type: 'p', text: strip(sub[1]) });
  if (b) out.push({ type: 'p', text: `${strip(b[1])}: ${strip(b[2])}` });
  out.push({ type: 'p', text: `Projects: ${count('projects')} · Voices: ${count('people')}` });
  return out;
}

/* digest: every issue in the archive, newest first, date, title, link */
function digestIssues() {
  const recap = readJson('data/recap.json');
  const posts = [...recap].sort((a, b) => (Date.parse(b.post_date || '') || 0) - (Date.parse(a.post_date || '') || 0));
  const kind = (t) => { t = (t || '').toLowerCase(); return t.includes('monthly recap') ? 'monthly recap' : t.includes('roundup') ? 'weekly roundup' : 'research'; };
  return [
    { type: 'label', text: `Every issue in the archive (${posts.length}), newest first` },
    { type: 'raw', text: posts.map((p) => `- ${String(p.post_date || '').slice(0, 10)}: [${norm(p.title).replace(/[[\]]/g, '')}](${p.canonical_url}) (${kind(p.title)})`).join('\n') },
  ];
}

const PAGE_OPTS = {
  privacy: { exclude: [] },
  quantum: { exclude: ['.qhx-stats', '.th-maze-stats', '.th-turkey-readout', '.th-or', '.th-pq-empty', '.th-eo-skip'] },
  btcfi: { exclude: ['#tlDetail'] },
  strk: { exclude: ['#ranges', '#chips', '#upd', '#cHint', '#sv-newtab', '.sv-status', '.sv-msg', '.bi-logo', '.pda-heads'] },
  ecosystem: { exclude: ['#ecoSubnav', '#ecoModal', '.eco-modal-backdrop', '.eco-admin'] },
  digest: { exclude: ['#recapEmpty', '#recapMore'] },
  about: { exclude: [] },
  l1: { exclude: [] },
  answers: { exclude: [] },
};
/* .pg-meta: the byline and date under each h1; the copy's header already
   carries both (Author, Last modified) */
const COMMON_EXCLUDE = ['.pg-meta', '.eco-mono', '.qv-ph', '.vg-go', '.vg-rule', '.vctl', '.news-admin-bar', '.news-editor', '.nav-overlay', '#ecoModal', '.eco-modal-backdrop', '.eco-admin', '.cat-mode'];

function convertStatic(p) {
  const src = fs.readFileSync(path.join(PUB, p.file), 'utf8');
  const facts = headFacts(src);
  facts.dateModified = LASTMOD[p.route] || facts.dateModified;
  const opts = {
    origin: ORIGIN,
    pageUrl: pageUrl(p),
    exclude: [...COMMON_EXCLUDE, ...(PAGE_OPTS[p.slug].exclude || [])],
    hook(n, conv) {
      const id = n.attrs && n.attrs.id;
      if (id === 'newsGrid' && p.news) return newsBlocks(p.news);
      /* quantum's status filter: the chips carry the register's counts */
      if (hasClass(n, 'th-pq-filters')) {
        const chips = findAll(n, (x) => hasClass(x, 'th-pq-chip')).map((x) => norm(conv.textRaw(x)));
        return chips.length ? [{ type: 'p', text: 'Rows by status: ' + chips.join(' · ') }] : [];
      }
      /* the L1 video set's titles live in data/videos.json */
      if (hasClass(n, 'qv-title') && !norm(conv.textRaw(n))) {
        const slot = n.parent && n.parent.parent;
        const set = slot && slot.parent && slot.parent.attrs.id === 'l1-panel-v' ? readJson('data/videos.json').quantumL1 || [] : null;
        const v = set && set[+slot.attrs['data-qv']];
        return v ? [{ type: 'h', level: 4, text: norm(v.title), id: '' }, { type: 'p', text: `Video: ${v.src}` }] : [];
      }
      /* quantum's dated signal list (2026-12-24): each item's <time> chip
         runs straight into its sentence on screen; the copy puts a colon
         between them so "SEP 2026" does not read as the sentence's start */
      if (hasClass(n, 'qh-sig-list')) {
        const lines = findAll(n, (x) => x.tag === 'li').map((li, i) => {
          const a = findAll(li, (x) => x.tag === 'a' && x.attrs.href)[0];
          const t = findAll(li, (x) => x.tag === 'time')[0];
          const when = t ? norm(conv.textRaw(t)) : '';
          let text = norm(conv.textRaw(a || li));
          if (when && text.startsWith(when)) text = text.slice(when.length).trim();
          const href = a ? (a.attrs.href.startsWith('#') ? pageUrl(p) + a.attrs.href : a.attrs.href) : '';
          return `${i + 1}. ${when ? when + ': ' : ''}${href ? `[${text}](${href})` : text}`;
        });
        return lines.length ? [{ type: 'raw', text: lines.join('\n') }] : null;
      }
      if (p.slug === 'strk' && hasClass(n, 'feat')) return strkMetrics(src);
      if (p.slug === 'btcfi' && hasClass(n, 'tl-scroll')) return btcfiMilestones(src);
      if (p.slug === 'strk' && hasClass(n, 'dist')) return [...strkAllocation(src), ...conv.sub(n, {})];
      if (p.slug === 'strk' && id === 'pdaRows') return strkApps();
      if (p.slug === 'strk' && n.attrs['data-list'] === 'cex') return strkCex(src);
      if (p.slug === 'ecosystem' && id === 'eco-directory') {
        const head = findAll(n, (x) => hasClass(x, 'ix-head'))[0];
        return [...(head ? conv.sub(head, {}) : []), ...ecosystemDirectory(src)];
      }
      if (p.slug === 'digest' && id === 'recapGrid') return digestIssues();
      if (p.slug === 'ecosystem' && id === 'ecoGlobe') return ecosystemHero(src);
      /* the featured slot (#ecoFeatured in ecosystem.html): one linked
         line read from its own markup, so a swap there carries over here */
      if (p.slug === 'ecosystem' && id === 'ecoFeatured') {
        const part = (cls) => { const x = findAll(n, (y) => hasClass(y, cls))[0]; return x ? norm(conv.textRaw(x)) : ''; };
        const a = findAll(n, (y) => y.tag === 'a' && y.attrs.href)[0];
        const title = part('eco-feat-title');
        if (!a || !title) return [];
        const line = part('eco-feat-line'), meta = part('eco-feat-meta'), eyebrow = part('eco-feat-eyebrow');
        return [
          { type: 'label', text: 'Featured' + (eyebrow ? ': ' + eyebrow : '') },
          { type: 'p', text: `[${title}](${a.attrs.href})${line ? ': ' + line : ''}${meta ? ' (' + meta + ')' : ''}` },
        ];
      }
      return null;
    },
  };
  const conv = new Converter(src, opts);
  const body = findAll(conv.root, (n) => n.tag === 'body')[0] || conv.root;
  const blocks = conv.run(body);
  const md = header(p, facts) + '\n\n' + finish(blocks) + '\n\n' + footerLine(p);

  /* every h2/h3 of the page must survive into the copy */
  const want = [];
  walk(body, (n) => {
    if (n.tag !== '#text' && conv.excluded(n)) return false;
    if (n.tag === 'h2' || n.tag === 'h3') {
      const t = norm(conv.textRaw(n));
      if (t) want.push({ t, id: n.attrs.id || '' });
    }
  });
  const sections = conv.headings.filter((h) => h.id && (h.tag === 'h2' || h.tag === 'h3'));
  return { md, facts, want, sections, src };
}

/* ---------------- the landing, from its modules ---------------- */
function loadTsModules() {
  let ts;
  try { ts = require('typescript'); } catch { throw new Error('build-agent-files: the typescript package is needed to read src/data (npm ci installs it)'); }
  const cache = new Map();
  const resolve = (from, spec) => {
    let base;
    if (spec.startsWith('@/')) base = path.join(ROOT, 'src', spec.slice(2));
    else if (spec.startsWith('.')) base = path.resolve(path.dirname(from), spec);
    else return null;
    for (const ext of ['', '.ts', '.tsx', '.js', '.json', '/index.ts']) if (fs.existsSync(base + ext) && fs.statSync(base + ext).isFile()) return base + ext;
    throw new Error('build-agent-files: cannot resolve ' + spec + ' from ' + from);
  };
  const load = (file) => {
    if (cache.has(file)) return cache.get(file).exports;
    if (file.endsWith('.json')) { const mod = { exports: JSON.parse(fs.readFileSync(file, 'utf8')) }; cache.set(file, mod); return mod.exports; }
    const out = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
      fileName: file,
    }).outputText;
    const mod = { exports: {} };
    cache.set(file, mod);
    const req = (spec) => { const r = resolve(file, spec); return r ? load(r) : require(spec); };
    new Function('require', 'module', 'exports', '__filename', '__dirname', out)(req, mod, mod.exports, file, path.dirname(file));
    return mod.exports;
  };
  return { ts, load: (rel) => load(path.join(ROOT, rel)) };
}

/* the literal JSX text of the elements carrying a class, in source order */
function jsxByClass(ts, rel) {
  const sf = ts.createSourceFile(rel, read(rel), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out = [];
  const textOf = (node) => {
    let s = '';
    const rec = (n) => {
      if (ts.isJsxText(n)) s += n.text.replace(/\s+/g, ' ');
      else if (ts.isJsxExpression(n) && n.expression && ts.isStringLiteral(n.expression)) s += n.expression.text;
      else n.forEachChild(rec);
    };
    node.children.forEach(rec);
    return norm(s);
  };
  const attr = (open, name) => {
    const a = open.attributes.properties.find((p) => p.name && p.name.text === name);
    return a && a.initializer && ts.isStringLiteral(a.initializer) ? a.initializer.text : null;
  };
  const visit = (n) => {
    if (ts.isJsxElement(n)) {
      const open = n.openingElement;
      out.push({ tag: open.tagName.getText(sf), cls: (attr(open, 'className') || '').split(/\s+/), id: attr(open, 'id'), href: attr(open, 'href'), text: textOf(n) });
    }
    n.forEachChild(visit);
  };
  visit(sf);
  return out;
}

function composeHome() {
  const { ts, load } = loadTsModules();
  const cwd = process.cwd();
  process.chdir(ROOT); // the src/lib/data readers resolve files from the cwd, as next build does
  try {
    const home = load('src/data/home.ts');
    const { PERISHABLE } = load('src/data/perishable.ts');
    const { siteConfig } = (() => { try { return load('src/lib/site.ts'); } catch { return { siteConfig: null }; } })();
    const eco = load('src/lib/data/ecosystem.ts');
    const digest = load('src/lib/data/digest.ts');
    const fees = load('src/lib/data/derived-fees.ts');
    const { qdayYear } = load('src/lib/data/qday.ts');

    /* the section order and kickers, as src/views/home.tsx numbers them */
    const view = read('src/views/home.tsx');
    const secMatch = view.match(/const SECTIONS = \[([^\]]+)\]/);
    if (!secMatch) throw new Error('build-agent-files: SECTIONS list not found in src/views/home.tsx');
    const SECTIONS = [...secMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    const kicker = (i) => `${String(i + 1).padStart(2, '0')} · ${SECTIONS[i]}`;

    /* anchors the components render; the build fails if one is renamed */
    const need = {
      'src/views/home/hero/hero.tsx': ['hero-title'],
      'src/views/home/problems/problems.tsx': ['the-three-hardest-problems'],
      'src/views/home/signals/ticker-signals.tsx': ['the-thesis-in-a-single-asset', 'signals'],
      'src/views/home/sections/faq-section.tsx': ['frequently-asked', 'faq'],
    };
    for (const [file, ids] of Object.entries(need)) {
      const s = read(file);
      ids.forEach((id) => { if (!s.includes(`id="${id}"`)) throw new Error(`build-agent-files: id "${id}" is gone from ${file}; update composeHome()`); });
    }

    const year = qdayYear();
    const claims = { ...PERISHABLE, 'qday-timeline': { ...PERISHABLE['qday-timeline'], text: year ? PERISHABLE['qday-timeline'].text.replace('{QDAY_YEAR}', String(year)) : '' } };
    const abs = (h) => (h.startsWith('/') ? ORIGIN + h : h);
    const note = (c) => {
      const checked = c.checked ? ', checked ' + c.checked : '';
      if (c.src === 'owner') return `(source: the author${checked})`;
      const urls = [c.src, ...(c.alsoSrc || [])];
      return `(${urls.length > 1 ? 'sources' : 'source'}: ${urls.join(', ')}${checked})`;
    };
    /* the inline copy forms of src/utils/inline-copy.tsx, as Markdown */
    const prose = (text) => {
      const notes = [];
      const t = text.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)|\[\[([a-z0-9-]+)\]\]/g, (w, label, href, key) => {
        if (key) { const c = claims[key]; if (!c) return ''; notes.push(note(c)); return c.text; }
        return `[${label}](${abs(href)})`;
      });
      return [t, ...[...new Set(notes)]].join(' ');
    };
    const link = (l) => `[${l.label}](${abs(l.href)})`;

    const hero = jsxByClass(ts, 'src/views/home/hero/hero.tsx');
    const one = (cls) => { const e = hero.find((x) => x.cls.includes(cls)); if (!e || !e.text) throw new Error('build-agent-files: hero .' + cls + ' not found'); return e; };
    const ctas = hero.filter((x) => x.cls.includes('qhx-cta'));

    const appRev = PERISHABLE['app-revenue-365d'];
    const out = [];
    out.push(`## ${one('hero-title').text} {#hero-title}`);
    out.push(one('hero-eyebrow').text);
    out.push(one('hero-subtitle').text);
    out.push(ctas.map((c) => `[${c.text}](${abs(c.href)})`).join(' · '));
    out.push([
      '**Live figures** (no committed value; sources):',
      '- Shielded value: total value in the STRK20 privacy pool (source: https://strk20-dashboard-production.up.railway.app/agg/pool-summary)',
      '- STRK staked (source: https://api.dashboard.endur.fi/api/query/network/overview, with the Starknet staking contract as fallback)',
      `- ${appRev.text}: chain-level app revenue for Starknet over the trailing 365 days, ${appRev.says} ${note(appRev)}`,
    ].join('\n'));
    out.push(one('qhx-turn').text);

    const pr = home.homeProblems;
    out.push(kicker(0));
    out.push(`## ${pr.title.lead}${pr.title.nowrap} {#the-three-hardest-problems}`);
    const stats = { Privacy: fees.privateTransferFee(), Quantum: fees.postQuantumAccountFeeStrk() };
    for (const panel of pr.panels) {
      out.push(`**Tab: ${panel.tab}**`);
      out.push(`### ${panel.heading}`);
      out.push(prose(panel.body));
      if (panel.statLabel && stats[panel.tab]) out.push(`${stats[panel.tab]} · ${panel.statLabel}`);
      out.push(panel.close);
      out.push(link(panel.link));
    }

    const tk = home.homeTicker;
    out.push(kicker(1));
    out.push(`## ${tk.title} {#the-thesis-in-a-single-asset}`);
    out.push(prose(tk.body));
    out.push(link(tk.link));

    const sg = home.homeSignals;
    const fill = (tpl, counts) => tpl.replace(/\{([a-z]+)\}/g, (w, k) => (counts[k] != null ? counts[k].toLocaleString('en-US') : w));
    const dc = digest.digestCounts();
    const latest = digest.latestIssue();
    out.push(kicker(2));
    out.push('## Signals {#signals}');
    out.push(`### ${sg.ecosystem.heading}`);
    out.push(sg.ecosystem.blurb);
    out.push(fill(sg.ecosystem.mono, { n: eco.projectsTracked(), m: eco.voicesTracked() }));
    out.push('Featured projects: ' + eco.landingFeaturedProjects().map((a) => `${a.displayName || a.name.replace(/^@/, '')} ([@${a.handle}](${a.url}))`).join(', '));
    out.push(link(sg.ecosystem.link));
    out.push(`### ${sg.digest.heading}`);
    out.push(sg.digest.blurb);
    out.push(fill(sg.digest.mono, { w: dc.weeklyRoundups, m: dc.monthlyRecaps, r: dc.researchArticles }) + ' (counts from the committed archive; the live page follows the newsletter feed hourly)');
    out.push(link(sg.digest.link));
    if (latest) out.push(`Latest issue: [${latest.title}](${latest.href})${latest.date ? ', ' + String(latest.date).slice(0, 10) : ''}`);

    const fq = home.homeFaq;
    out.push(kicker(3));
    out.push(`## ${fq.title} {#frequently-asked}`);
    for (const item of fq.items) {
      out.push(`### ${item.question}`);
      out.push(prose(item.answer));
      if (item.cta) out.push(link(item.cta));
    }

    const facts = {
      title: siteConfig ? siteConfig.defaultTitle : 'Starknet Thesis',
      description: siteConfig ? siteConfig.description : '',
      dateModified: LASTMOD['/'],
    };
    const sections = [
      { id: 'hero-title', text: one('hero-title').text },
      { id: 'the-three-hardest-problems', text: pr.title.lead + pr.title.nowrap },
      { id: 'the-thesis-in-a-single-asset', text: tk.title },
      { id: 'signals', text: 'Signals' },
      { id: 'frequently-asked', text: fq.title },
    ];
    const tagline = home.homeFooter.tagline;
    return { body: out.join('\n\n'), facts, sections, tagline };
  } finally {
    process.chdir(cwd);
  }
}

/* ---------------- assertions ---------------- */
function check(name, md, htmlBytes) {
  const errs = [];
  const tag = md.match(/<\/?[a-zA-Z][a-zA-Z0-9-]*(\s[^>]*)?>/);
  if (tag) errs.push('HTML tag left: ' + tag[0].slice(0, 60));
  const ent = md.match(/&(#\d+|#x[0-9a-f]+|[a-z][a-z0-9]*);/i);
  if (ent) errs.push('entity left: ' + ent[0]);
  if (/\bundefined\b|\[object Object\]|\bNaN\b/.test(md)) errs.push('undefined / [object Object] / NaN in output');
  if (/�|Ã.|â€/.test(md)) errs.push('mojibake');
  const authors = [...md.matchAll(/Author: ([^\n]+)/g)].map((m) => m[1]);
  if (authors.some((a) => a !== AUTHOR)) errs.push('author string other than ' + AUTHOR);
  const emails = md.match(/[\w.+-]+@[\w-]+\.[\w.]+/g);
  if (emails) errs.push('email-like string: ' + emails[0]);
  if (htmlBytes && Buffer.byteLength(md) > htmlBytes) errs.push(`copy (${Buffer.byteLength(md)} B) is larger than its page (${htmlBytes} B)`);
  if (errs.length) throw new Error(`build-agent-files: ${name}: ` + errs.join('; '));
}

/* ---------------- main ---------------- */
function main() {
  const results = [];
  for (const p of PAGES) {
    if (!p.file) {
      const h = composeHome();
      const md = header(p, h.facts) + '\n\n' + h.body + '\n\n' + footerLine(p);
      results.push({ p, md, facts: h.facts, sections: h.sections.map((s) => ({ id: s.id, title: s.text })), htmlBytes: 0, tagline: h.tagline });
      continue;
    }
    const r = convertStatic(p);
    const squash = (s) => s.replace(/[\s*]+/g, '').toLowerCase();
    const flat = squash(r.md);
    const missing = r.want.filter((w) => !flat.includes(squash(w.t)));
    if (missing.length) throw new Error(`build-agent-files: ${p.md} is missing headings: ` + missing.map((m) => JSON.stringify(m.t)).join(', '));
    results.push({ p, md: r.md, facts: r.facts, sections: r.sections.map((s) => ({ id: s.id, title: s.text })), htmlBytes: Buffer.byteLength(r.src) });
  }

  for (const r of results) {
    check(r.p.md, r.md, r.htmlBytes);
    fs.writeFileSync(path.join(PUB, r.p.md), r.md);
  }

  const home = results[0];
  const generated = new Date().toISOString().slice(0, 10);
  const DATA = [
    ['/data/news.json', 'The latest news items shown on the privacy, quantum and BTCFi pages, keyed by page: date, title, link.'],
    ['/data/ecosystem.json', 'The ecosystem directory: accounts by category (handle, link, display name, one-line description).'],
    ['/data/btcfi-ecosystem.json', 'The BTCFi page’s wallets, bridges and DeFi protocols for Bitcoin on Starknet.'],
    ['/data/recap.json', 'The Starknet Research newsletter archive behind the digest: title, link, date, subtitle of every issue.'],
    ['/data/videos.json', 'The videos embedded on the thesis pages.'],
    ['/assets/data/strk-staking-history.json', 'Monthly STRK and BTC staking history, reconstructed from Starknet contract state at past blocks.'],
    ['/assets/data/strk20-pool-users.json', 'Cumulative unique depositors to the STRK20 privacy pool, by day, from onchain Deposit events.'],
    ['/assets/data/block-time-history.json', 'Daily average Starknet block time, from onchain block timestamps.'],
    ['/data/search-index.json', `The site search index: every addressable section of the ${PAGES.length} pages with its anchor.`],
  ].filter(([u]) => fs.existsSync(path.join(PUB, u)));

  const thesis = {
    name: 'Starknet Thesis',
    url: ORIGIN + '/',
    description: home.facts.description,
    author: { name: AUTHOR, url: 'https://x.com/Lyskey' },
    disclosure: DISCLOSURE,
    generated,
    pages: results.map((r) => ({
      title: r.facts.title,
      url: pageUrl(r.p),
      markdown: mdUrl(r.p),
      description: r.facts.description,
      dateModified: r.facts.dateModified,
      sections: r.sections.map((s) => ({ id: s.id, title: s.title, url: pageUrl(r.p).replace(/\/$/, '') + '#' + s.id })),
    })),
    data: DATA.map(([u, d]) => ({ url: ORIGIN + u, description: d })),
    files: { llms: LLMS_URL, sitemap: ORIGIN + '/sitemap.xml', robots: ORIGIN + '/robots.txt' },
  };
  const json = JSON.stringify(thesis, null, 2) + '\n';
  check('thesis.json', json, 0);
  fs.writeFileSync(path.join(PUB, 'thesis.json'), json);

  fs.writeFileSync(path.join(PUB, 'llms.txt'), llms(results, DATA));
  check('llms.txt', fs.readFileSync(path.join(PUB, 'llms.txt'), 'utf8'), 0);

  console.log(`build-agent-files: ${results.length} Markdown copies, thesis.json, llms.txt`);
  results.forEach((r) => console.log(`  ${r.p.md.padEnd(13)} ${String(Buffer.byteLength(r.md)).padStart(7)} B${r.htmlBytes ? `  (page ${r.htmlBytes} B)` : '  (composed from src/)'}`));
}

/* ---------------- llms.txt ---------------- */
function llms(results, DATA) {
  const by = Object.fromEntries(results.map((r) => [r.p.slug || 'index', r]));
  const q = by.quantum;
  /* the migration register's status mix, counted from the page itself */
  const qsrc = fs.readFileSync(path.join(PUB, 'quantum.html'), 'utf8');
  const statuses = {};
  for (const m of qsrc.matchAll(/<tr id="[^"]+" class="th-mainrow" data-status="([^"]+)"/g)) statuses[m[1]] = (statuses[m[1]] || 0) + 1;
  const rows = Object.values(statuses).reduce((a, b) => a + b, 0);
  const DESC = {
    index: 'the thesis in one page: why privacy, quantum security and BTCFi converge on Starknet, and what STRK represents.',
    privacy: 'argues crypto’s radical transparency harms users, and documents STRK20 (Starknet’s standard for private transfers, swaps and balances) with live shielded-pool metrics.',
    quantum: `argues Starknet is best positioned for the post-quantum era; its STARK proving system is post-quantum by design, and the page tables every remaining cryptographic surface (${rows} rows) with its current scheme, target, roadmap status, owner and source.`,
    btcfi: 'how Starknet makes BTC productive: bridged BTC representations, Bitcoin staking with a fixed 25% reward share and strkBTC, with live figures for bridged, staked and shielded BTC.',
    strk: 'live STRK metrics: price, market cap, staking (STRK and BTC, with monthly history reconstructed from onchain state at historical blocks), TVL, TVS, stablecoins, users, transactions, revenue, and STRK20 privacy figures, plus tokenomics: circulating supply, the unlock schedule and the official allocation.',
    ecosystem: 'a directory of who to follow across the Starknet ecosystem: official accounts, StarkWare and Foundation voices, builders and community figures.',
    digest: 'weekly roundups, monthly recaps and research notes on the Starknet ecosystem, from the Starknet Research newsletter.',
    about: 'who writes the site, the disclosure, where every number comes from, how claims are checked and how to report an error.',
    l1: 'an independent explainer of the proposed Starknet L1: why Starknet wants a base layer of its own, the four design principles, proof of work through merged mining with Bitcoin and its finality rule, what it would mean for STRK, what the public node code builds and does not yet, and a dated timeline, every claim sourced and marked as proposed.',
    answers: 'short, self-contained answers to common Starknet questions (privacy and STRK20, quantum security, Bitcoin on Starknet, STRK, Starknet L1), each under the question as its heading and linked to the section of the thesis page it comes from.',
  };
  const lines = [];
  lines.push('# Starknet Thesis', '');
  lines.push(`> An independent research thesis arguing that Starknet differentiates on three pillars: privacy (private transfers, swaps and balances via the STRK20 standard), quantum security (a STARK proving system that is post-quantum by design, with the remaining surfaces tracked row by row against StarkWare’s public roadmap) and BTCFi (Bitcoin staking and DeFi, with BTC stakers taking a fixed 25% share of staking rewards). Written by ${AUTHOR}, in a personal capacity.`, '');
  lines.push(`Every page has a Markdown copy, generated from the same sources as the page on every build. The copies are the preferred way for agents to read this site: they hold every tab panel and accordion body, keep each sourced claim’s source and check date, and carry no scripts or navigation. The whole site is also described as data in [thesis.json](${JSON_URL}).`, '');
  lines.push(`The site’s own disclosure: “${DISCLOSURE}”`, '');
  lines.push('## Pages', '');
  for (const r of results) {
    const key = r.p.slug || 'index';
    lines.push(`- [${r.p.label === 'Overview' ? 'Overview' : r.facts.title}](${pageUrl(r.p)}): ${DESC[key]} Markdown copy: ${mdUrl(r.p)}`);
  }
  lines.push('', '## Markdown copies', '');
  for (const r of results) lines.push(`- [${r.p.md}](${mdUrl(r.p)}): ${r.facts.title}, last modified ${r.facts.dateModified}`);
  lines.push('', '## Data', '');
  lines.push(`- [thesis.json](${JSON_URL}): the site as data: pages, their Markdown copies, section anchors, data files.`);
  DATA.forEach(([u, d]) => lines.push(`- [${u.replace(/^\//, '')}](${ORIGIN + u}): ${d}`));
  lines.push(`- [sitemap.xml](${ORIGIN}/sitemap.xml): the ${results.length} pages with their last-modified dates.`);
  lines.push('', '## Notes', '');
  lines.push('- Metric values on the dashboard and the thesis pages are fetched client-side from free public sources (CoinGecko, DefiLlama, L2Beat, growthepie, Binance, npm, the Endur API, Starknet RPC and the STRK20 backend); the pages ship with real seeded values as static fallbacks, and the Markdown copies carry those seeded values.');
  lines.push('- Historical staking series are reconstructed from Starknet contract state at past blocks and committed as JSON in the repository.');
  lines.push(`- Sourced claims carry their source and the date it was last checked, in the pages’ markup (data-src, data-checked) and in the Markdown copies as “(source: …, checked …)”.`);
  lines.push('');
  return lines.join('\n');
}

main();
