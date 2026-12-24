#!/usr/bin/env node
/* Sitemap <lastmod> dates, derived instead of typed (2026-11-19; one date
   source since 2026-12-24).

   public/sitemap.xml carried hand-written dates, and they went stale: on
   2026-11-19 six of the seven still said early September while every page
   had changed that week. A lastmod that never moves teaches a crawler to
   ignore it.

   Runs in `npm run build`, after build-page-meta.js. For each URL already
   in the sitemap it rewrites <lastmod> and nothing else (the URL list stays
   hand-maintained). The date is the page's date from scripts/lib/page-dates.js,
   the same one the page shows under its h1, its JSON-LD and the agent files
   carry: the last content commit of the page's own files, the newest item it
   prints from a data file, never earlier than the date already published.
   That module also covers a shallow clone (VERCEL_DEEP_CLONE unset): the
   git date is then unknown and the data and stamped dates decide alone.

   Written as a UTC calendar day, YYYY-MM-DD (a valid W3C date).

   Exits non-zero only if sitemap.xml is missing or has no <url> entries. */
'use strict';
const fs = require('fs');
const path = require('path');
const { pageDates, ORIGIN } = require('./lib/page-dates');

const SITEMAP = path.join(__dirname, '..', 'public', 'sitemap.xml');

if (!fs.existsSync(SITEMAP)) { console.error('build-sitemap: public/sitemap.xml is missing'); process.exit(1); }
const dates = pageDates();
let xml = fs.readFileSync(SITEMAP, 'utf8');
let seen = 0;
const report = [];
const listed = new Set();

xml = xml.replace(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]*)<\/lastmod>/g, (block, loc, old) => {
  seen += 1;
  const route = loc.replace(ORIGIN, '').replace(/\/$/, '') || '/';
  listed.add(route);
  const d = dates[route];
  if (!d || !d.dateModified) { report.push(`${route}  kept (no date known)`); return block; }
  const next = d.dateModified;
  report.push(`${route}  ${old} -> ${next}${d.gitKnown ? '' : ' (git date unknown)'}`);
  return block.replace(`<lastmod>${old}</lastmod>`, `<lastmod>${next}</lastmod>`);
});

if (!seen) { console.error('build-sitemap: no <url> entries with <lastmod> found in sitemap.xml'); process.exit(1); }
fs.writeFileSync(SITEMAP, xml);
console.log(`build-sitemap: ${seen} urls`);
report.forEach((l) => console.log('  ' + l));
Object.keys(dates).filter((r) => !listed.has(r)).forEach((r) => console.warn(`  warning: ${r} has a page date but no <url> in sitemap.xml`));
