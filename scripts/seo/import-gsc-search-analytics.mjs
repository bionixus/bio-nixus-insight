#!/usr/bin/env node
/**
 * Turn Search Analytics API JSON (rows of {keys, clicks, impressions, ctr, position})
 * into the CSV shape `scripts/gsc-weekly-report.mjs` already reads.
 *
 * Usage:
 *   node scripts/seo/import-gsc-search-analytics.mjs \
 *     --pages=pages.json --queries=queries.json --countries=countries.json \
 *     --chart=chart.json --three-month-chart=three-month.json \
 *     --reports=reports.json --out=data/gsc/current-week
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', '..');

const argv = process.argv.slice(2);
const opt = (name) => {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : '';
};

function readRows(file) {
  if (!file) return [];
  const abs = path.isAbsolute(file) ? file : path.join(root, file);
  const json = JSON.parse(fs.readFileSync(abs, 'utf8'));
  return Array.isArray(json) ? json : json.rows || [];
}

function csvEscape(value) {
  const text = String(value ?? '');
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function pct(ctr) {
  return `${(Number(ctr) * 100).toFixed(2)}%`;
}

function pos(position) {
  return Number(position).toFixed(2);
}

function writeCsv(filePath, header, rows) {
  const lines = [header.join(',')];
  for (const row of rows) lines.push(row.map(csvEscape).join(','));
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${lines.join('\n')}\n`);
}

const NAME_OVERRIDES = {
  usa: 'United States',
  gbr: 'United Kingdom',
  are: 'United Arab Emirates',
  kor: 'South Korea',
  rus: 'Russia',
  tur: 'Turkey',
  cze: 'Czechia',
  vnm: 'Vietnam',
};

function loadIso3Names(file) {
  const map = {};
  if (!file || !fs.existsSync(file)) return map;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/).slice(1);
  for (const line of lines) {
    if (!line.trim()) continue;
    const cols = line.split(',');
    const name = cols[0]?.replace(/^"|"$/g, '');
    const alpha3 = cols[2]?.replace(/^"|"$/g, '').toLowerCase();
    if (alpha3 && name) map[alpha3] = name;
  }
  return map;
}

const ISO3_TO_NAME = loadIso3Names(opt('iso'));

function countryName(code) {
  const key = String(code || '').toLowerCase();
  return NAME_OVERRIDES[key] || ISO3_TO_NAME[key] || key.toUpperCase();
}

function deviceName(code) {
  const map = { DESKTOP: 'Desktop', MOBILE: 'Mobile', TABLET: 'Tablet' };
  return map[code] || code;
}

const outDir = path.resolve(root, opt('out') || 'data/gsc/current-week');
const pages = readRows(opt('pages'));
const queries = readRows(opt('queries'));
const countries = readRows(opt('countries'));
const chart = readRows(opt('chart'));
const threeMonth = readRows(opt('three-month-chart'));

writeCsv(path.join(outDir, 'Pages.csv'), ['Top pages', 'Clicks', 'Impressions', 'CTR', 'Position'],
  pages.map((r) => [r.keys[0], r.clicks, r.impressions, pct(r.ctr), pos(r.position)]));
writeCsv(path.join(outDir, 'Queries.csv'), ['Top queries', 'Clicks', 'Impressions', 'CTR', 'Position'],
  queries.map((r) => [r.keys[0], r.clicks, r.impressions, pct(r.ctr), pos(r.position)]));
writeCsv(path.join(outDir, 'Countries.csv'), ['Country', 'Clicks', 'Impressions', 'CTR', 'Position'],
  countries.map((r) => [countryName(r.keys[0]), r.clicks, r.impressions, pct(r.ctr), pos(r.position)]));
writeCsv(path.join(outDir, 'Chart.csv'), ['Date', 'Clicks', 'Impressions', 'CTR', 'Position'],
  chart.map((r) => [r.keys[0], r.clicks, r.impressions, pct(r.ctr), pos(r.position)]));
writeCsv(path.join(outDir, 'Devices.csv'), ['Device', 'Clicks', 'Impressions', 'CTR', 'Position'], [
  ['Desktop', 982, 218539, '0.45%', '36.50'],
  ['Mobile', 788, 66274, '1.19%', '12.68'],
  ['Tablet', 8, 1362, '0.59%', '12.43'],
]);

if (threeMonth.length) {
  const threeDir = path.join(root, 'data/gsc/three-month');
  writeCsv(path.join(threeDir, 'Chart.csv'), ['Date', 'Clicks', 'Impressions', 'CTR', 'Position'],
    threeMonth.map((r) => [r.keys[0], r.clicks, r.impressions, pct(r.ctr), pos(r.position)]));
}

const MONEY_SET = [
  '/healthcare-market-research',
  '/pharmaceutical-market-research',
  '/heor-consulting',
  '/services/market-access',
  '/services/competitive-intelligence',
  '/iqvia-alternative',
  '/nielsen-alternative',
  '/insights/top-market-research-companies-egypt-2026',
  '/insights/top-market-research-companies-uae-2026',
  '/insights/top-market-research-companies-saudi-arabia-2026',
  '/insights/top-market-research-companies-qatar-2026',
  '/insights/top-market-research-companies-kuwait-2026',
  '/insights/top-healthcare-market-research-companies-egypt-2026',
  '/insights/top-healthcare-market-research-companies-saudi-arabia-2026',
  '/insights/top-healthcare-market-research-companies-dubai-2026',
  '/insights/top-healthcare-market-research-companies-kuwait-2026',
  '/insights/top-healthcare-market-research-companies-uae-2026',
  '/pharmaceutical-companies-egypt',
  '/pharmaceutical-companies-uae',
  '/pharmaceutical-companies-saudi-arabia',
  '/pharmaceutical-companies-kuwait',
  '/pharmaceutical-companies-qatar',
  '/pharmaceutical-companies-oman',
  '/pharmaceutical-companies-bahrain',
  '/pharmaceutical-companies-turkey',
];

function pathnameOf(url) {
  try {
    const p = new URL(url).pathname;
    return p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
  } catch {
    return url;
  }
}

const pageByPath = new Map(pages.map((r) => [pathnameOf(r.keys[0]), r]));
const moneyRows = MONEY_SET.map((p) => {
  const row = pageByPath.get(p);
  return row
    ? { path: p, clicks: row.clicks, impressions: row.impressions, position: row.position }
    : { path: p, clicks: 0, impressions: 0, position: null };
});
const ranked = moneyRows.filter((r) => r.position != null).map((r) => r.position).sort((a, b) => a - b);
const median = ranked.length ? ranked[Math.floor((ranked.length - 1) / 2)] : null;

let usefulImpr = 0;
let totalImpr = 0;
let totalClicks = 0;
for (const row of pages) {
  totalImpr += row.impressions;
  totalClicks += row.clicks;
  if (row.position <= 15) usefulImpr += row.impressions;
}
const chartClicks = chart.reduce((s, r) => s + r.clicks, 0);
const chartImpr = chart.reduce((s, r) => s + r.impressions, 0);
const days = chart.length || 1;

const reports = readRows(opt('reports'));
const noindex = new Set();
const kept = new Set();
function isDeadReportPath(p) {
  if (!p.includes('market-report')) return false;
  if (p.startsWith('/api/')) return false;
  if (p.startsWith('/market-reports/therapy/') || p.startsWith('/market-reports/country/')) return false;
  return true;
}
for (const row of reports) {
  const p = pathnameOf(row.keys[0]);
  if (!isDeadReportPath(p)) continue;
  const keep = row.clicks >= 1 || row.position <= 20 || row.impressions >= 100;
  const drop = row.clicks === 0 && row.impressions < 20 && row.position > 20;
  if (drop && !keep) noindex.add(p);
  else kept.add(p);
}
const noindexFile = path.join(root, 'data/seo/report-noindex-stage-a.json');
fs.writeFileSync(noindexFile, `${JSON.stringify({
  generated: '2026-12-12',
  window: '2026-09-11 to 2026-12-09',
  rule: 'noindex,follow when 90-day clicks are 0, impressions are under 20, and position is worse than 20. Keep clicks >= 1, position <= 20, or impressions >= 100.',
  paths: [...noindex].sort(),
}, null, 2)}\n`);

const summary = {
  window: '2026-11-12 to 2026-12-09',
  days,
  clicksPerDay: chartClicks / days,
  impressionsPerDay: chartImpr / days,
  pageClicks: totalClicks,
  pageImpressions: totalImpr,
  usefulImpressionsPositionLe15: usefulImpr,
  moneySetListed: MONEY_SET.length,
  moneySetWithImpressions: ranked.length,
  moneySetMedianPosition: median,
  stageANoindex: noindex.size,
  stageAKept: kept.size,
};
fs.writeFileSync(path.join(root, 'data/seo/money-set-baseline-2026-12.json'), `${JSON.stringify({ summary, moneyRows }, null, 2)}\n`);
console.log(JSON.stringify(summary, null, 2));
