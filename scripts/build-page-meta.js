#!/usr/bin/env node
/* The byline and the dates (2026-12-24).

   Runs in `npm run build` after every script that rewrites the static pages
   and before build-sitemap.js and build-agent-files.js. One date per page
   comes from scripts/lib/page-dates.js; this writes it where readers and
   crawlers see it:

     1. the visible line under each static page's h1, between
        <!-- PAGE-META:START --> and <!-- PAGE-META:END -->:
          By Lyskey · Updated <time datetime="YYYY-MM-DD">D Month YYYY</time>
        A page without the two markers is skipped with a warning;
     2. the page's JSON-LD: dateModified on its Article, WebPage,
        CollectionPage, AboutPage and WebApplication nodes, and
        datePublished where a node has none (the page's first commit);
     3. the Person node (#lyskey), stamped whole from src/data/schema-person.json,
        the same file the landing's JSON-LD imports, so the author is
        byte-identical on every page;
     4. on any page that carries them, the two moving fields of the STRK
        Dataset nodes (scripts/lib/datasets.js): temporalCoverage and
        dateModified, read from the data files;
     5. src/generated/page-dates.json, which the landing (a React route)
        imports at build time for the same line and its WebPage dates.

   Every edit is string-level and anchored (scripts/lib/ld-json.js): nothing
   else in these files moves. Idempotent: a second run writes nothing.
   Never fails the build over a missing marker; fails only on a JSON-LD
   block it cannot parse after editing. No dependencies. */
'use strict';
const fs = require('fs');
const path = require('path');
const { pageDates, longDay } = require('./lib/page-dates');
const ld = require('./lib/ld-json');
const datasets = require('./lib/datasets');

const ROOT = path.join(__dirname, '..');
const PUB = path.join(ROOT, 'public');
const GENERATED = path.join(ROOT, 'src', 'generated', 'page-dates.json');
const PERSON = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'schema-person.json'), 'utf8'));
const START = '<!-- PAGE-META:START -->';
const END = '<!-- PAGE-META:END -->';
const DATED_TYPES = ['Article', 'WebPage', 'CollectionPage', 'AboutPage', 'WebApplication'];

const today = new Date().toISOString().slice(0, 10);
const line = (iso) => `<p class="pg-meta">By <a href="/about">Lyskey</a> <span aria-hidden="true">·</span> Updated <time datetime="${iso}">${longDay(iso)}</time></p>`;
/* (2026-12-24, owner's call) The byline under the h1 read as boilerplate on
   the designed heroes, so it shows only on the three plain text pages, where
   it is an article byline. Every page carries the date in its footer bar
   instead, after "Made by Lyskey", between the FOOT-META markers. The hero
   markers stay in the other pages, stamped empty. */
const HERO_LINE_FILES = ['about.html', 'l1.html', 'answers.html'];
const FOOT_START = '<!-- FOOT-META:START -->';
const FOOT_END = '<!-- FOOT-META:END -->';
const footLine = (iso) => ` · Updated <time datetime="${iso}">${longDay(iso)}</time>`;

function stampBetween(src, start, end, html, file, warnings, what) {
  const si = src.indexOf(start), ei = src.indexOf(end);
  if (si < 0 || ei < 0 || ei < si) { warnings.push(`${file}: no ${what} markers, line skipped`); return src; }
  if (src.indexOf(start, si + 1) !== -1) { warnings.push(`${file}: ${what} markers appear twice, line skipped`); return src; }
  return src.slice(0, si + start.length) + html + src.slice(ei);
}

function stampLine(src, iso, file, warnings) {
  src = stampBetween(src, START, END, HERO_LINE_FILES.includes(file) ? line(iso) : '', file, warnings, 'PAGE-META');
  return stampBetween(src, FOOT_START, FOOT_END, footLine(iso), file, warnings, 'FOOT-META');
}

function stampLd(src, pageUrl, dates, file, warnings) {
  let dated = 0;
  const out = ld.editBlocks(src, (body) => {
    /* edit from the last node backwards so earlier spans stay valid */
    const list = ld.nodes(body).reverse();
    /* a page that already states when it was published (the Articles say
       2026-07-21) keeps that date on its other nodes too */
    const ours = (n) => String(n.node['@id'] || '').startsWith(pageUrl + '#') && [].concat(n.node['@type'] || []).some((x) => DATED_TYPES.includes(x));
    const stated = list.filter(ours).map((n) => n.node.datePublished).filter((d) => /^\d{4}-\d{2}-\d{2}/.test(d || '')).sort()[0];
    if (stated) dates = { ...dates, published: stated.slice(0, 10) };
    for (const n of list) {
      const t = [].concat(n.node['@type'] || []);
      if (n.node['@id'] === PERSON['@id'] && t.includes('Person')) {
        body = ld.replaceNode(body, n.s, n.e, PERSON);
        continue;
      }
      const id = String(n.node['@id'] || '');
      const ds = t.includes('Dataset') && datasets.DATASETS.find((d) => datasets.idOf(d) === id);
      if (ds) {
        const f = datasets.liveFields(ds);
        if (f && f.dateModified) body = ld.setMember(body, n.s, 'dateModified', f.dateModified);
        if (f && f.temporalCoverage) body = ld.setMember(body, n.s, 'temporalCoverage', f.temporalCoverage);
        continue;
      }
      if (!t.some((x) => DATED_TYPES.includes(x)) || !id.startsWith(pageUrl + '#')) continue;
      /* dateModified after datePublished when both are new; setMember
         appends, so insert in that order */
      if (!n.node.datePublished && dates.published) body = ld.setMember(body, n.s, 'datePublished', dates.published);
      body = ld.setMember(body, n.s, 'dateModified', dates.modified);
      dated++;
    }
    return body;
  });
  if (!dated) warnings.push(`${file}: no dated JSON-LD node for ${pageUrl}`);
  return out;
}

function main() {
  const all = pageDates();
  const warnings = [];
  const report = [];
  let written = 0;
  for (const p of Object.values(all)) {
    const modified = p.dateModified || today;
    const published = p.firstCommit && p.firstCommit <= modified ? p.firstCommit : null;
    if (!p.file) continue;
    const file = path.join(PUB, p.file);
    if (!fs.existsSync(file)) { warnings.push(`${p.file}: missing, skipped`); continue; }
    const before = fs.readFileSync(file, 'utf8');
    let src = stampLine(before, modified, p.file, warnings);
    src = stampLd(src, p.url, { modified, published }, p.file, warnings);
    if (src !== before) { fs.writeFileSync(file, src); written++; }
    report.push(`${p.route.padEnd(11)} ${modified}${p.gitKnown ? '' : '  (git date unknown: data and stamped dates only)'}${src !== before ? '  written' : ''}`);
  }

  /* the landing's dates, for src/ (imported at build time) */
  const home = all['/'];
  let prev = {};
  try { prev = JSON.parse(fs.readFileSync(GENERATED, 'utf8')); } catch { /* first run */ }
  const prevHome = prev['/'] || {};
  const homeModified = home.dateModified || today;
  const gen = {
    '/': {
      datePublished: prevHome.datePublished || (home.firstCommit && home.firstCommit <= homeModified ? home.firstCommit : homeModified),
      dateModified: homeModified,
    },
  };
  const json = JSON.stringify(gen, null, 2) + '\n';
  fs.mkdirSync(path.dirname(GENERATED), { recursive: true });
  let prevText = '';
  try { prevText = fs.readFileSync(GENERATED, 'utf8'); } catch { /* none */ }
  if (json !== prevText) { fs.writeFileSync(GENERATED, json); written++; }
  report.unshift(`/           ${homeModified}  (src/generated/page-dates.json${json !== prevText ? ', written' : ''})`);

  console.log(`build-page-meta: ${written} file(s) written`);
  report.forEach((l) => console.log('  ' + l));
  warnings.forEach((w) => console.warn('  warning: ' + w));
}

main();
