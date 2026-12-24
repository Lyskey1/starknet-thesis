'use strict';
/* The three committed data series behind the STRK numbers, as schema.org
   Dataset nodes (2026-12-24).

   They are emitted on /about ("How the numbers are sourced") and are meant
   for /strk, the page they describe; the @ids live under /strk for that
   reason. scripts/build-page-meta.js refreshes, on whatever page carries
   them, the two fields that move when a backfill script rewrites a file:
   temporalCoverage (first to last row) and dateModified (the file's own
   "generated" stamp). Everything else is fixed text. No license field: the
   site states none. */
const fs = require('fs');
const path = require('path');

const PUB = path.join(__dirname, '..', '..', 'public');
const ORIGIN = 'https://starknetthesis.io';

const DATASETS = [
  {
    key: 'staking-history',
    file: 'assets/data/strk-staking-history.json',
    rows: 'months',
    name: 'STRK and BTC staking on Starknet, monthly',
    description: 'Monthly STRK and BTC staked on Starknet, read from the staking contracts at past blocks, with monthly STRK and BTC prices from Binance and the STRK circulating supply. The staking history on the STRK dashboard.',
  },
  {
    key: 'strk20-pool-users',
    file: 'assets/data/strk20-pool-users.json',
    rows: 'days',
    name: 'STRK20 privacy pool depositors, daily',
    description: 'Cumulative unique depositors to the STRK20 privacy pool by UTC day, counted from the pool contract’s onchain Deposit events. The pool users series on the STRK dashboard.',
  },
  {
    key: 'block-time',
    file: 'assets/data/block-time-history.json',
    rows: 'days',
    name: 'Starknet block time, daily average',
    description: 'Daily average Starknet block time: blocks per UTC day from onchain block timestamps, 86,400 seconds divided by that count. The block time history on the STRK dashboard.',
  },
];

const idOf = (d) => ORIGIN + '/strk#dataset-' + d.key;

/* the moving fields, read from the file; null when it cannot be read */
function liveFields(d) {
  let j;
  try { j = JSON.parse(fs.readFileSync(path.join(PUB, d.file), 'utf8')); } catch { return null; }
  const rows = Array.isArray(j[d.rows]) ? j[d.rows] : [];
  const dates = rows.map((r) => r && r.date).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x || '')).sort();
  const out = {};
  if (dates.length) out.temporalCoverage = dates[0] + '/' + dates[dates.length - 1];
  if (/^\d{4}-\d{2}-\d{2}/.test(j.generated || '')) out.dateModified = j.generated.slice(0, 10);
  return out;
}

/* the full node, as pasted on a page */
function node(d) {
  const f = liveFields(d) || {};
  const n = {
    '@type': 'Dataset',
    '@id': idOf(d),
    name: d.name,
    description: d.description,
    url: ORIGIN + '/strk',
    creator: { '@id': ORIGIN + '/#lyskey' },
    publisher: { '@id': ORIGIN + '/#organization' },
    isAccessibleForFree: true,
  };
  if (f.temporalCoverage) n.temporalCoverage = f.temporalCoverage;
  if (f.dateModified) n.dateModified = f.dateModified;
  n.distribution = { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: ORIGIN + '/' + d.file };
  return n;
}

module.exports = { DATASETS, idOf, liveFields, node };

/* `node scripts/lib/datasets.js` prints the three nodes, ready to paste */
if (require.main === module) console.log(JSON.stringify(DATASETS.map(node)));
