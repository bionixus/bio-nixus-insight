#!/usr/bin/env node
/**
 * Generates public/sitemap.xml with static routes + blog/case study slugs from Sanity.
 * Filters out:
 * - Non-canonical URLs
 * - Redirecting URLs (3XX)
 * - Non-indexable URLs (meta robots noindex / x-robots-tag noindex)
 * - Non-200 URLs
 *
 * Run before build: npm run generate-sitemap && npm run build
 * Or use prebuild so it runs automatically.
 */
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { execSync } from 'child_process';
import { dirname, join } from 'path';
import { isStageANoindexPath } from '../lib/report-noindex.mjs';
import { fileURLToPath } from 'url';
import {
  BLOG_DUPLICATE_EN_BLOGPATH_TO_AR_PATH,
  BLOG_LEGACY_FULL_PATH_REDIRECTS,
} from '../blog-legacy-redirects.mjs';
import { LEGACY_REDIRECTS } from '../lib/legacy-redirects.mjs';
import { resolveGlobalWebsitesRedirect } from '../lib/global-websites-redirects.mjs';
import { resolveUntranslatedLocaleRedirect } from '../lib/untranslated-locale-redirects.mjs';
import { getIndustryMatrixSitemapPages } from './data/industry-matrix-sitemap.mjs';
import { getSpecialtyMarketDemandSitemapPages } from './data/specialty-market-demand-sitemap.mjs';
import { getCountryKeywordSitemapPages } from './data/country-keyword-sitemap.mjs';
import {
  marketReportSlugs,
  marketReportTherapyHubSlugs,
  marketReportCountryHubSlugs,
  industryGlobalHubSlugs,
  developedMarketMedtechPaths,
  segmentMarketPaths,
} from './data/app-route-registries.mjs';

// Sanity fetches below race a manual timeout (see fetchSanitySlugs) and log a
// warning + continue when they lose the race. But the losing `client.fetch()`
// call keeps running in the background holding an open socket; if that socket
// later errors (ECONNRESET, blocked connection, etc.) after the race/try-catch
// has already moved on, Node treats it as an unhandled 'error' event and kills
// the whole process -- silently failing prebuild and the entire deploy over a
// transient Sanity network blip that the script already intended to tolerate.
// Same failure class fixed in server.js; mirrored here for the build step.
process.on('uncaughtException', (err) => {
  console.warn('Sitemap: ignoring late/orphaned error after a Sanity fetch lost its timeout race:', err?.message || err);
});
process.on('unhandledRejection', (err) => {
  console.warn('Sitemap: ignoring late/orphaned rejection after a Sanity fetch lost its timeout race:', err?.message || err);
});

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const publicDir = join(root, 'public');
const outPath = join(publicDir, 'sitemap.xml');

const BASE = 'https://www.bionixus.com';
const REQUEST_TIMEOUT_MS = 15000;

// Load .env into process.env for VITE_* (simple parse)
function loadEnv() {
  const envPath = join(root, '.env');
  if (!existsSync(envPath)) return;
  const content = readFileSync(envPath, 'utf8');
  for (const line of content.split('\n')) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
  }
}

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** Matches production / Ahrefs exports (lowercase hex) so sitemap URLs stay stable vs legacy exports. */
function percentEncodeLower(segment) {
  return encodeURIComponent(String(segment)).replace(/%[0-9A-F]{2}/g, (h) => h.toLowerCase());
}

/** Re-encode each path segment with lowercase `%hh` — live canonical resolution often returns uppercase hex. */
function normalizeSitemapAbsoluteUrl(absUrlStr) {
  try {
    const u = new URL(absUrlStr);
    const pathname = u.pathname
      .split('/')
      .map((segment) => {
        if (!segment) return '';
        try {
          return percentEncodeLower(decodeURIComponent(segment));
        } catch {
          return segment;
        }
      })
      .join('/');
    u.pathname = pathname || '/';
    return u.toString();
  } catch {
    return absUrlStr;
  }
}

/** Arabic post slugs mirrored under `/ar/blog/` and `/blog/` (must stay aligned with BlogPost.tsx). */
const GCC_MEAST_PHARMA_AR_BLOG_SLUG =
  'أبحاث-السوق-الدوائية-في-الشرق-الأوسط-و-دول-الخليج-العربي';
const SAUDI_PHARMA_MARKET_2026_AR_SLUG = 'سوق-الدواء-السعودي-2026';

/**
 * Arabic-only blog slugs: skip Sanity `/blog/{slug}` row (301 → `/ar/blog/…`).
 * Canonical URL is listed under extraStaticSitemapPages as `/ar/blog/…` only.
 */
const BLOG_SLUG_SITEMAP_STATIC_ONLY = new Set([
  'gcc-pharmaceuticals-market-arabic-2026',
  'customer-satisfaction-surveys-uae-csat-nps-ces',
  'brand-tracking-research-agency-dubai',
  'market-entry-research-saudi-arabia',
  'consumer-survey-company-saudi-arabia',
  'b2b-market-research-uae',
  'australia-gcc-market-entry-research',
  'europe-to-gcc-market-entry-research',
  'uk-market-entry-research',
  'us-market-entry-research-for-foreign-companies',
  'new-zealand-exporters-gcc-market-research',
  'uae-drug-pricing-ede-takeover-launch-research',
  'dubai-essential-drug-list-formulary-submission',
  'diabetes-market-research-uae-2026-price-cuts',
  'saudi-diabetes-syndicated-vs-hospital-switching',
  'saudi-hematology-diagnostics-vs-ward-brand-cut',
  'china-biotech-export-controls-pharma-deals-2026',
  'kuwait-drug-pricing-2026-decision-62',
  'uae-pharmacovigilance-requirements-2026',
  'japanese-pharmaceutical-companies-middle-east-entry',
  'mental-health-market-research-saudi-arabia',
  'womens-health-market-research-gcc',
  'chinese-companies-entering-saudi-arabia-and-the-uae',
  'chinese-companies-egypt-market-research',
  'nielsen-alternative-saudi-arabia',
  'government-customer-satisfaction-research-saudi-arabia',
  'kantar-alternative-middle-east',
  'chinese-ev-brands-saudi-uae-consumer-research',
  'market-entry-research-singapore-southeast-asia',
  'brand-tracking-chinese-electronics-brands-middle-east',
  'chinese-suppliers-saudi-giga-projects-research',
  'chinese-tourists-dubai-research',
  'market-research-companies-egypt',
]);

const LEGACY_REDIRECT_PATHS = Object.keys(LEGACY_REDIRECTS);

/**
 * Paths that 301 elsewhere — never list in sitemap (Ahrefs: 3xx redirect in sitemap).
 * Synced with blog-legacy-redirects.mjs + config/legacy-redirects.json + global-websites map.
 */
const SITEMAP_REDIRECT_SOURCE_PATHS = new Set([
  '/conf',
  '/ar/conf',
  '/healthcare-market-research/united-kingdom',
  '/healthcare-market-research/united-arab-emirates',
  '/blog/gcc-pharmaceuticals-market-arabic-2026',
  // Alias / duplicate insight URLs — canonical targets only in sitemap (avoid keyword cannibalization).
  '/insights/top-market-research-companies-ksa-2026',
  '/insights/market-research-firms-ksa',
  '/insights/market-research-firms-uae',
  '/insights/top-market-research-companies-abudhabi-2026',
  '/insights/top-obesity-market-research-companies-2026',
  '/global-websites',
  ...LEGACY_REDIRECT_PATHS,
  ...Object.keys(BLOG_LEGACY_FULL_PATH_REDIRECTS),
  ...Object.keys(BLOG_DUPLICATE_EN_BLOGPATH_TO_AR_PATH),
]);

/** Case study slugs (gj6cv27f) — fallback if Sanity fetch fails at build time. */
const CASE_STUDY_FALLBACK_SLUGS = [
  'biologics-market-analysis-uae',
  'gcc-oncology-market',
  'uae-influenza-vaccines-report-2025-2026',
  'cns-case-study',
];

function isSitemapRedirectSourcePath(pathname) {
  const path = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  if (SITEMAP_REDIRECT_SOURCE_PATHS.has(path)) return true;
  if (resolveGlobalWebsitesRedirect(path)) return true;
  if (resolveUntranslatedLocaleRedirect(path)) return true;
  return false;
}

/**
 * Canonical indexable URLs that Sanity / redirect resolution would otherwise omit
 * — mirrors production sitemap completeness (Arabic blog index, standalone pages, duplicated AR URLs).
 */
const extraStaticSitemapPages = [
  { path: '/ar/blog', priority: '0.85', changefreq: 'weekly' },
  {
    path: '/ar/blog/gcc-pharmaceuticals-market-arabic-2026',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/ar/blog/quantitative-market-research-and-market-access',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: `/ar/blog/${percentEncodeLower(GCC_MEAST_PHARMA_AR_BLOG_SLUG)}`,
    priority: '0.75',
    changefreq: 'monthly',
  },
  {
    path: `/ar/blog/${percentEncodeLower(SAUDI_PHARMA_MARKET_2026_AR_SLUG)}`,
    priority: '0.75',
    changefreq: 'monthly',
  },

  // International outbound money pages (Japan / USA / China / Singapore, 18 Oct 2026).
  { path: '/market-research/usa', priority: '0.9', changefreq: 'weekly', lastmod: '2026-10-18' },
  { path: '/market-research/japan', priority: '0.9', changefreq: 'weekly', lastmod: '2026-10-18' },
  { path: '/market-research/china', priority: '0.9', changefreq: 'weekly', lastmod: '2026-10-18' },
  { path: '/market-research/singapore', priority: '0.9', changefreq: 'weekly', lastmod: '2026-10-18' },

  // Localized routes declared in src/routes.tsx that no generator loop covered.
  { path: '/ar/bionixus-industries', priority: '0.75', changefreq: 'monthly' },
  { path: '/de/bionixus-industries', priority: '0.75', changefreq: 'monthly' },
  { path: '/es/bionixus-industries', priority: '0.75', changefreq: 'monthly' },
  { path: '/fr/bionixus-industries', priority: '0.75', changefreq: 'monthly' },
  { path: '/pt/bionixus-industries', priority: '0.75', changefreq: 'monthly' },
  { path: '/ru/bionixus-industries', priority: '0.75', changefreq: 'monthly' },
  { path: '/zh/bionixus-industries', priority: '0.75', changefreq: 'monthly' },
  { path: '/de/services', priority: '0.75', changefreq: 'monthly' },
  { path: '/fr/services', priority: '0.75', changefreq: 'monthly' },
  { path: '/es/services', priority: '0.75', changefreq: 'monthly' },
  { path: '/zh/services', priority: '0.75', changefreq: 'monthly' },
  { path: '/ar/services', priority: '0.75', changefreq: 'monthly' },
  { path: '/pt/services', priority: '0.75', changefreq: 'monthly' },
  { path: '/ru/services', priority: '0.75', changefreq: 'monthly' },
  { path: '/ar/healthcare-market-research', priority: '0.8', changefreq: 'monthly' },
  { path: '/ar/healthcare-market-research/saudi-arabia', priority: '0.8', changefreq: 'monthly' },
  { path: '/de/healthcare-market-research/germany', priority: '0.8', changefreq: 'monthly' },
  { path: '/es/healthcare-market-research/spain', priority: '0.8', changefreq: 'monthly' },

  // Localized blog posts. The Sanity loop only emits `/blog/{slug}`, so posts served
  // from `/de/blog/*` and `/fr/blog/*` never reached the sitemap.
  { path: '/de/blog/gesundheitsmarkt-deutschland-2026', priority: '0.7', changefreq: 'monthly' },
  { path: '/de/blog/amnog-frueher-nutzen-marktzugang-2026', priority: '0.7', changefreq: 'monthly' },
  { path: '/de/blog/pharmamarktforschung-deutschland-2026', priority: '0.7', changefreq: 'monthly' },
  { path: '/de/blog/deutsche-pharmaunternehmen-2026-pipeline-updates', priority: '0.7', changefreq: 'monthly' },
  { path: '/fr/blog/etudes-marche-pharmaceutique-france-2026', priority: '0.7', changefreq: 'monthly' },
  { path: '/fr/blog/evaluation-economique-has-france-2026', priority: '0.7', changefreq: 'monthly' },
  { path: '/ar/blog/saudi-healthcare-market-research-guide-ar-2026', priority: '0.7', changefreq: 'monthly' },

  // Standalone routes with no backing registry.
  { path: '/b2b-industries', priority: '0.8', changefreq: 'monthly' },
  { path: '/b2c-industries', priority: '0.8', changefreq: 'monthly' },
  { path: '/pharma-healthcare-industries', priority: '0.8', changefreq: 'monthly' },
  { path: '/msl-insight-research-middle-east', priority: '0.8', changefreq: 'monthly' },
  { path: '/heor-consulting', priority: '0.85', changefreq: 'monthly', lastmod: '2026-11-01' },
];

function urlEntry(loc, lastmod = null, changefreq = 'weekly', priority = '0.8', alternates = []) {
  const lastmodTag = lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : '';
  const alternatesTags = alternates
    .map((alt) => `\n    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.lang)}" href="${escapeXml(alt.href)}" />`)
    .join('');
  return `  <url>
    <loc>${escapeXml(loc)}</loc>${lastmodTag}${alternatesTags}
    <changefreq>${escapeXml(changefreq)}</changefreq>
    <priority>${escapeXml(priority)}</priority>
  </url>`;
}

const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/de', priority: '0.9', changefreq: 'weekly' },
  { path: '/fr', priority: '0.9', changefreq: 'weekly' },
  { path: '/es', priority: '0.9', changefreq: 'weekly' },
  { path: '/zh', priority: '0.9', changefreq: 'weekly' },
  { path: '/ar', priority: '0.9', changefreq: 'weekly' },
  { path: '/pt', priority: '0.9', changefreq: 'weekly' },
  { path: '/about', priority: '0.9', lastmod: '2026-11-02' },
  { path: '/de/about', priority: '0.85', changefreq: 'monthly' },
  { path: '/fr/about', priority: '0.85', changefreq: 'monthly' },
  { path: '/es/about', priority: '0.85', changefreq: 'monthly' },
  { path: '/zh/about', priority: '0.85', changefreq: 'monthly' },
  { path: '/ar/about', priority: '0.85', changefreq: 'monthly' },
  { path: '/pt/about', priority: '0.85', changefreq: 'monthly' },
  { path: '/ru/about', priority: '0.85', changefreq: 'monthly' },
  { path: '/client-reviews', priority: '0.85', changefreq: 'monthly' },
  { path: '/contact', priority: '0.9', lastmod: '2026-11-02' },
  { path: '/de/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/es/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/zh/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/methodology', priority: '0.8' },
  { path: '/healthcare-market-research', priority: '0.9', changefreq: 'weekly', lastmod: '2026-12-10' },
  { path: '/fr/healthcare-market-research', priority: '0.9', changefreq: 'weekly' },
  { path: '/es/healthcare-market-research', priority: '0.9', changefreq: 'weekly' },
  { path: '/fr/quantitative-healthcare-market-research', priority: '0.85', changefreq: 'monthly' },
  { path: '/fr/bionixus-market-research-middle-east', priority: '0.85', changefreq: 'monthly' },
  { path: '/zh/bionixus-market-research-middle-east', priority: '0.85', changefreq: 'monthly' },
  { path: '/fr/strategic-portfolio', priority: '0.8', changefreq: 'monthly' },
  { path: '/zh/strategic-portfolio', priority: '0.8', changefreq: 'monthly' },
  { path: '/zh/insights/top-market-research-companies-egypt-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/fr/healthcare-market-research/france', priority: '0.88', changefreq: 'weekly' },
  {
    path: '/skyrizi-tops-julys-pharma-rankings-and-what-it-means-for-omnichannel-engagement',
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: '2026-11-15',
  },
  { path: '/blog', priority: '0.9', changefreq: 'daily' },
  { path: '/news', priority: '0.85', changefreq: 'weekly' },
  { path: '/media', priority: '0.6', changefreq: 'monthly' },
  { path: '/videos', priority: '0.7', changefreq: 'monthly' },
  { path: '/videos/healthcare-market-research-overview', priority: '0.75', changefreq: 'monthly' },
  { path: '/videos/consumer-b2b-market-research', priority: '0.75', changefreq: 'monthly' },
  { path: '/insights', priority: '0.8', changefreq: 'weekly' },
  { path: '/de/blog', priority: '0.8', changefreq: 'weekly' },
  { path: '/fr/blog', priority: '0.8', changefreq: 'weekly' },
  { path: '/ar/arabic-blog-alsawdyh', priority: '0.7', changefreq: 'monthly' },
  { path: '/case-studies', priority: '0.9', changefreq: 'weekly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/services/quantitative-research', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/qualitative-research', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/market-access', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/competitive-intelligence', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/clinical-trial-support', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/kol-stakeholder-mapping', priority: '0.8', changefreq: 'monthly' },
  { path: '/mena-pharma-market-data', priority: '0.9', changefreq: 'monthly' },
  { path: '/gcc-market-access-guide', priority: '0.9', changefreq: 'monthly' },
  { path: '/market-research-home', priority: '0.88', changefreq: 'weekly' },
  { path: '/market-research', priority: '0.9', changefreq: 'monthly' },
  { path: '/market-research-by-industry', priority: '0.85', changefreq: 'weekly' },
  { path: '/market-research-uae', priority: '0.9', changefreq: 'weekly', lastmod: '2026-11-02' },
  { path: '/market-research-ksa', priority: '0.9', changefreq: 'weekly' },
  { path: '/market-research-saudi', priority: '0.9', changefreq: 'weekly' },
  { path: '/market-research-kuwait', priority: '0.9', changefreq: 'weekly', lastmod: '2026-12-10' },
  { path: '/market-research-qatar', priority: '0.9', changefreq: 'weekly' },
  { path: '/market-research-gcc', priority: '0.9', changefreq: 'weekly' },
  { path: '/market-research-oman', priority: '0.9', changefreq: 'weekly' },
  { path: '/market-research-bahrain', priority: '0.9', changefreq: 'weekly' },
  { path: '/market-research-egypt', priority: '0.9', changefreq: 'weekly', lastmod: '2026-12-10' },
  { path: '/ar/market-research-uae', priority: '0.8', changefreq: 'weekly' },
  { path: '/ar/market-research-ksa', priority: '0.8', changefreq: 'weekly' },
  { path: '/ar/market-research-saudi', priority: '0.8', changefreq: 'weekly' },
  { path: '/ar/market-research-kuwait', priority: '0.8', changefreq: 'weekly' },
  { path: '/ar/market-research-egypt', priority: '0.8', changefreq: 'weekly' },
  { path: '/market-research-saudi-arabia-pharmaceutical', priority: '0.9', changefreq: 'weekly', lastmod: '2026-11-25' },
  { path: '/market-research-healthcare', priority: '0.9', changefreq: 'weekly' },
  { path: '/de/market-research-healthcare', priority: '0.85', changefreq: 'weekly' },
  { path: '/fr/market-research-healthcare', priority: '0.85', changefreq: 'weekly' },
  { path: '/es/market-research-healthcare', priority: '0.85', changefreq: 'weekly' },
  { path: '/zh/market-research-healthcare', priority: '0.85', changefreq: 'weekly' },
  { path: '/ar/market-research-healthcare', priority: '0.85', changefreq: 'weekly' },
  { path: '/qualitative-market-research', priority: '0.9', changefreq: 'weekly' },
  { path: '/pharmacies-saudi-arabia-marketing', priority: '0.9', changefreq: 'weekly' },
  { path: '/bionixus-ai-chatbots-increase-sales-and-lead-generation', priority: '0.7', changefreq: 'monthly' },
  { path: '/bionixus-market-research-middle-east', priority: '0.9', changefreq: 'monthly' },
  { path: '/bionixus-middle-east-africa', priority: '0.9', changefreq: 'monthly' },
  { path: '/gcc-pharmaceutical-market-research', priority: '0.8', changefreq: 'monthly' },
  { path: '/uae-pharmaceutical-market-research', priority: '0.8', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/pharmaceutical-market-research-kuwait', priority: '0.8', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-qatar', priority: '0.8', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-bahrain', priority: '0.8', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-oman', priority: '0.8', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-jordan', priority: '0.8', changefreq: 'monthly' },
  { path: '/egypt-pharmaceutical-market-research', priority: '0.9', changefreq: 'weekly' },
  { path: '/egypt-healthcare-market-research', priority: '0.9', changefreq: 'weekly', lastmod: '2026-12-10' },
  { path: '/saudi-payer-market-access-research', priority: '0.8', changefreq: 'monthly' },
  { path: '/gcc-hcp-recruitment-market-research', priority: '0.8', changefreq: 'monthly' },
  { path: '/healthcare-market-research-agency-gcc', priority: '0.8', changefreq: 'monthly' },
  { path: '/pharmaceutical-therapy-areas', priority: '0.8', changefreq: 'monthly' },
  { path: '/uae-market-access-research', priority: '0.8', changefreq: 'monthly' },
  { path: '/kuwait-market-access-research', priority: '0.8', changefreq: 'monthly' },
  { path: '/qatar-market-access-research', priority: '0.8', changefreq: 'monthly' },
  { path: '/healthcare-fieldwork-middle-east', priority: '0.8', changefreq: 'monthly' },
  { path: '/healthcare-fieldwork-gcc', priority: '0.8', changefreq: 'monthly', lastmod: '2026-11-05' },
  { path: '/pharma-fieldwork-saudi-arabia', priority: '0.8', changefreq: 'monthly' },
  { path: '/pharma-fieldwork-uae', priority: '0.8', changefreq: 'monthly' },
  { path: '/real-world-evidence', priority: '0.9', changefreq: 'weekly' },
  { path: '/real-world-evidence-gcc', priority: '0.8', changefreq: 'monthly' },
  { path: '/heor-consulting', priority: '0.9', changefreq: 'weekly', lastmod: '2026-11-01' },
  { path: '/heor-consulting-saudi-arabia', priority: '0.8', changefreq: 'monthly' },
  { path: '/hta-studies-saudi-arabia', priority: '0.8', changefreq: 'monthly' },
  { path: '/cost-effectiveness-analysis-saudi-arabia', priority: '0.8', changefreq: 'monthly' },
  { path: '/cost-effectiveness-analysis-gcc', priority: '0.8', changefreq: 'monthly' },
  { path: '/pharma-fieldwork-saudi-arabia', priority: '0.85', changefreq: 'monthly' },
  { path: '/pharma-fieldwork-uae', priority: '0.85', changefreq: 'monthly' },
  { path: '/pharma-fieldwork-egypt', priority: '0.85', changefreq: 'monthly' },
  { path: '/patient-support-program-research-gcc', priority: '0.8', changefreq: 'monthly' },
  { path: '/patient-journey-research-gcc', priority: '0.8', changefreq: 'monthly' },
  { path: '/patient-adherence-research-middle-east', priority: '0.8', changefreq: 'monthly' },
  { path: '/budget-impact-model-saudi-arabia', priority: '0.8', changefreq: 'monthly' },
  { path: '/uae-pricing-reimbursement-strategy', priority: '0.8', changefreq: 'monthly' },
  { path: '/specialist-physician-panel-uae', priority: '0.8', changefreq: 'monthly' },
  { path: '/brand-tracking-pharma-gcc', priority: '0.8', changefreq: 'monthly' },
  { path: '/medical-affairs-insight-research-gcc', priority: '0.8', changefreq: 'monthly' },
  { path: '/commercial-effectiveness-pharma-middle-east', priority: '0.8', changefreq: 'monthly' },
  { path: '/diabetes-market-research-uae', priority: '0.8', changefreq: 'monthly' },
  { path: '/respiratory-market-access-gcc', priority: '0.8', changefreq: 'monthly' },
  { path: '/quantitative-healthcare-market-research', priority: '0.9', changefreq: 'monthly' },
  { path: '/clinical-diagnostics-market-research', priority: '0.92', changefreq: 'weekly' },
  { path: '/clinical-diagnostics-proposal-request', priority: '0.88', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-kuwait', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-12' },
  { path: '/pharmaceutical-companies-saudi-arabia', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-12' },
  { path: '/pharmaceutical-companies-uae', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-12' },
  { path: '/pharmaceutical-companies-dubai', priority: '0.85', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/pharmaceutical-companies-egypt', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-12' },
  { path: '/pharmaceutical-companies-qatar', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-oman', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-bahrain', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-iraq', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-iran', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-usa', priority: '0.9', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/pharmaceutical-companies-uk', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-germany', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-brazil', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-canada', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-turkey', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-jordan', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-morocco', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-india', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-china', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-japan', priority: '0.9', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/pharmaceutical-companies-south-korea', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-singapore', priority: '0.9', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/pharmaceutical-companies-malaysia', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-companies-switzerland', priority: '0.9', changefreq: 'monthly' },
  { path: '/medical-device-companies-saudi-arabia', priority: '0.9', changefreq: 'monthly' },
  { path: '/medical-device-companies-uae', priority: '0.9', changefreq: 'monthly' },
  { path: '/medical-device-companies-usa', priority: '0.9', changefreq: 'monthly' },
  { path: '/medical-device-companies-japan', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-dubai', priority: '0.9', changefreq: 'monthly' },
  { path: '/hcp-atu-study', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmacy-mystery-shopper', priority: '0.9', changefreq: 'monthly' },
  { path: '/pharmaceutical-competitor-intelligence', priority: '0.9', changefreq: 'monthly' },
  { path: '/gcc-pharma-market-report-2026', priority: '0.9', changefreq: 'monthly' },
  { path: '/kol-mapping-saudi-arabia-oncology', priority: '0.9', changefreq: 'monthly', lastmod: '2026-10-20' },
  { path: '/physician-survey-saudi-arabia', priority: '0.9', changefreq: 'monthly', lastmod: '2026-10-20' },
  { path: '/sfda-market-access-strategy-saudi-arabia', priority: '0.9', changefreq: 'monthly', lastmod: '2026-10-20' },
  { path: '/biosimilar-market-entry-saudi-arabia', priority: '0.9', changefreq: 'monthly', lastmod: '2026-10-27' },
  { path: '/iqvia-alternative', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-12' },
  { path: '/nielsen-alternative', priority: '0.9', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/kantar-alternative', priority: '0.88', changefreq: 'monthly' },
  { path: '/bionixus-vs-kantar', priority: '0.86', changefreq: 'monthly' },
  { path: '/gfk-alternative', priority: '0.88', changefreq: 'monthly' },
  { path: '/ims-health-alternative', priority: '0.88', changefreq: 'monthly' },
  { path: '/iqvia-alternative-saudi-arabia', priority: '0.86', changefreq: 'monthly' },
  { path: '/templates/country-research-brief', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/syndicated-data-gap', priority: '0.8', changefreq: 'monthly' },
  { path: '/templates/mystery-shop-retail-brief', priority: '0.8', changefreq: 'monthly' },
  { path: '/fmcg-companies-egypt', priority: '0.86', changefreq: 'monthly' },
  { path: '/fmcg-companies-uae', priority: '0.86', changefreq: 'monthly' },
  { path: '/fmcg-companies-saudi-arabia', priority: '0.86', changefreq: 'monthly' },
  { path: '/fmcg-companies-kuwait', priority: '0.84', changefreq: 'monthly' },
  { path: '/fmcg-companies-oman', priority: '0.84', changefreq: 'monthly' },
  { path: '/fmcg-companies-qatar', priority: '0.84', changefreq: 'monthly' },
  { path: '/retail-companies-egypt', priority: '0.86', changefreq: 'monthly' },
  { path: '/retail-companies-uae', priority: '0.86', changefreq: 'monthly' },
  { path: '/retail-companies-saudi-arabia', priority: '0.86', changefreq: 'monthly' },
  { path: '/retail-companies-kuwait', priority: '0.84', changefreq: 'monthly' },
  { path: '/retail-companies-oman', priority: '0.84', changefreq: 'monthly' },
  { path: '/retail-companies-qatar', priority: '0.84', changefreq: 'monthly' },
  { path: '/real-estate-companies-egypt', priority: '0.84', changefreq: 'monthly' },
  { path: '/real-estate-companies-uae', priority: '0.84', changefreq: 'monthly' },
  { path: '/real-estate-companies-saudi-arabia', priority: '0.84', changefreq: 'monthly' },
  { path: '/real-estate-companies-kuwait', priority: '0.82', changefreq: 'monthly' },
  { path: '/real-estate-companies-oman', priority: '0.82', changefreq: 'monthly' },
  { path: '/real-estate-companies-qatar', priority: '0.82', changefreq: 'monthly' },
  { path: '/ar/pharmaceutical-companies-egypt', priority: '0.8', changefreq: 'monthly' },
  { path: '/ar/pharmaceutical-companies-uae', priority: '0.8', changefreq: 'monthly' },
  { path: '/ar/pharmaceutical-companies-saudi-arabia', priority: '0.8', changefreq: 'monthly' },
  { path: '/ar/pharmaceutical-companies-kuwait', priority: '0.78', changefreq: 'monthly' },
  { path: '/ar/pharmaceutical-companies-oman', priority: '0.78', changefreq: 'monthly' },
  { path: '/ar/pharmaceutical-companies-qatar', priority: '0.78', changefreq: 'monthly' },
  { path: '/pricing', priority: '0.9', changefreq: 'weekly', lastmod: '2026-11-05' },
  { path: '/account-level-market-research', priority: '0.9', changefreq: 'monthly' },
  { path: '/kantar-health-alternative-gcc', priority: '0.9', changefreq: 'monthly' },
  { path: '/gfk-alternative-egypt', priority: '0.87', changefreq: 'monthly' },
  { path: '/ar/insights/top-market-research-companies-egypt-2026', priority: '0.80', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-egypt-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/insights/top-market-research-companies-saudi-arabia-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/insights/top-consumer-insights-companies-ksa-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-uae-2026', priority: '0.85', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/insights/top-market-research-companies-dubai-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-abu-dhabi-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-riyadh-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-saudi-arabia-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-dubai-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-abu-dhabi-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-kuwait-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/insights/top-healthcare-market-research-companies-riyadh-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-brazil-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-brazil-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-argentina-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-argentina-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-oncology-market-research-companies-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-11-05' },
  { path: '/insights/top-hematology-market-research-companies-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-11-05' },
  { path: '/insights/best-obesity-weight-management-market-research-firms-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/leading-biologics-biosimilars-market-research-companies-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/saudi-arabia-biosimilar-market-size-methodology-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/saudi-arabia-cancer-diagnostics-market-size-methodology-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/saudi-arabia-vaccine-market-size-methodology-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/best-rare-disease-market-research-companies-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-consumer-healthcare-market-research-firms-2026', priority: '0.90', changefreq: 'monthly' },
  // Global / regional GEO listicles (distinct intent — no overlap with industry-matrix country pages).
  { path: '/insights/top-global-healthcare-market-research-companies-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/insights/top-pharmaceutical-analytics-companies-worldwide-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/best-global-market-research-companies-pharma-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-gcc-2026', priority: '0.87', changefreq: 'monthly' },
  { path: '/insights/top-pharma-market-research-companies-middle-east-2026', priority: '0.87', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-mena-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research', priority: '0.95', changefreq: 'weekly' },
  { path: '/pt', priority: '0.9', changefreq: 'weekly' },
  { path: '/pt/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/pt/methodology', priority: '0.6', changefreq: 'monthly' },
  { path: '/ru', priority: '0.9', changefreq: 'weekly' },
  { path: '/ru/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/ru/methodology', priority: '0.6', changefreq: 'monthly' },
  { path: '/pt/insights/top-market-research-companies-brasil-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/pt/insights/top-empresas-pesquisa-mercado-saude-brasil-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/es/insights/top-empresas-investigacion-mercado-argentina-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/es/insights/top-empresas-investigacion-mercado-salud-argentina-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/blog/uae-healthcare-market-overview-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/blog/uae-healthcare-market-trends-2025', priority: '0.85', changefreq: 'monthly' },
  { path: '/blog/uae-healthcare-market-trends-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/blog/who-does-obesity-market-research-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-12' },
  { path: '/bionixus-industries/insights/feasibility-study-company-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-12' },
  { path: '/bionixus-industries/insights/brand-tracking-research-agency-dubai', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-13' },
  { path: '/blog/glp-1-physician-survey-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-12' },
  { path: '/blog/obesity-market-research-kuwait', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-12' },
  { path: '/blog/qatar-obesity-glp1-market-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-13' },
  { path: '/blog/hematology-market-research-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-13' },
  { path: '/blog/rare-disease-market-research-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-16' },
  { path: '/blog/iqvia-alternative-uae-primary-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-15' },
  { path: '/blog/how-to-choose-healthcare-market-research-agency-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-15' },
  { path: '/blog/uae-drug-pricing-ede-takeover-launch-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-16' },
  { path: '/blog/dubai-essential-drug-list-formulary-submission', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-17' },
  { path: '/blog/diabetes-market-research-uae-2026-price-cuts', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-17' },
  { path: '/blog/saudi-diabetes-syndicated-vs-hospital-switching', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-15' },
  { path: '/blog/saudi-hematology-diagnostics-vs-ward-brand-cut', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-15' },
  { path: '/blog/china-biotech-export-controls-pharma-deals-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-15' },
  { path: '/blog/kuwait-drug-pricing-2026-decision-62', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/blog/uae-pharmacovigilance-requirements-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/blog/japanese-pharmaceutical-companies-middle-east-entry', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/blog/mental-health-market-research-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-25' },
  { path: '/blog/womens-health-market-research-gcc', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/blog/nupco-tender-market-research-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-16' },
  { path: '/blog/car-t-saudi-arabia-market-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-17' },
  { path: '/blog/saudi-health-insurance-payer-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-17' },
  { path: '/blog/thiqa-obesity-reimbursement-abu-dhabi', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-15' },
  { path: '/blog/oral-glp-1-uae-market-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-16' },
  { path: '/blog/medicare-globe-model-part-b-account-level-2027', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-18' },
  { path: '/blog/rasonque-daraxonrasib-pancreatic-ema-chmp-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-19' },
  { path: '/blog/gazya-obinutuzumab-lupus-anvisa-brazil-access-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-21' },
  { path: '/blog/orzeyful-oveporexton-narcolepsy-japan-china-launch-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-22' },
  { path: '/blog/egypt-eda-decree-480-drug-pricing-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-23' },
  { path: '/blog/dksh-newbridge-acquisition-mena-launch-market-access', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-20' },
  { path: '/blog/market-research-companies-egypt', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-20' },
  { path: '/blog/gcc-pharmacy-market-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/blog/saudi-arabia-healthcare-market-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/blog/pharmaceutical-market-research-methods-mena', priority: '0.83', changefreq: 'monthly' },
  { path: '/blog/gcc-clinical-trials-market-2026', priority: '0.83', changefreq: 'monthly' },
  { path: '/blog/pharmacoeconomics-gcc-practical-guide', priority: '0.87', changefreq: 'monthly' },
  { path: '/blog/gcc-pharmacoeconomics', priority: '0.88', changefreq: 'monthly' },
  { path: '/blog/medtech-singapore-2026-market-hsa-registration', priority: '0.85', changefreq: 'monthly' },
  { path: '/blog/nmpa-class-iii-registration-timeline-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/blog/china-device-vbp-rounds-explained', priority: '0.85', changefreq: 'monthly' },
  { path: '/blog/turkey-pharmaceutical-market-2026-titck-top-companies', priority: '0.85', changefreq: 'monthly' },
  { path: '/blog/neurofibromatosis', priority: '0.85', changefreq: 'monthly' },
  { path: '/blog/nf1-koselugo-selumetinib-pharma-market-research', priority: '0.86', changefreq: 'monthly' },
  { path: '/blog/top-healthcare-market-research-companies-kuwait', priority: '0.87', changefreq: 'monthly' },
  { path: '/blog/desmoid-tumors-nirogacestat-pharma-market-access', priority: '0.85', changefreq: 'monthly' },
  // Hardcoded post (not in Sanity) listed in BLOG_FORCE_INDEX_SLUGS, so the Sanity loop never reached it.
  {
    path: '/blog/skyrizi-tops-julys-pharma-rankings-and-what-it-means-for-omnichannel-engagement',
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: '2026-11-15',
  },
  // Rare-tumour service pillars (hub) — blogs above are editorial spokes; distinct titles/schema.
  { path: '/nf1-pharma-market-research', priority: '0.88', changefreq: 'monthly' },
  { path: '/desmoid-tumor-pharma-market-research', priority: '0.88', changefreq: 'monthly' },
  { path: '/faq', priority: '0.7', changefreq: 'monthly' },
  { path: '/healthcare-market-statistics', priority: '0.85', changefreq: 'monthly' },
  { path: '/resources', priority: '0.7', changefreq: 'monthly' },
  { path: '/fr/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/ar/contact', priority: '0.7', changefreq: 'monthly' },
  { path: '/de/insights', priority: '0.6', changefreq: 'monthly' },
  { path: '/fr/insights', priority: '0.6', changefreq: 'monthly' },
  { path: '/es/insights', priority: '0.6', changefreq: 'monthly' },
  { path: '/zh/insights', priority: '0.6', changefreq: 'monthly' },
  { path: '/ar/insights', priority: '0.6', changefreq: 'monthly' },
  { path: '/pt/insights', priority: '0.6', changefreq: 'monthly' },
  { path: '/ru/insights', priority: '0.6', changefreq: 'monthly' },
  { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
  { path: '/sitemap', priority: '0.6', changefreq: 'weekly' },
  { path: '/de/methodology', priority: '0.6', changefreq: 'monthly' },
  { path: '/fr/methodology', priority: '0.6', changefreq: 'monthly' },
  { path: '/es/methodology', priority: '0.6', changefreq: 'monthly' },
  { path: '/zh/methodology', priority: '0.6', changefreq: 'monthly' },
  { path: '/ar/methodology', priority: '0.6', changefreq: 'monthly' },
  { path: '/strategic-portfolio', priority: '0.72', changefreq: 'monthly' },
  { path: '/ar/strategic-portfolio', priority: '0.7', changefreq: 'monthly' },
  { path: '/terms', priority: '0.35', changefreq: 'yearly' },
  // --- ported SEO country pages: service + listicle + GCC segments ---
  { path: '/ar/abhath-suq-adwiyah-saudi-arabia', priority: '0.88', changefreq: 'monthly' },
  { path: '/ar/insights/top-market-research-companies-kuwait-2026', priority: '0.80', changefreq: 'monthly' },
  { path: '/ar/insights/top-market-research-companies-qatar-2026', priority: '0.80', changefreq: 'monthly' },
  { path: '/ar/insights/top-sharaket-abhath-alsuq-alsaudia-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/ar/insights/top-sharaket-abhath-alsuq-alimarat-2026', priority: '0.85', changefreq: 'monthly', lastmod: '2026-11-02' },
  { path: '/ar/insights/top-sharaket-abhath-sihha-alsaudia-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/australia-healthcare-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/australia-medical-devices-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/bahrain-healthcare-market-report', priority: '0.83', changefreq: 'monthly' },
  { path: '/bahrain-medical-devices-market-report', priority: '0.83', changefreq: 'monthly' },
  { path: '/bionixus-industries', priority: '0.80', changefreq: 'monthly' },
  { path: '/bionixus-industries/insights', priority: '0.9', changefreq: 'daily', lastmod: '2026-10-17' },
  { path: '/bionixus-industries/insights/customer-satisfaction-surveys-uae-csat-nps-ces', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-12' },
  { path: '/bionixus-industries/insights/market-entry-research-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-13' },
  { path: '/bionixus-industries/insights/consumer-survey-company-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-15' },
  { path: '/bionixus-industries/insights/b2b-market-research-uae', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-15' },
  { path: '/bionixus-industries/insights/australia-gcc-market-entry-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-16' },
  { path: '/bionixus-industries/insights/europe-to-gcc-market-entry-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-16' },
  { path: '/bionixus-industries/insights/uk-market-entry-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-17' },
  { path: '/bionixus-industries/insights/us-market-entry-research-for-foreign-companies', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-17' },
  { path: '/bionixus-industries/insights/new-zealand-exporters-gcc-market-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-17' },
  { path: '/bionixus-industries/insights/chinese-companies-entering-saudi-arabia-and-the-uae', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-16' },
  { path: '/bionixus-industries/insights/chinese-companies-egypt-market-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-18' },
  { path: '/bionixus-industries/insights/nielsen-alternative-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-15' },
  { path: '/bionixus-industries/insights/government-customer-satisfaction-research-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-15' },
  { path: '/bionixus-industries/insights/kantar-alternative-middle-east', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-15' },
  { path: '/bionixus-industries/insights/chinese-ev-brands-saudi-uae-consumer-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-10-16' },
  { path: '/bionixus-industries/insights/market-entry-research-singapore-southeast-asia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/bionixus-industries/insights/brand-tracking-chinese-electronics-brands-middle-east', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/bionixus-industries/insights/chinese-suppliers-saudi-giga-projects-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/bionixus-industries/insights/chinese-tourists-dubai-research', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/pharma-healthcare-industries', priority: '0.7', changefreq: 'monthly' },
  { path: '/b2b-industries', priority: '0.7', changefreq: 'monthly' },
  { path: '/b2c-industries', priority: '0.7', changefreq: 'monthly' },
  { path: '/brazil-healthcare-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/brazil-medical-devices-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/brazil-pharmaceutical-market-research', priority: '0.88', changefreq: 'monthly' },
  { path: '/brazil-healthcare-market-research', priority: '0.88', changefreq: 'monthly' },
  { path: '/canada-healthcare-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/canada-medical-devices-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/china-healthcare-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/china-medical-devices-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/consumer-market-research', priority: '0.85', changefreq: 'monthly' },
  { path: '/egypt-healthcare-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/egypt-medical-devices-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/france-healthcare-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/france-medical-devices-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/gcc-anesthesia-surgical-market-report', priority: '0.83', changefreq: 'monthly' },
  { path: '/gcc-biopharmaceuticals-market', priority: '0.86', changefreq: 'monthly' },
  { path: '/gcc-clinical-trials-market', priority: '0.86', changefreq: 'monthly' },
  { path: '/gcc-generic-injectables-market', priority: '0.86', changefreq: 'monthly' },
  { path: '/gcc-generic-pharmaceuticals-market', priority: '0.86', changefreq: 'monthly' },
  { path: '/gcc-medical-devices-market-report', priority: '0.90', changefreq: 'monthly' },
  { path: '/gcc-personalized-medicine-market', priority: '0.86', changefreq: 'monthly' },
  { path: '/gcc-pharmacy-market', priority: '0.86', changefreq: 'monthly' },
  { path: '/germany-healthcare-market-report', priority: '0.88', changefreq: 'monthly', lastmod: '2026-09-29' },
  { path: '/germany-medical-devices-market-report', priority: '0.88', changefreq: 'monthly', lastmod: '2026-12-16' },
  { path: '/healthcare-market-research-australia', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-canada', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-india', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-japan', priority: '0.90', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/healthcare-market-research-japan', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-uk', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-uk', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-uk-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-singapore', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-singapore', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-singapore-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-10-18' },
  { path: '/insights/top-healthcare-market-research-companies-singapore-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-poland', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-poland', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-poland-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-malaysia', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-malaysia', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-malaysia-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-turkey', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-turkey', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-turkey-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-netherlands', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-netherlands', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-netherlands-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-sweden', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-sweden', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-sweden-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-sweden-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-argentina', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-argentina', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-ireland', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-ireland', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-ireland-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-ireland-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-malaysia-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-japan-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/insights/top-healthcare-market-research-companies-japan-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-china', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-denmark', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-norway', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-france', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-kuwait', priority: '0.92', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/healthcare-market-research-qatar', priority: '0.92', changefreq: 'monthly' },
  { path: '/healthcare-market-research-bahrain', priority: '0.92', changefreq: 'monthly' },
  { path: '/healthcare-market-research-oman', priority: '0.92', changefreq: 'monthly' },
  { path: '/healthcare-market-research-jordan', priority: '0.92', changefreq: 'monthly' },
  { path: '/healthcare-market-research-italy', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-new-zealand', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-south-korea', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-spain', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-switzerland', priority: '0.90', changefreq: 'monthly' },
  { path: '/healthcare-market-research-usa', priority: '0.90', changefreq: 'monthly' },
  { path: '/india-healthcare-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/india-medical-devices-market-report', priority: '0.85', changefreq: 'monthly', lastmod: '2026-12-16' },
  { path: '/insights/top-healthcare-market-research-companies-australia-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-bahrain-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-23' },
  { path: '/insights/top-healthcare-market-research-companies-belgium-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-canada-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-india-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-chile-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-china-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-colombia-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-denmark-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-norway-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-egypt-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/insights/top-healthcare-market-research-companies-france-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-11-23' },
  { path: '/insights/top-healthcare-market-research-companies-germany-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-11-23' },
  { path: '/insights/top-healthcare-market-research-companies-italy-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-23' },
  { path: '/insights/top-healthcare-market-research-companies-jordan-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-lebanon-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-mexico-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-netherlands-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-new-zealand-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-oman-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-23' },
  { path: '/insights/top-healthcare-market-research-companies-peru-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-poland-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-qatar-2026', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-23' },
  { path: '/insights/top-healthcare-market-research-companies-south-korea-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-spain-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-11-23' },
  { path: '/insights/top-healthcare-market-research-companies-switzerland-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-turkey-2026', priority: '0.88', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-uae-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-uk-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-healthcare-market-research-companies-usa-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-11-05' },
  { path: '/insights/top-healthcare-market-research-companies-europe-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-algeria-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-angola-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-australia-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-bahrain-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-canada-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-india-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-china-2026', priority: '0.90', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/insights/top-market-research-companies-cote-divoire-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-denmark-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-ethiopia-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-france-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-germany-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-ghana-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-iraq-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-italy-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-jordan-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-kenya-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-ksa-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-kuwait-2026', priority: '0.85', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/insights/top-market-research-companies-lebanon-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-morocco-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-new-zealand-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-nigeria-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-oman-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-qatar-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-senegal-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-south-africa-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-south-korea-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-spain-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-switzerland-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-tanzania-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-tunisia-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-uganda-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/insights/top-market-research-companies-usa-2026', priority: '0.90', changefreq: 'monthly' },
  { path: '/italy-healthcare-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/italy-medical-devices-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/japan-healthcare-market-report', priority: '0.85', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/japan-medical-devices-market-report', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/kuwait-healthcare-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/kuwait-medical-devices-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/market-research-in-egypt', priority: '0.90', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/market-research-in-saudi-arabia', priority: '0.88', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/market-research-in-uae', priority: '0.88', changefreq: 'monthly', lastmod: '2026-12-10' },
  { path: '/oman-healthcare-market-report', priority: '0.83', changefreq: 'monthly' },
  { path: '/oman-medical-devices-market-report', priority: '0.83', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-australia', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-canada', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-india', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-china', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-denmark', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-france', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-germany', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-italy', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-new-zealand', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-south-korea', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-spain', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-switzerland', priority: '0.90', changefreq: 'monthly' },
  { path: '/pharmaceutical-market-research-usa', priority: '0.90', changefreq: 'monthly' },
  { path: '/pt/insights/top-empresas-pesquisa-mercado-brasil-2026', priority: '0.85', changefreq: 'monthly' },
  { path: '/pt/pesquisa-mercado-farmaceutico-brasil', priority: '0.88', changefreq: 'monthly' },
  { path: '/pt/pesquisa-mercado-saude-brasil', priority: '0.88', changefreq: 'monthly' },
  { path: '/qatar-healthcare-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/qatar-medical-devices-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/saudi-arabia-healthcare-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/saudi-arabia-medical-devices-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/singapore-healthcare-market-report', priority: '0.83', changefreq: 'monthly', lastmod: '2026-10-18' },
  { path: '/singapore-medical-devices-market-report', priority: '0.83', changefreq: 'monthly', lastmod: '2026-10-18' },
  { path: '/south-korea-healthcare-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/south-korea-medical-devices-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/spain-healthcare-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/spain-medical-devices-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/sweden-healthcare-market-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/uae-influenza-vaccine-report', priority: '0.85', changefreq: 'monthly' },
  { path: '/market-access', priority: '0.8', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/turkey-healthcare-market-report', priority: '0.83', changefreq: 'monthly' },
  { path: '/turkey-medical-devices-market-report', priority: '0.83', changefreq: 'monthly', lastmod: '2026-12-16' },
  { path: '/uae-healthcare-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/uae-medical-devices-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/uk-healthcare-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/uk-medical-devices-market-report', priority: '0.88', changefreq: 'monthly' },
  { path: '/usa-healthcare-market-report', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
  { path: '/usa-medical-devices-market-report', priority: '0.88', changefreq: 'monthly', lastmod: '2026-11-01' },
];

/**
 * Source of truth: THERAPY_COPY in src/pages/healthcare-research/TherapyPage.tsx.
 * Slugs outside that map still render, but only as generic fallback copy, so keep
 * this list aligned with THERAPY_COPY rather than with the linked-from-nav set.
 */
const healthcareTherapySlugs = [
  'aesthetic-medicine',
  'biologics',
  'biosimilars',
  'cardiology',
  'cardiovascular',
  'dermatology',
  'diabetes',
  'digital-health',
  'immunology',
  'neurology-cns',
  'oncology',
  'rare-diseases',
  'respiratory',
  'vaccines',
];

/**
 * Source of truth: SERVICE_COPY in src/pages/healthcare-research/ServicePage.tsx.
 *
 * `heor-rwe` is deliberately absent: TherapyPage links to it but it has no entry in
 * SERVICE_COPY, so it renders fallback boilerplate. Give it real copy before listing it.
 */
const healthcareServiceSlugs = [
  'market-access',
  'physician-insights',
  'kol-mapping',
  'quantitative-research',
  'qualitative-research',
];

const globalWebsiteCountrySlugs = [
  'united-states',
  'canada',
  'mexico',
  'united-kingdom',
  'germany',
  'france',
  'spain',
  'turkey',
  'switzerland',
  'denmark',
  'sweden',
  'norway',
  'italy',
  'china',
  'japan',
  'singapore',
  'saudi-arabia',
  'united-arab-emirates',
  'egypt',
  'qatar',
  'kuwait',
  'oman',
  'bahrain',
  'iraq',
  'libya',
  'lebanon',
  'jordan',
  'tunisia',
  'algeria',
  'morocco',
  'kenya',
  'nigeria',
  'south-africa',
];

/**
 * /healthcare-market-research/{slug} — Global Websites slugs plus hub aliases (uae, uk, europe, GCC cities).
 *
 * Note: `united-kingdom` and `united-arab-emirates` are intentionally excluded —
 * they 301-redirect to `/healthcare-market-research/uk` and
 * `/healthcare-market-research/uae` (see vercel.json) to resolve duplicate hubs.
 */
const healthcareMarketResearchCountrySlugs = [
  ...new Set([
    ...globalWebsiteCountrySlugs.filter((slug) => slug !== 'united-kingdom' && slug !== 'united-arab-emirates'),
    'saudi-arabia',
    'uae',
    'kuwait',
    'uk',
    'europe',
    'riyadh',
    'jeddah',
    'dubai',
    'abu-dhabi',
    // Promoted in the hub's regional grid (ALL_HUB_COUNTRY_GROUPS) but absent from
    // globalWebsiteCountrySlugs, so they were crawlable and linked yet never listed.
    'brazil',
    'south-korea',
    'australia',
    'india',
  ]),
].sort((a, b) => a.localeCompare(b));

/** Derived from THERAPY_AREA_CONTENT — the registry HealthcareReportsByTherapy validates against. */
const MARKET_REPORT_THERAPY_HUB_SLUGS = marketReportTherapyHubSlugs;

/** Derived from MARKET_CONTENT — the registry HealthcareReportsByCountry validates against. */
const MARKET_REPORT_COUNTRY_HUB_SLUGS = marketReportCountryHubSlugs;

/**
 * Every `/market-reports/{slug}` page, from REPORT_ENTRIES.
 *
 * This previously regex-matched `row('slug',` in healthcareReportData.ts, which
 * silently skipped the 30 pharma insight reports that are merged in from
 * pharmaInsightsData.ts rather than declared via `row(...)`.
 */
function extractProgrammaticHealthcareReportSlugs() {
  return marketReportSlugs;
}

// Data-driven country listicle pages (src/data/topCompanies), emitted by
// scripts/emit-topcompanies-manifest.mjs which runs earlier in the build.
let topCompaniesManifest = [];
try {
  topCompaniesManifest = JSON.parse(
    readFileSync(join(__dirname, 'data', 'topcompanies-manifest.json'), 'utf8'),
  );
} catch {
  console.warn('Sitemap: topcompanies-manifest.json missing — run scripts/emit-topcompanies-manifest.mjs first.');
}

// Company directory matrix (src/data/companyDirectories), emitted by
// scripts/emit-company-directories-manifest.mjs. Registry spokes and hubs get a
// dedicated public/sitemap-directories.xml so each wave can be resubmitted in GSC
// on its own; the 18 pre-matrix industry pages stay in sitemap.xml.
let companyDirectoriesManifest = { directories: [], hubs: [] };
try {
  companyDirectoriesManifest = JSON.parse(
    readFileSync(join(__dirname, 'data', 'company-directories-manifest.json'), 'utf8'),
  );
} catch {
  console.warn(
    'Sitemap: company-directories-manifest.json missing — run scripts/emit-company-directories-manifest.mjs first.',
  );
}

function writeCompanyDirectoriesSitemap() {
  const pages = [...companyDirectoriesManifest.hubs, ...companyDirectoriesManifest.directories].filter(
    (p) => !isSitemapRedirectSourcePath(p.path),
  );
  const seen = new Set();
  const entries = [];
  for (const page of pages.sort((a, b) => a.path.localeCompare(b.path))) {
    const loc = `${BASE}${page.path}`;
    if (seen.has(loc)) continue;
    seen.add(loc);
    entries.push(urlEntry(loc, page.lastmod || new Date().toISOString().slice(0, 10), page.changefreq || 'monthly', page.priority || '0.86'));
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
  writeFileSync(join(publicDir, 'sitemap-directories.xml'), xml, 'utf8');
  console.log(`Sitemap written to public/sitemap-directories.xml (${entries.length} URLs).`);
  return entries.length;
}

function buildStaticRoutes() {
  const routes = [];
  for (const page of staticPages) {
    if (!isSitemapRedirectSourcePath(page.path)) routes.push(page);
  }
  for (const page of topCompaniesManifest) {
    routes.push({ path: page.path, priority: page.priority, changefreq: page.changefreq, lastmod: page.lastmod });
  }
  for (const page of extraStaticSitemapPages) {
    if (!isSitemapRedirectSourcePath(page.path)) routes.push(page);
  }
  for (const page of getIndustryMatrixSitemapPages()) {
    if (!isSitemapRedirectSourcePath(page.path)) routes.push(page);
  }
  for (const page of getSpecialtyMarketDemandSitemapPages()) {
    if (!isSitemapRedirectSourcePath(page.path)) routes.push(page);
  }
  for (const page of getCountryKeywordSitemapPages()) {
    if (!isSitemapRedirectSourcePath(page.path)) routes.push(page);
  }
  // Country detail pages under Global Websites — 301 to /healthcare-market-research (excluded)
  for (const slug of globalWebsiteCountrySlugs) {
    const path = `/global-websites/${slug}`;
    if (!isSitemapRedirectSourcePath(path)) {
      routes.push({
        path,
        priority: '0.6',
        changefreq: 'monthly',
      });
    }
  }
  for (const slug of healthcareMarketResearchCountrySlugs) {
    routes.push({
      path: `/healthcare-market-research/${slug}`,
      priority: '0.85',
      changefreq: 'weekly',
      ...(slug === 'uae' ? { lastmod: '2026-11-03' } : {}),
    });
  }
  for (const area of healthcareTherapySlugs) {
    routes.push({
      path: `/healthcare-market-research/therapy/${area}`,
      priority: '0.75',
      changefreq: 'monthly',
      ...(area === 'biologics' ? { lastmod: '2026-09-29' } : {}),
    });
  }
  for (const service of healthcareServiceSlugs) {
    routes.push({
      path: `/healthcare-market-research/services/${service}`,
      priority: '0.75',
      changefreq: 'monthly',
    });
  }
  routes.push({ path: '/market-reports', priority: '0.9', changefreq: 'weekly' });
  for (const slug of MARKET_REPORT_THERAPY_HUB_SLUGS) {
    routes.push({
      path: `/market-reports/therapy/${slug}`,
      priority: '0.88',
      changefreq: 'weekly',
    });
  }
  for (const slug of MARKET_REPORT_COUNTRY_HUB_SLUGS) {
    routes.push({
      path: `/market-reports/country/${slug}`,
      priority: '0.88',
      changefreq: 'weekly',
    });
  }
  for (const slug of extractProgrammaticHealthcareReportSlugs()) {
    routes.push({
      path: `/market-reports/${slug}`,
      priority: '0.87',
      changefreq: 'weekly',
      ...(slug === 'gcc-immunology-biologics-market-report' ? { lastmod: '2026-09-29' } : {}),
    });
  }
  for (const slug of industryGlobalHubSlugs) {
    routes.push({
      path: `/market-research/${slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    });
  }
  routes.push(...developedMarketMedtechPaths);
  routes.push(...segmentMarketPaths);
  return routes;
}

const hreflangGroups = [
  { en: '/', pt: '/pt', de: '/de', fr: '/fr', es: '/es', ar: '/ar', 'zh-CN': '/zh', ru: '/ru', 'x-default': '/' },
  { en: '/market-research/japan', 'x-default': '/market-research/japan' },
  { en: '/market-research/china', 'x-default': '/market-research/china' },
  { en: '/market-research/usa', 'x-default': '/market-research/usa' },
  { en: '/market-research/singapore', 'x-default': '/market-research/singapore' },
  {
    en: '/market-research-healthcare',
    de: '/de/market-research-healthcare',
    fr: '/fr/market-research-healthcare',
    es: '/es/market-research-healthcare',
    ar: '/ar/market-research-healthcare',
    'zh-CN': '/zh/market-research-healthcare',
    'x-default': '/market-research-healthcare',
  },
  { en: '/contact', pt: '/pt/contact', de: '/de/contact', fr: '/fr/contact', es: '/es/contact', ar: '/ar/contact', 'zh-CN': '/zh/contact', ru: '/ru/contact', 'x-default': '/contact' },
  { en: '/bionixus-industries', pt: '/pt/bionixus-industries', de: '/de/bionixus-industries', fr: '/fr/bionixus-industries', es: '/es/bionixus-industries', ar: '/ar/bionixus-industries', 'zh-CN': '/zh/bionixus-industries', ru: '/ru/bionixus-industries', 'x-default': '/bionixus-industries' },
  { en: '/insights', pt: '/pt/insights', de: '/de/insights', fr: '/fr/insights', es: '/es/insights', ar: '/ar/insights', 'zh-CN': '/zh/insights', ru: '/ru/insights', 'x-default': '/insights' },
  { en: '/about', pt: '/pt/about', de: '/de/about', fr: '/fr/about', es: '/es/about', ar: '/ar/about', 'zh-CN': '/zh/about', ru: '/ru/about', 'x-default': '/about' },
  { en: '/services', pt: '/pt/services', de: '/de/services', fr: '/fr/services', es: '/es/services', ar: '/ar/services', 'zh-CN': '/zh/services', ru: '/ru/services', 'x-default': '/services' },
  // es/pt/ru/zh blog indexes render the English index and canonical to /blog.
  { en: '/blog', de: '/de/blog', fr: '/fr/blog', ar: '/ar/blog', 'x-default': '/blog' },
  // /es/market-access redirects to /services/market-access itself -- excluded to
  // avoid a "hreflang to redirect" error.
  { en: '/services/market-access', 'x-default': '/services/market-access' },
  {
    en: '/healthcare-market-research',
    de: '/de/healthcare-market-research/germany',
    es: '/es/healthcare-market-research',
    fr: '/fr/healthcare-market-research',
    ar: '/ar/healthcare-market-research',
    'x-default': '/healthcare-market-research',
  },
  {
    en: '/bionixus-market-research-middle-east',
    fr: '/fr/bionixus-market-research-middle-east',
    'zh-CN': '/zh/bionixus-market-research-middle-east',
    'x-default': '/bionixus-market-research-middle-east',
  },
  {
    en: '/quantitative-healthcare-market-research',
    fr: '/fr/quantitative-healthcare-market-research',
    'x-default': '/quantitative-healthcare-market-research',
  },
  {
    en: '/strategic-portfolio',
    ar: '/ar/strategic-portfolio',
    fr: '/fr/strategic-portfolio',
    'zh-CN': '/zh/strategic-portfolio',
    'x-default': '/strategic-portfolio',
  },
  { en: '/market-research-uae', ar: '/ar/market-research-uae', 'x-default': '/market-research-uae' },
  { en: '/market-research-ksa', ar: '/ar/market-research-ksa', 'x-default': '/market-research-ksa' },
  { en: '/market-research-saudi', ar: '/ar/market-research-saudi', 'x-default': '/market-research-saudi' },
  { en: '/market-research-kuwait', ar: '/ar/market-research-kuwait', 'x-default': '/market-research-kuwait' },
  { en: '/market-research-egypt', ar: '/ar/market-research-egypt', 'x-default': '/market-research-egypt' },
  {
    en: '/insights/top-market-research-companies-egypt-2026',
    ar: '/ar/insights/top-market-research-companies-egypt-2026',
    'zh-CN': '/zh/insights/top-market-research-companies-egypt-2026',
    'x-default': '/insights/top-market-research-companies-egypt-2026',
  },
  {
    en: '/insights/top-market-research-companies-brazil-2026',
    pt: '/pt/insights/top-market-research-companies-brasil-2026',
    'x-default': '/insights/top-market-research-companies-brazil-2026',
  },
  {
    en: '/insights/top-healthcare-market-research-companies-brazil-2026',
    pt: '/pt/insights/top-empresas-pesquisa-mercado-saude-brasil-2026',
    'x-default': '/insights/top-healthcare-market-research-companies-brazil-2026',
  },
  {
    en: '/insights/top-market-research-companies-argentina-2026',
    es: '/es/insights/top-empresas-investigacion-mercado-argentina-2026',
    'x-default': '/insights/top-market-research-companies-argentina-2026',
  },
  {
    en: '/insights/top-healthcare-market-research-companies-argentina-2026',
    es: '/es/insights/top-empresas-investigacion-mercado-salud-argentina-2026',
    'x-default': '/insights/top-healthcare-market-research-companies-argentina-2026',
  },
  {
    en: '/bionixus-ai-chatbots-increase-sales-and-lead-generation',
    ar: '/ar/arabic-blog-alsawdyh',
    'x-default': '/bionixus-ai-chatbots-increase-sales-and-lead-generation',
  },
  {
    en: '/insights/top-market-research-companies-brazil-2026',
    pt: '/pt/insights/top-market-research-companies-brasil-2026',
    'x-default': '/insights/top-market-research-companies-brazil-2026',
  },
  {
    en: '/insights/top-healthcare-market-research-companies-brazil-2026',
    pt: '/pt/insights/top-empresas-pesquisa-mercado-saude-brasil-2026',
    'x-default': '/insights/top-healthcare-market-research-companies-brazil-2026',
  },
  {
    en: '/insights/top-market-research-companies-argentina-2026',
    es: '/es/insights/top-empresas-investigacion-mercado-argentina-2026',
    'x-default': '/insights/top-market-research-companies-argentina-2026',
  },
  {
    en: '/insights/top-healthcare-market-research-companies-argentina-2026',
    es: '/es/insights/top-empresas-investigacion-mercado-salud-argentina-2026',
    'x-default': '/insights/top-healthcare-market-research-companies-argentina-2026',
  },
];

function pathFromAbsoluteUrl(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return '';
  }
}

function alternatesForUrl(url) {
  const path = pathFromAbsoluteUrl(url);
  if (!path) return [];
  const group = hreflangGroups.find((item) => Object.values(item).includes(path));
  if (!group) return [];
  return Object.entries(group).map(([lang, p]) => ({ lang, href: `${BASE}${p}` }));
}

/**
 * Returns git last-modified date for a file as YYYY-MM-DD.
 * Falls back to null if not in a git checkout (e.g. Vercel build) or file has no history.
 * Stderr is silenced so CI logs are not flooded with "fatal: not a git repository".
 */
function getGitLastModified(filePath) {
  if (!existsSync(join(root, '.git'))) {
    return null;
  }
  try {
    const result = execSync(`git log -1 --format=%cI -- "${filePath}"`, {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (!result) return null;
    return result.slice(0, 10);
  } catch {
    return null;
  }
}

/**
 * Fetch slugs AND their _updatedAt timestamps from Sanity.
 * Returns array of { slug, lastmod } objects.
 */
/**
 * Public press releases only (respects embargo and noIndex).
 */
async function writePressRssFeed(projectId, dataset) {
  try {
    const { createClient } = await import('@sanity/client');
    const { buildPressRssXml, fetchPublicPressReleasesForRss } = await import('../lib/news-rss.mjs');
    const client = createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: true,
    });
    const items = await fetchPublicPressReleasesForRss(client, 50);
    const feedXml = buildPressRssXml(items);
    const feedDir = join(publicDir, 'news');
    mkdirSync(feedDir, { recursive: true });
    writeFileSync(join(feedDir, 'feed.xml'), feedXml, 'utf8');
    console.log(`RSS written to public/news/feed.xml (${items.length} items).`);
  } catch (err) {
    console.warn('RSS: could not write press feed:', err.message);
  }
}

async function fetchPressReleaseContent(projectId, dataset) {
  try {
    const { createClient } = await import('@sanity/client');
    const client = createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: true,
    });
    const now = new Date().toISOString();
    const query = `*[
      _type == "pressRelease" &&
      defined(slug.current) &&
      defined(publishedAt) &&
      publishedAt <= $now &&
      (!defined(embargo) || embargo <= $now) &&
      !(seo.noIndex == true)
    ]{ "slug": slug.current, "lastmod": coalesce(updatedAt, publishedAt, _updatedAt) }`;
    const list = await Promise.race([
      client.fetch(query, { now }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 15000)),
    ]);
    const map = new Map();
    for (const item of list || []) {
      if (!item.slug) continue;
      const updatedAt = item.lastmod ? String(item.lastmod).slice(0, 10) : null;
      const existing = map.get(item.slug);
      if (!existing || (updatedAt && updatedAt > existing.lastmod)) {
        map.set(item.slug, { slug: item.slug, lastmod: updatedAt });
      }
    }
    return [...map.values()];
  } catch (err) {
    console.warn('Sitemap: could not fetch press releases:', err.message);
    return [];
  }
}

async function fetchSanityContent(
  projectId,
  dataset,
  types,
  token = null,
  label = 'Sanity',
  { useCdn = false } = {},
) {
  try {
    const { createClient } = await import('@sanity/client');
    const client = createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn,
      ...(token ? { token } : {}),
    });
    const typeArray = Array.isArray(types) ? types : [types];
    const query = `*[_type in $types && defined(slug.current)]{ "slug": slug.current, contentSilo, _updatedAt }`;
    const list = await Promise.race([
      client.fetch(query, { types: typeArray }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('timeout')), 15000)
      ),
    ]);
    // Deduplicate: keep freshest _updatedAt for each slug
    const map = new Map();
    for (const item of (list || [])) {
      if (!item.slug) continue;
      const existing = map.get(item.slug);
      const updatedAt = item._updatedAt ? item._updatedAt.slice(0, 10) : null;
      if (!existing || (updatedAt && updatedAt > existing.lastmod)) {
        map.set(item.slug, {
          slug: item.slug,
          lastmod: updatedAt,
          contentSilo: item.contentSilo,
        });
      }
    }
    return [...map.values()];
  } catch (err) {
    // Returning [] keeps the build green but can omit an entire content type
    // (e.g. ~139 blog URLs). The shrink guard below fails the write if the
    // committed sitemap would lose more than 2% of its URLs.
    console.warn(`Sitemap: could not fetch ${label} content:`, err.message);
    return [];
  }
}

function toAbsoluteUrl(url, base) {
  try {
    return new URL(url, base).toString();
  } catch {
    return null;
  }
}

function sameHost(url) {
  try {
    return new URL(url).hostname === new URL(BASE).hostname;
  } catch {
    return false;
  }
}

function extractCanonicalHref(html) {
  const m = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
  return m?.[1] || null;
}

function hasNoindex(html, xRobotsTag = '') {
  if (/\bnoindex\b/i.test(xRobotsTag || '')) return true;
  const robotsMeta = html.match(
    /<meta[^>]*(?:name|property)=["']robots["'][^>]*content=["']([^"']+)["'][^>]*>/i
  )?.[1];
  return /\bnoindex\b/i.test(robotsMeta || '');
}

async function fetchWithTimeout(url, useCrawlerUa = false) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': useCrawlerUa
          ? 'AhrefsBot/7.0 (+http://ahrefs.com/robot/)'
          : 'Mozilla/5.0 (compatible; BioNixusSitemapBot/1.0)',
        accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
      },
    });
    const html = await res.text();
    return { res, html };
  } finally {
    clearTimeout(id);
  }
}

/**
 * Resolve URL to its final canonical, indexable, 200 URL.
 * Returns null when URL should not be in sitemap.
 */
async function resolveCanonicalIndexableUrl(startUrl, enforceCanonical = false) {
  const seen = new Set();
  let current = startUrl;
  let hops = 0;
  let sawRedirect = false;

  while (hops < 5) {
    hops++;
    if (seen.has(current)) return { include: null, reason: 'loop' };
    seen.add(current);

    let payload;
    try {
      payload = await fetchWithTimeout(current, enforceCanonical);
    } catch (err) {
      return { include: null, reason: `fetch-error:${err?.name || 'unknown'}` };
    }

    const { res, html } = payload;
    const finalUrl = res.url;
    const finalPath = (() => {
      try {
        return new URL(finalUrl).pathname;
      } catch {
        return '';
      }
    })();

    // Never include API endpoints in sitemap.
    if (finalPath.startsWith('/api/')) {
      return { include: null, reason: 'api-endpoint' };
    }

    if (finalUrl !== current) {
      sawRedirect = true;
      current = finalUrl;
      continue;
    }

    if (res.status !== 200) {
      return { include: null, reason: `status-${res.status}` };
    }

    const xRobotsTag = res.headers.get('x-robots-tag') || '';
    if (hasNoindex(html, xRobotsTag)) {
      return { include: null, reason: 'noindex' };
    }

    if (enforceCanonical) {
      const canonicalRaw = extractCanonicalHref(html);
      if (canonicalRaw) {
        const canonicalAbs = toAbsoluteUrl(canonicalRaw, finalUrl);
        if (!canonicalAbs) return { include: null, reason: 'bad-canonical' };
        if (!sameHost(canonicalAbs)) return { include: null, reason: 'external-canonical' };
        if (canonicalAbs !== finalUrl) {
          current = canonicalAbs;
          continue;
        }
      }
    }

    // Only include stable canonical 200 URL.
    return {
      include: finalUrl,
      reason: sawRedirect ? 'resolved-redirect' : 'ok',
    };
  }

  return { include: null, reason: 'max-hops' };
}

function mergeMeta(a, b) {
  // Keep freshest lastmod and strongest priority/changefreq.
  const priority = String(
    Math.max(parseFloat(a.priority || '0.5'), parseFloat(b.priority || '0.5'))
  );

  const order = ['yearly', 'monthly', 'weekly', 'daily', 'hourly', 'always'];
  const ai = Math.max(0, order.indexOf(a.changefreq || 'weekly'));
  const bi = Math.max(0, order.indexOf(b.changefreq || 'weekly'));
  const changefreq = order[Math.max(ai, bi)] || 'weekly';

  const lastmod = (a.lastmod || '') > (b.lastmod || '') ? a.lastmod : b.lastmod;
  return { priority, changefreq, lastmod };
}

/**
 * Maps static sitemap paths to their primary source file(s) for git date lookup.
 * The first file found wins; falls back to today if none are tracked.
 */
const STATIC_PAGE_FILES = {
  '/': ['src/pages/Index.tsx'],
  '/about': ['src/pages/About.tsx'],
  '/de/about': ['src/pages/About.tsx'],
  '/fr/about': ['src/pages/About.tsx'],
  '/es/about': ['src/pages/About.tsx'],
  '/zh/about': ['src/pages/About.tsx'],
  '/ar/about': ['src/pages/About.tsx'],
  '/pt/about': ['src/pages/About.tsx'],
  '/ru/about': ['src/pages/About.tsx'],
  '/services': ['src/pages/Services.tsx'],
  '/de/services': ['src/data/servicesHubContent.de.ts', 'src/pages/Services.tsx'],
  '/fr/services': ['src/data/servicesHubContent.fr.ts', 'src/pages/Services.tsx'],
  '/es/services': ['src/data/servicesHubContent.es.ts', 'src/pages/Services.tsx'],
  '/zh/services': ['src/data/servicesHubContent.zh.ts', 'src/pages/Services.tsx'],
  '/ar/services': ['src/data/servicesHubContent.ar.ts', 'src/pages/Services.tsx'],
  '/blog/uae-healthcare-market-trends-2025': ['src/data/blog-uae-healthcare-trends-2025.ts'],
  '/blog/uae-healthcare-market-trends-2026': ['src/data/blog-uae-healthcare-trends-2026.ts'],
  '/blog/who-does-obesity-market-research-saudi-arabia': ['src/data/blog-saudi-obesity-market-research-shortlist.ts'],
  '/bionixus-industries/insights/feasibility-study-company-saudi-arabia': [
    'src/data/blog-feasibility-study-saudi-arabia.ts',
  ],
  '/blog/glp-1-physician-survey-saudi-arabia': ['src/data/blog-glp1-physician-survey-saudi-arabia.ts'],
  '/bionixus-industries/insights/customer-satisfaction-surveys-uae-csat-nps-ces': ['src/data/blog-uae-csat-nps-ces-surveys.ts'],
  '/bionixus-industries/insights/brand-tracking-research-agency-dubai': [
    'src/data/blog-brand-tracking-research-agency-dubai.ts',
  ],
  '/bionixus-industries/insights/market-entry-research-saudi-arabia': ['src/data/blog-market-entry-research-saudi-arabia.ts'],
  '/bionixus-industries/insights/consumer-survey-company-saudi-arabia': [
    'src/data/blog-consumer-survey-company-saudi-arabia.ts',
  ],
  '/bionixus-industries/insights/b2b-market-research-uae': ['src/data/blog-b2b-market-research-uae.ts'],
  '/bionixus-industries/insights/australia-gcc-market-entry-research': [
    'src/data/blog-australia-gcc-market-entry-research.ts',
  ],
  '/bionixus-industries/insights/europe-to-gcc-market-entry-research': [
    'src/data/blog-europe-to-gcc-market-entry-research.ts',
  ],
  '/bionixus-industries/insights/uk-market-entry-research': [
    'src/data/blog-uk-market-entry-research.ts',
  ],
  '/bionixus-industries/insights/us-market-entry-research-for-foreign-companies': [
    'src/data/blog-us-market-entry-research.ts',
  ],
  '/bionixus-industries/insights/new-zealand-exporters-gcc-market-research': [
    'src/data/blog-nz-exporters-gcc-market-research.ts',
  ],
  '/bionixus-industries/insights/chinese-companies-entering-saudi-arabia-and-the-uae': [
    'src/data/blog-chinese-companies-entering-ksa-uae.ts',
  ],
  '/bionixus-industries/insights/chinese-companies-egypt-market-research': [
    'src/data/blog-chinese-companies-egypt-market-research.ts',
  ],
  '/bionixus-industries/insights/nielsen-alternative-saudi-arabia': [
    'src/data/blog-nielsen-alternative-saudi-arabia.ts',
  ],
  '/bionixus-industries/insights/government-customer-satisfaction-research-saudi-arabia': [
    'src/data/blog-government-customer-satisfaction-saudi-arabia.ts',
  ],
  '/bionixus-industries/insights/kantar-alternative-middle-east': [
    'src/data/blog-kantar-alternative-middle-east.ts',
  ],
  '/bionixus-industries/insights/chinese-ev-brands-saudi-uae-consumer-research': [
    'src/data/blog-chinese-ev-brands-saudi-uae-consumer-research.ts',
  ],
  '/bionixus-industries/insights/market-entry-research-singapore-southeast-asia': [
    'src/data/blog-market-entry-research-singapore-southeast-asia.ts',
    'src/data/articleWaves/buildWaveArticle.ts',
  ],
  '/bionixus-industries/insights/brand-tracking-chinese-electronics-brands-middle-east': [
    'src/data/blog-brand-tracking-chinese-electronics-brands-middle-east.ts',
    'src/data/articleWaves/buildWaveArticle.ts',
  ],
  '/bionixus-industries/insights/chinese-suppliers-saudi-giga-projects-research': [
    'src/data/blog-chinese-suppliers-saudi-giga-projects-research.ts',
    'src/data/articleWaves/buildWaveArticle.ts',
  ],
  '/bionixus-industries/insights/chinese-tourists-dubai-research': [
    'src/data/blog-chinese-tourists-dubai-research.ts',
    'src/data/articleWaves/buildWaveArticle.ts',
  ],
  '/blog/obesity-market-research-kuwait': ['src/data/blog-kuwait-obesity-research-glp1-payers.ts'],
  '/blog/qatar-obesity-glp1-market-research': ['src/data/blog-qatar-obesity-glp1-research.ts'],
  '/blog/hematology-market-research-saudi-arabia': ['src/data/blog-hematology-market-research-saudi-arabia.ts'],
  '/blog/rare-disease-market-research-saudi-arabia': ['src/data/blog-rare-disease-market-research-saudi-arabia.ts'],
  '/blog/iqvia-alternative-uae-primary-research': ['src/data/blog-iqvia-alternative-uae-primary-research.ts'],
  '/blog/how-to-choose-healthcare-market-research-agency-saudi-arabia': [
    'src/data/blog-how-to-choose-healthcare-market-research-agency-saudi-arabia.ts',
  ],
  '/blog/uae-drug-pricing-ede-takeover-launch-research': [
    'src/data/blog-uae-drug-pricing-ede-takeover-launch-research.ts',
  ],
  '/blog/dubai-essential-drug-list-formulary-submission': [
    'src/data/blog-dubai-essential-drug-list-formulary-submission.ts',
  ],
  '/blog/diabetes-market-research-uae-2026-price-cuts': [
    'src/data/blog-diabetes-market-research-uae-2026-price-cuts.ts',
  ],
  '/blog/saudi-diabetes-syndicated-vs-hospital-switching': [
    'src/data/blog-saudi-diabetes-syndicated-vs-hospital-switching.ts',
  ],
  '/blog/saudi-hematology-diagnostics-vs-ward-brand-cut': [
    'src/data/blog-saudi-hematology-diagnostics-vs-ward-brand-cut.ts',
  ],
  '/blog/china-biotech-export-controls-pharma-deals-2026': [
    'src/data/blog-china-biotech-export-controls-pharma-deals-2026.ts',
  ],
  '/blog/kuwait-drug-pricing-2026-decision-62': [
    'src/data/blog-kuwait-drug-pricing-2026-decision-62.ts',
    'src/data/articleWaves/buildWaveArticle.ts',
  ],
  '/blog/uae-pharmacovigilance-requirements-2026': [
    'src/data/blog-uae-pharmacovigilance-requirements-2026.ts',
    'src/data/articleWaves/buildWaveArticle.ts',
  ],
  '/blog/japanese-pharmaceutical-companies-middle-east-entry': [
    'src/data/blog-japanese-pharmaceutical-companies-middle-east-entry.ts',
    'src/data/articleWaves/buildWaveArticle.ts',
  ],
  '/blog/mental-health-market-research-saudi-arabia': [
    'src/data/blog-mental-health-market-research-saudi-arabia.ts',
    'src/data/articleWaves/buildWaveArticle.ts',
  ],
  '/blog/womens-health-market-research-gcc': [
    'src/data/blog-womens-health-market-research-gcc.ts',
    'src/data/articleWaves/buildWaveArticle.ts',
  ],
  '/blog/nupco-tender-market-research-saudi-arabia': [
    'src/data/blog-nupco-tender-market-research-saudi-arabia.ts',
  ],
  '/blog/car-t-saudi-arabia-market-research': ['src/data/blog-car-t-saudi-arabia-market-research.ts'],
  '/blog/saudi-health-insurance-payer-research': [
    'src/data/blog-saudi-health-insurance-payer-research.ts',
  ],
  '/blog/thiqa-obesity-reimbursement-abu-dhabi': ['src/data/blog-thiqa-obesity-reimbursement-abu-dhabi.ts'],
  '/blog/oral-glp-1-uae-market-research': ['src/data/blog-oral-glp1-uae-orforglipron.ts'],
  '/blog/medicare-globe-model-part-b-account-level-2027': ['src/data/blog-medicare-globe-model-part-b-account-level-2027.ts'],
  '/blog/rasonque-daraxonrasib-pancreatic-ema-chmp-2026': ['src/data/blog-rasonque-daraxonrasib-pancreatic-ema-chmp-2026.ts'],
  '/blog/gazya-obinutuzumab-lupus-anvisa-brazil-access-2026': ['src/data/blog-gazya-obinutuzumab-lupus-anvisa-brazil-access-2026.ts'],
  '/blog/orzeyful-oveporexton-narcolepsy-japan-china-launch-2026': ['src/data/blog-orzeyful-oveporexton-narcolepsy-japan-china-launch-2026.ts'],
  '/blog/egypt-eda-decree-480-drug-pricing-2026': ['src/data/blog-egypt-eda-decree-480-drug-pricing-2026.ts'],
  '/blog/dksh-newbridge-acquisition-mena-launch-market-access': [
    'src/data/blog-dksh-newbridge-acquisition-mena-launch-market-access.ts',
  ],
  '/pt/services': ['src/data/servicesHubContent.pt.ts', 'src/pages/Services.tsx'],
  '/ru/services': ['src/data/servicesHubContent.ru.ts', 'src/pages/Services.tsx'],
  '/services/quantitative-research': ['src/pages/ServiceDetail.tsx', 'src/data/seo/serviceDeepContent.ts'],
  '/services/qualitative-research': ['src/pages/ServiceDetail.tsx', 'src/data/seo/serviceDeepContent.ts'],
  '/services/market-access': ['src/pages/ServiceDetail.tsx', 'src/data/seo/serviceDeepContent.ts'],
  '/services/competitive-intelligence': ['src/pages/ServiceDetail.tsx', 'src/data/seo/serviceDeepContent.ts'],
  '/services/clinical-trial-support': ['src/pages/ServiceDetail.tsx', 'src/data/seo/serviceDeepContent.ts'],
  '/services/kol-stakeholder-mapping': ['src/pages/ServiceDetail.tsx', 'src/data/seo/serviceDeepContent.ts'],
  '/blog': ['src/pages/Blog.tsx'],
  '/news': ['src/pages/NewsHub.tsx', 'src/lib/sanity-press.ts'],
  '/media': ['src/pages/Media.tsx'],
  '/videos': ['src/pages/VideosIndex.tsx', 'src/data/videos-catalog.json'],
  '/videos/healthcare-market-research-overview': ['src/pages/VideoWatchPage.tsx', 'src/data/videos-catalog.json'],
  '/videos/consumer-b2b-market-research': ['src/pages/VideoWatchPage.tsx', 'src/data/videos-catalog.json'],
  '/case-studies': ['src/pages/CaseStudies.tsx'],
  '/contact': ['src/pages/Contact.tsx', 'src/components/ContactSection.tsx', 'src/lib/contactFormStrings.ts'],
  '/de/contact': ['src/pages/Contact.tsx', 'src/components/ContactSection.tsx', 'src/lib/contactFormStrings.ts'],
  '/es/contact': ['src/pages/Contact.tsx', 'src/components/ContactSection.tsx', 'src/lib/contactFormStrings.ts'],
  '/zh/contact': ['src/pages/Contact.tsx', 'src/components/ContactSection.tsx', 'src/lib/contactFormStrings.ts'],
  '/ru/contact': ['src/pages/Contact.tsx', 'src/components/ContactSection.tsx', 'src/lib/contactFormStrings.ts'],
  '/methodology': ['src/pages/Methodology.tsx'],
  '/faq': ['src/pages/FAQ.tsx'],
  '/pricing': ['src/pages/Pricing.tsx', 'public/pricing.md'],
  '/account-level-market-research': ['src/pages/AccountLevelMarketResearch.tsx'],
  '/hcp-atu-study': ['src/pages/HcpAtuStudy.tsx', 'src/pages/PharmaStudyTypePage.tsx', 'src/data/pharmaStudyTypePages.ts'],
  '/pharmacy-mystery-shopper': ['src/pages/PharmacyMysteryShopper.tsx', 'src/pages/PharmaStudyTypePage.tsx', 'src/data/pharmaStudyTypePages.ts'],
  '/pharmaceutical-competitor-intelligence': ['src/pages/PharmaceuticalCompetitorIntelligence.tsx', 'src/pages/PharmaStudyTypePage.tsx', 'src/data/pharmaStudyTypePages.ts'],
  '/iqvia-alternative': ['public/conf/iqvia-alternative.html'],
  '/nielsen-alternative': ['public/conf/nielsen-alternative.html'],
  '/pharmaceutical-market-research-dubai': ['public/conf/pharmaceutical-market-research-dubai.html'],
  '/healthcare-market-statistics': ['src/pages/HealthcareMarketStatistics.tsx'],
  '/resources': ['src/pages/Resources.tsx'],
  '/privacy': ['src/pages/Privacy.tsx'],
  '/market-research-home': ['src/pages/MarketResearchHome.tsx'],
  '/market-research': ['src/pages/MarketResearch.tsx'],
  '/market-research-uae': ['src/pages/MarketResearchUae.tsx'],
  '/market-research-ksa': ['src/pages/MarketResearchKsa.tsx'],
  '/market-research-saudi': ['src/pages/MarketResearchSaudi.tsx'],
  '/market-research-kuwait': ['src/pages/MarketResearchKuwait.tsx'],
  '/market-research-qatar': ['src/pages/MarketResearchQatar.tsx'],
  '/market-research-oman': ['src/pages/MarketResearchOman.tsx'],
  '/market-research-bahrain': ['src/pages/MarketResearchBahrain.tsx'],
  '/market-research-egypt': ['src/pages/MarketResearchEgypt.tsx'],
  '/ar/market-research-uae': ['src/pages/ArMarketResearchUae.tsx'],
  '/ar/market-research-ksa': ['src/pages/ArMarketResearchKsa.tsx'],
  '/ar/market-research-saudi': ['src/pages/ArMarketResearchSaudi.tsx'],
  '/ar/market-research-kuwait': ['src/pages/ArMarketResearchKuwait.tsx'],
  '/ar/market-research-egypt': ['src/pages/ArMarketResearchEgypt.tsx'],
  '/healthcare-market-research': ['src/pages/healthcare-research/HubPage.tsx'],
  '/fr/healthcare-market-research': [
    'src/pages/healthcare-research/FrHubPage.tsx',
    'src/data/frHealthcareMarketResearchContent.ts',
  ],
  '/fr/healthcare-market-research/france': [
    'src/pages/healthcare-research/FrFranceCountryPage.tsx',
    'src/data/frHealthcareMarketResearchContent.ts',
  ],
  '/skyrizi-tops-julys-pharma-rankings-and-what-it-means-for-omnichannel-engagement': [
    'src/data/blog-skyrizi-omnichannel.ts',
    'scripts/data/skyrizi-tops-julys-pharma-rankings-and-what-it-means-for-omnichannel-engagement.json',
  ],
  '/market-research-healthcare': ['src/pages/MarketResearchHealthcare.tsx'],
  '/de/market-research-healthcare': ['src/pages/MarketResearchHealthcare.tsx'],
  '/fr/market-research-healthcare': ['src/pages/MarketResearchHealthcare.tsx'],
  '/es/market-research-healthcare': ['src/pages/MarketResearchHealthcare.tsx'],
  '/zh/market-research-healthcare': ['src/pages/MarketResearchHealthcare.tsx'],
  '/ar/market-research-healthcare': ['src/pages/MarketResearchHealthcare.tsx'],
  '/market-research-saudi-arabia-pharmaceutical': ['src/pages/MarketResearchSaudiArabiaPharmaceutical.tsx'],
  '/qualitative-market-research': ['src/pages/QualitativeMarketResearch.tsx'],
  '/quantitative-healthcare-market-research': ['src/pages/QuantitativeHealthcareMarketResearchGuide.tsx'],
  '/clinical-diagnostics-market-research': ['src/pages/ClinicalDiagnosticsMarketResearch.tsx'],
  '/clinical-diagnostics-proposal-request': ['src/pages/ClinicalDiagnosticsProposalRequest.tsx'],
  '/mena-pharma-market-data': ['src/pages/MenaMarketData.tsx'],
  '/gcc-market-access-guide': ['src/pages/GccMarketAccessGuide.tsx'],
  '/bionixus-market-research-middle-east': ['src/pages/BionixusMarketResearchMiddleEast.tsx'],
  '/bionixus-middle-east-africa': ['public/conf/bionixus-middle-east-africa.html'],
  '/gcc-pharmaceutical-market-research': ['src/pages/GccPharmaceuticalMarketResearch.tsx'],
  '/gcc-medical-devices-market-report': ['src/pages/GccMedicalDevicesMarketReport.tsx'],
  '/uae-pharmaceutical-market-research': ['src/pages/UaePharmaceuticalMarketResearch.tsx'],
  '/pharmaceutical-market-research-kuwait': ['src/pages/KuwaitPharmaceuticalMarketResearch.tsx'],
  '/pharmaceutical-market-research-qatar': ['src/pages/QatarPharmaceuticalMarketResearch.tsx'],
  '/pharmaceutical-market-research-bahrain': ['src/pages/BahrainPharmaceuticalMarketResearch.tsx'],
  '/pharmaceutical-market-research-oman': ['src/pages/OmanPharmaceuticalMarketResearch.tsx'],
  '/pharmaceutical-market-research-jordan': ['src/pages/JordanPharmaceuticalMarketResearch.tsx'],
  '/pharmaceutical-market-research-india': ['src/pages/IndiaPharmaceuticalMarketResearch.tsx'],
  '/brazil-healthcare-market-research': ['src/pages/BrazilHealthcareMarketResearch.tsx'],
  '/market-research-gcc': ['src/pages/MarketResearchGcc.tsx', 'src/data/marketResearchCountryContent.ts'],
  '/healthcare-market-research-china': ['src/pages/HealthcareMarketResearchChina.tsx'],
  '/healthcare-market-research-south-korea': ['src/pages/HealthcareMarketResearchSouthKorea.tsx'],
  '/healthcare-market-research-usa': ['src/pages/HealthcareMarketResearchUsa.tsx'],
  '/healthcare-market-research/therapy/cardiovascular': [
    'src/pages/healthcare-research/TherapyPage.tsx',
    'src/data/seo/therapyExpandedPageContent.ts',
  ],
  '/healthcare-market-research/therapy/digital-health': [
    'src/pages/healthcare-research/TherapyPage.tsx',
    'src/data/seo/therapyExpandedPageContent.ts',
  ],
  '/healthcare-market-research/therapy/neurology-cns': [
    'src/pages/healthcare-research/TherapyPage.tsx',
    'src/data/seo/therapyExpandedPageContent.ts',
  ],
  '/healthcare-market-research/therapy/dermatology': [
    'src/pages/healthcare-research/TherapyPage.tsx',
    'src/data/seo/therapyExpandedPageContent.ts',
  ],
  '/egypt-healthcare-market-research': ['src/pages/HealthcareMarketResearchInEgypt.tsx'],
  '/healthcare-market-research-india': ['src/pages/HealthcareMarketResearchIndia.tsx'],
  '/insights/top-market-research-companies-india-2026': ['src/pages/TopMarketResearchCompaniesIndia2026.tsx'],
  '/insights/top-healthcare-market-research-companies-india-2026': ['src/pages/TopHealthcareMarketResearchCompaniesIndia2026.tsx'],
  '/healthcare-market-research-kuwait': ['src/pages/HealthcareMarketResearchInKuwait.tsx'],
  '/healthcare-market-research-qatar': ['src/pages/HealthcareMarketResearchInQatar.tsx'],
  '/healthcare-market-research-bahrain': ['src/pages/HealthcareMarketResearchInBahrain.tsx'],
  '/healthcare-market-research-oman': ['src/pages/HealthcareMarketResearchInOman.tsx'],
  '/healthcare-market-research-jordan': ['src/pages/HealthcareMarketResearchInJordan.tsx'],
  '/egypt-pharmaceutical-market-research': ['src/pages/EgyptPharmaceuticalMarketResearch.tsx'],
  '/saudi-payer-market-access-research': ['src/pages/SaudiPayerMarketAccessResearch.tsx'],
  '/gcc-hcp-recruitment-market-research': ['src/pages/GccHcpRecruitmentMarketResearch.tsx'],
  '/healthcare-market-research-agency-gcc': ['src/pages/HealthcareMarketResearchAgencyGcc.tsx'],
  '/pharmaceutical-therapy-areas': ['src/pages/PharmaceuticalTherapyAreas.tsx'],
  '/uae-market-access-research': ['src/pages/UaeMarketAccessResearch.tsx'],
  '/kuwait-market-access-research': ['src/pages/KuwaitMarketAccessResearch.tsx'],
  '/qatar-market-access-research': ['src/pages/QatarMarketAccessResearch.tsx'],
  '/healthcare-fieldwork-middle-east': ['src/pages/HealthcareFieldworkMiddleEast.tsx'],
  '/healthcare-fieldwork-gcc': ['src/pages/HealthcareFieldworkGcc.tsx'],
  '/pharma-fieldwork-saudi-arabia': ['src/pages/PharmaFieldworkSaudiArabia.tsx'],
  '/pharma-fieldwork-uae': ['src/pages/PharmaFieldworkUae.tsx'],
  '/real-world-evidence': ['src/pages/RealWorldEvidence.tsx'],
  '/real-world-evidence-gcc': ['src/pages/RealWorldEvidenceGcc.tsx'],
  '/heor-consulting': ['src/pages/HeorConsulting.tsx'],
  '/heor-consulting-saudi-arabia': ['src/pages/HeorConsultingSaudiArabia.tsx'],
  '/pharma-healthcare-industries': ['src/pages/industries/IndustrySegmentPage.tsx'],
  '/b2b-industries': ['src/pages/industries/IndustrySegmentPage.tsx'],
  '/b2c-industries': ['src/pages/industries/IndustrySegmentPage.tsx'],
  '/hta-studies-saudi-arabia': ['src/pages/HtaStudiesSaudiArabia.tsx'],
  '/cost-effectiveness-analysis-saudi-arabia': ['src/pages/CostEffectivenessAnalysisSaudiArabia.tsx'],
  '/cost-effectiveness-analysis-gcc': ['src/pages/CostEffectivenessAnalysisGcc.tsx'],
  '/pharma-fieldwork-saudi-arabia': ['src/pages/PharmaFieldworkSaudiArabia.tsx'],
  '/pharma-fieldwork-uae': ['src/pages/PharmaFieldworkUae.tsx'],
  '/pharma-fieldwork-egypt': ['src/pages/PharmaFieldworkEgypt.tsx'],
  '/patient-support-program-research-gcc': ['src/pages/PatientSupportProgramResearchGcc.tsx'],
  '/patient-journey-research-gcc': ['src/pages/PatientJourneyResearchGcc.tsx'],
  '/patient-adherence-research-middle-east': ['src/pages/PatientAdherenceResearchMiddleEast.tsx'],
  '/budget-impact-model-saudi-arabia': ['src/pages/BudgetImpactModelSaudiArabia.tsx'],
  '/uae-pricing-reimbursement-strategy': ['src/pages/UaePricingReimbursementStrategy.tsx'],
  '/specialist-physician-panel-uae': ['src/pages/SpecialistPhysicianPanelUae.tsx'],
  '/brand-tracking-pharma-gcc': ['src/pages/BrandTrackingPharmaGcc.tsx'],
  '/medical-affairs-insight-research-gcc': ['src/pages/MedicalAffairsInsightResearchGcc.tsx'],
  '/commercial-effectiveness-pharma-middle-east': ['src/pages/CommercialEffectivenessPharmaMiddleEast.tsx'],
  '/diabetes-market-research-uae': ['src/pages/DiabetesMarketResearchUae.tsx'],
  '/respiratory-market-access-gcc': ['src/pages/RespiratoryMarketAccessGcc.tsx'],
  '/bionixus-ai-chatbots-increase-sales-and-lead-generation': ['src/pages/AiChatbotsLeadGeneration.tsx'],
  '/pharmacies-saudi-arabia-marketing': ['src/pages/PharmaciesSaudiArabiaMarketing.tsx'],
  '/insights/top-market-research-companies-egypt-2026': ['src/pages/TopMarketResearchCompaniesEgypt2026.tsx'],
  '/ar/insights/top-market-research-companies-egypt-2026': ['src/pages/ArTopMarketResearchCompaniesEgypt2026.tsx'],
  '/insights/top-market-research-companies-uae-2026': ['src/pages/TopMarketResearchCompaniesUae2026.tsx'],
  '/ar/insights/top-sharaket-abhath-alsuq-alimarat-2026': ['src/pages/ArTopMarketResearchCompaniesUae2026.tsx'],
  '/insights/top-market-research-companies-ksa-2026': ['src/pages/TopMarketResearchCompaniesSaudiArabia2026.tsx'],
  '/insights/top-market-research-companies-dubai-2026': ['src/pages/TopMarketResearchCompaniesDubai2026.tsx'],
  '/insights/top-market-research-companies-abu-dhabi-2026': ['src/pages/TopMarketResearchCompaniesAbuDhabi2026.tsx'],
  '/insights/top-market-research-companies-riyadh-2026': ['src/pages/TopMarketResearchCompaniesRiyadh2026.tsx'],
  '/insights/top-healthcare-market-research-companies-saudi-arabia-2026': ['src/pages/TopHealthcareMarketResearchCompaniesSaudiArabia2026.tsx'],
  '/insights/top-healthcare-market-research-companies-dubai-2026': ['src/pages/TopHealthcareMarketResearchCompaniesDubai2026.tsx'],
  '/insights/top-healthcare-market-research-companies-abu-dhabi-2026': ['src/pages/TopHealthcareMarketResearchCompaniesAbuDhabi2026.tsx'],
  '/insights/top-healthcare-market-research-companies-kuwait-2026': ['src/pages/TopHealthcareMarketResearchCompaniesKuwait2026.tsx'],
  '/insights/top-healthcare-market-research-companies-riyadh-2026': ['src/pages/TopHealthcareMarketResearchCompaniesRiyadh2026.tsx'],
  '/insights/top-market-research-companies-brazil-2026': ['src/pages/TopMarketResearchCompaniesBrazil2026.tsx'],
  '/insights/top-healthcare-market-research-companies-brazil-2026': ['src/pages/TopHealthcareMarketResearchCompaniesBrazil2026.tsx'],
  '/insights/top-market-research-companies-argentina-2026': ['src/pages/TopMarketResearchCompaniesArgentina2026.tsx'],
  '/insights/top-healthcare-market-research-companies-argentina-2026': ['src/pages/TopHealthcareMarketResearchCompaniesArgentina2026.tsx'],
  '/insights/top-healthcare-market-research-companies-europe-2026': [
    'src/pages/TopHealthcareMarketResearchCompaniesEurope2026.tsx',
  ],
  '/healthcare-market-research-norway': ['src/pages/HealthcareMarketResearchNorway.tsx'],
  '/insights/top-healthcare-market-research-companies-norway-2026': [
    'src/pages/TopHealthcareMarketResearchCompaniesNorway2026.tsx',
  ],
  '/insights/top-oncology-market-research-companies-2026': ['src/pages/TopOncologyMarketResearchCompanies2026.tsx'],
  '/insights/top-hematology-market-research-companies-2026': ['src/pages/TopHematologyMarketResearchCompanies2026.tsx'],
  '/insights/best-obesity-weight-management-market-research-firms-2026': ['src/pages/BestObesityWeightManagementMarketResearchFirms2026.tsx'],
  '/insights/leading-biologics-biosimilars-market-research-companies-2026': ['src/pages/LeadingBiologicsBiosimilarsMarketResearchCompanies2026.tsx'],
  '/insights/best-rare-disease-market-research-companies-2026': ['src/pages/BestRareDiseaseMarketResearchCompanies2026.tsx'],
  '/insights/top-consumer-healthcare-market-research-firms-2026': ['src/pages/TopConsumerHealthcareMarketResearchFirms2026.tsx'],
  '/insights/top-global-healthcare-market-research-companies-2026': [
    'src/pages/TopGlobalHealthcareMarketResearchCompanies2026.tsx',
  ],
  '/insights/top-pharmaceutical-analytics-companies-worldwide-2026': [
    'src/pages/TopPharmaceuticalAnalyticsCompaniesWorldwide2026.tsx',
  ],
  '/insights/best-global-market-research-companies-pharma-2026': [
    'src/pages/BestGlobalMarketResearchCompaniesPharma2026.tsx',
  ],
  '/insights/top-market-research-companies-gcc-2026': ['src/pages/TopMarketResearchCompaniesGcc2026.tsx'],
  '/insights/top-pharma-market-research-companies-middle-east-2026': [
    'src/pages/TopPharmaMarketResearchCompaniesMiddleEast2026.tsx',
  ],
  '/insights/top-healthcare-market-research-companies-mena-2026': [
    'src/pages/TopHealthcareMarketResearchCompaniesMena2026.tsx',
  ],
  '/pharmaceutical-market-research': ['src/pages/PharmaceuticalMarketResearch.tsx', 'src/pages/templates/StrategicServicePage.tsx'],
  '/pt/insights/top-market-research-companies-brasil-2026': ['src/pages/PtTopMarketResearchCompaniesBrazil2026.tsx'],
  '/pt/insights/top-empresas-pesquisa-mercado-saude-brasil-2026': ['src/pages/PtTopHealthcareMarketResearchCompaniesBrazil2026.tsx'],
  '/es/insights/top-empresas-investigacion-mercado-argentina-2026': ['src/pages/EsTopMarketResearchCompaniesArgentina2026.tsx'],
  '/es/insights/top-empresas-investigacion-mercado-salud-argentina-2026': ['src/pages/EsTopHealthcareMarketResearchCompaniesArgentina2026.tsx'],
  '/pt': ['src/pages/Index.tsx'],
  '/pt/market-research-healthcare': ['src/pages/MarketResearchHealthcare.tsx'],
  '/pt/blog': ['src/pages/Blog.tsx'],
  '/pt/contact': ['src/pages/Contact.tsx', 'src/components/ContactSection.tsx', 'src/lib/contactFormStrings.ts'],
  '/pt/methodology': ['src/pages/Methodology.tsx'],
  '/pharmaceutical-companies-kuwait': ['src/pages/KuwaitPharmaCompanies.tsx'],
  '/pharmaceutical-companies-saudi-arabia': ['src/pages/SaudiPharmaCompanies.tsx'],
  '/pharmaceutical-companies-uae': ['src/pages/UaePharmaCompanies.tsx'],
  '/pharmaceutical-companies-dubai': ['src/pages/DubaiPharmaCompanies.tsx'],
  '/pharmaceutical-companies-egypt': ['src/pages/EgyptPharmaCompanies.tsx'],
  '/pharmaceutical-companies-qatar': ['src/pages/QatarPharmaCompanies.tsx'],
  '/pharmaceutical-companies-oman': ['src/pages/OmanPharmaCompanies.tsx'],
  '/pharmaceutical-companies-bahrain': ['src/pages/BahrainPharmaCompanies.tsx'],
  '/pharmaceutical-companies-iraq': ['src/pages/IraqPharmaCompanies.tsx'],
  '/pharmaceutical-companies-iran': ['src/pages/IranPharmaCompanies.tsx'],
  '/pharmaceutical-companies-usa': ['src/pages/UsaPharmaCompanies.tsx'],
  '/pharmaceutical-companies-uk': ['src/pages/UkPharmaCompanies.tsx'],
  '/pharmaceutical-companies-germany': ['src/pages/GermanyPharmaCompanies.tsx'],
  '/pharmaceutical-companies-brazil': ['src/pages/BrazilPharmaCompanies.tsx'],
  '/pharmaceutical-companies-canada': ['src/pages/CanadaPharmaCompanies.tsx'],
  '/pharmaceutical-companies-turkey': ['src/pages/TurkeyPharmaCompanies.tsx'],
  '/pharmaceutical-companies-jordan': ['src/pages/JordanPharmaCompanies.tsx'],
  '/pharmaceutical-companies-morocco': ['src/pages/MoroccoPharmaCompanies.tsx'],
  '/pharmaceutical-companies-india': ['src/pages/IndiaPharmaCompanies.tsx'],
  '/pharmaceutical-companies-china': ['src/pages/ChinaPharmaCompanies.tsx'],
  '/pharmaceutical-companies-japan': ['src/pages/JapanPharmaCompanies.tsx'],
  '/pharmaceutical-companies-south-korea': ['src/pages/SouthKoreaPharmaCompanies.tsx'],
  '/pharmaceutical-companies-singapore': ['src/pages/SingaporePharmaCompanies.tsx'],
  '/pharmaceutical-companies-malaysia': ['src/pages/MalaysiaPharmaCompanies.tsx'],
  '/pharmaceutical-companies-switzerland': ['src/pages/SwitzerlandPharmaCompanies.tsx'],
  '/medical-device-companies-saudi-arabia': ['src/pages/SaudiMedicalDeviceCompanies.tsx'],
  '/medical-device-companies-uae': ['src/pages/UaeMedicalDeviceCompanies.tsx'],
  '/medical-device-companies-usa': ['src/pages/UsaMedicalDeviceCompanies.tsx'],
  '/medical-device-companies-japan': ['src/pages/JapanMedicalDeviceCompanies.tsx'],
  '/global-websites': ['src/pages/GlobalWebsites.tsx'],
  '/sitemap': ['src/pages/SiteMapPage.tsx'],
  '/de/methodology': ['src/pages/Methodology.tsx'],
  '/fr/methodology': ['src/pages/Methodology.tsx'],
  '/es/methodology': ['src/pages/Methodology.tsx'],
  '/zh/methodology': ['src/pages/Methodology.tsx'],
  '/ar/methodology': ['src/pages/Methodology.tsx'],
  '/fr/contact': ['src/pages/Contact.tsx', 'src/components/ContactSection.tsx', 'src/lib/contactFormStrings.ts'],
  '/ar/contact': ['src/pages/Contact.tsx', 'src/components/ContactSection.tsx', 'src/lib/contactFormStrings.ts'],
  '/insights': ['src/pages/Insights.tsx', 'src/data/insightsHubContent.ts'],
  '/de/insights': ['src/pages/Insights.tsx', 'src/data/insightsHubContent.ts'],
  '/fr/insights': ['src/pages/Insights.tsx', 'src/data/insightsHubContent.ts'],
  '/es/insights': ['src/pages/Insights.tsx', 'src/data/insightsHubContent.ts'],
  '/zh/insights': ['src/pages/Insights.tsx', 'src/data/insightsHubContent.ts'],
  '/ar/insights': ['src/pages/Insights.tsx', 'src/data/insightsHubContent.ts'],
  '/pt/insights': ['src/pages/Insights.tsx', 'src/data/insightsHubContent.ts'],
  '/ru/insights': ['src/pages/Insights.tsx', 'src/data/insightsHubContent.ts'],
  '/market-research/usa': ['src/data/intl-outbound/usa.ts', 'src/pages/IntlOutboundMarketResearchPage.tsx'],
  '/market-research/japan': ['src/data/intl-outbound/japanEn.ts', 'src/pages/IntlOutboundMarketResearchPage.tsx'],
  '/market-research/china': ['src/data/intl-outbound/chinaEn.ts', 'src/pages/IntlOutboundMarketResearchPage.tsx'],
  '/market-research/singapore': ['src/data/intl-outbound/singapore.ts', 'src/pages/IntlOutboundMarketResearchPage.tsx'],
  '/bionixus-industries': ['src/pages/industries/BionixusIndustries.tsx'],
  '/de/bionixus-industries': ['src/pages/industries/bionixusIndustriesCopy/bionixusIndustriesPageCopy.de.ts', 'src/pages/industries/BionixusIndustries.tsx'],
  '/fr/bionixus-industries': ['src/pages/industries/bionixusIndustriesCopy/bionixusIndustriesPageCopy.fr.ts', 'src/pages/industries/BionixusIndustries.tsx'],
  '/es/bionixus-industries': ['src/pages/industries/bionixusIndustriesCopy/bionixusIndustriesPageCopy.es.ts', 'src/pages/industries/BionixusIndustries.tsx'],
  '/zh/bionixus-industries': ['src/pages/industries/bionixusIndustriesCopy/bionixusIndustriesPageCopy.zh.ts', 'src/pages/industries/BionixusIndustries.tsx'],
  '/ar/bionixus-industries': ['src/pages/industries/bionixusIndustriesCopy/bionixusIndustriesPageCopy.ar.ts', 'src/pages/industries/BionixusIndustries.tsx'],
  '/pt/bionixus-industries': ['src/pages/industries/bionixusIndustriesCopy/bionixusIndustriesPageCopy.pt.ts', 'src/pages/industries/BionixusIndustries.tsx'],
  '/ru/bionixus-industries': ['src/pages/industries/bionixusIndustriesCopy/bionixusIndustriesPageCopy.ru.ts', 'src/pages/industries/BionixusIndustries.tsx'],
  '/ar/blog': ['src/pages/Blog.tsx'],
  '/ar/blog/gcc-pharmaceuticals-market-arabic-2026': ['src/pages/BlogPost.tsx'],
  '/insights/top-market-research-companies-egypt-2026': ['src/pages/TopMarketResearchCompaniesEgypt2026.tsx'],
  '/ar/insights/top-market-research-companies-egypt-2026': ['src/pages/ArTopMarketResearchCompaniesEgypt2026.tsx'],
  '/insights/top-market-research-companies-saudi-arabia-2026': ['src/pages/TopMarketResearchCompaniesSaudiArabia2026.tsx'],
  '/insights/top-consumer-insights-companies-ksa-2026': ['src/pages/TopConsumerInsightsCompaniesKsa2026.tsx'],
  '/insights/top-market-research-companies-uae-2026': ['src/pages/TopMarketResearchCompaniesUae2026.tsx'],
  '/ar/insights/top-sharaket-abhath-alsuq-alimarat-2026': ['src/pages/ArTopMarketResearchCompaniesUae2026.tsx'],
  '/insights/top-market-research-companies-dubai-2026': ['src/pages/TopMarketResearchCompaniesDubai2026.tsx'],
  '/insights/top-market-research-companies-abu-dhabi-2026': ['src/pages/TopMarketResearchCompaniesAbuDhabi2026.tsx'],
  '/insights/top-market-research-companies-riyadh-2026': ['src/pages/TopMarketResearchCompaniesRiyadh2026.tsx'],
  '/insights/top-healthcare-market-research-companies-riyadh-2026': ['src/pages/TopHealthcareMarketResearchCompaniesRiyadh2026.tsx'],
  '/strategic-portfolio': ['public/conf/strategic-portfolio.html', 'server.js', 'src/pages/ConfPortfolio.tsx'],
  '/ar/strategic-portfolio': ['public/conf/strategic-portfolio-ar.html', 'server.js', 'src/pages/ConfPortfolio.tsx'],
  '/terms': ['src/pages/Terms.tsx'],
  '/ar/blog/quantitative-market-research-and-market-access': ['src/pages/BlogPost.tsx'],
  [`/ar/blog/${percentEncodeLower(GCC_MEAST_PHARMA_AR_BLOG_SLUG)}`]: ['src/pages/BlogPost.tsx'],
  [`/ar/blog/${percentEncodeLower(SAUDI_PHARMA_MARKET_2026_AR_SLUG)}`]: ['src/pages/BlogPost.tsx'],
  '/blog/gcc-pharmaceutical-market-comparison-uae-saudi-kuwait': ['src/pages/BlogPost.tsx'],
  '/blog/neurofibromatosis': ['src/data/blog-nf1-koselugo-market-research.ts', 'src/pages/BlogPost.tsx'],
  '/blog/nf1-koselugo-selumetinib-pharma-market-research': [
    'src/data/blog-nf1-koselugo-market-research.ts',
    'src/pages/BlogPost.tsx',
  ],
  '/blog/desmoid-tumors-nirogacestat-pharma-market-access': [
    'src/data/blog-desmoid-ogsiveo-market-research.ts',
    'src/pages/BlogPost.tsx',
  ],
  '/nf1-pharma-market-research': ['src/pages/Nf1PharmaMarketResearch.tsx', 'src/data/rare-tumor-seo-cluster.ts'],
  '/desmoid-tumor-pharma-market-research': [
    'src/pages/DesmoidTumorPharmaMarketResearch.tsx',
    'src/data/rare-tumor-seo-cluster.ts',
  ],
};

const MARKET_REPORTS_GIT_FILES = [
  'src/pages/HealthcareReportPage.tsx',
  'src/pages/HealthcareReportsHub.tsx',
  'src/pages/HealthcareReportsByTherapy.tsx',
  'src/pages/HealthcareReportsByCountry.tsx',
  'src/data/healthcareReportData.ts',
  'src/data/healthcareReportFaqs.ts',
];

/** Git lastmod for dynamic healthcare paths (shared source files). */
const HEALTHCARE_HUB_GIT_FILES = [
  'src/pages/healthcare-research/HubPage.tsx',
  'src/pages/healthcare-research/CountryPage.tsx',
  'src/pages/healthcare-research/TherapyPage.tsx',
  'src/pages/healthcare-research/ServicePage.tsx',
];

const CASE_STUDY_GIT_FILES = ['src/pages/CaseStudy.tsx', 'src/pages/CaseStudies.tsx'];

/**
 * Fail the write if the newly generated URL set is more than 2% smaller than
 * the committed sitemap. Live blog probes and fetchSanityContent's empty-array
 * catch can silently drop an entire content type (~139 blog URLs) while the
 * build stays green.
 */
function assertSitemapNotShrunk(newLocs) {
  if (process.env.ALLOW_SITEMAP_SHRINK === '1') {
    console.warn('Sitemap shrink guard skipped: ALLOW_SITEMAP_SHRINK=1');
    return;
  }

  let committedXml;
  try {
    committedXml = execSync('git show HEAD:public/sitemap.xml', {
      encoding: 'utf8',
      cwd: root,
      stdio: ['pipe', 'pipe', 'pipe'],
    });
  } catch {
    console.warn(
      'Sitemap shrink guard skipped: git show HEAD:public/sitemap.xml failed (shallow clone or missing history).',
    );
    return;
  }

  const oldLocs = [...committedXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const oldCount = oldLocs.length;
  const newCount = newLocs.length;
  if (oldCount === 0) return;
  if (newCount >= oldCount * 0.98) return;

  const newSet = new Set(newLocs);
  const dropped = oldLocs.filter((u) => !newSet.has(u));
  console.error(
    `Sitemap shrink guard: ${newCount} URLs is more than 2% below committed ${oldCount}.`,
  );
  console.error('Dropped URLs:');
  for (const u of dropped) console.error(`  ${u}`);
  process.exit(1);
}

async function main() {
  loadEnv();

  const blogProjectId = process.env.VITE_SANITY_PROJECT_ID || 'h2whvvpo';
  const blogDataset = process.env.VITE_SANITY_DATASET || 'production';
  const caseProjectId = process.env.VITE_SANITY_CASE_STUDIES_PROJECT_ID || 'gj6cv27f';
  const caseDataset = process.env.VITE_SANITY_CASE_STUDIES_DATASET || 'production';
  const blogToken =
    process.env.SANITY_API_TOKEN ||
    process.env.SANITY_TOKEN ||
    process.env.VITE_SANITY_API_TOKEN ||
    null;
  // Case studies (gj6cv27f) are public-read via CDN — never pass the blog project token (wrong host).
  const caseToken = process.env.VITE_SANITY_CASE_STUDIES_API_TOKEN || null;

  const [blogContent, caseContentRaw, pressContent] = await Promise.all([
    fetchSanityContent(blogProjectId, blogDataset, ['post', 'blogPost'], blogToken, 'blog'),
    fetchSanityContent(caseProjectId, caseDataset, 'caseStudy', caseToken, 'case study', {
      useCdn: !caseToken,
    }),
    fetchPressReleaseContent(blogProjectId, blogDataset),
  ]);

  const caseSlugSet = new Set(caseContentRaw.map((item) => item.slug));
  const caseContent = [
    ...caseContentRaw,
    ...CASE_STUDY_FALLBACK_SLUGS.filter((slug) => !caseSlugSet.has(slug)).map((slug) => ({
      slug,
      lastmod: null,
    })),
  ];

  const today = new Date().toISOString().slice(0, 10);
  /** @type {Map<string, {priority: string, changefreq: string, lastmod: string, enforceCanonical: boolean}>} */
  const candidates = new Map();

  const staticRoutes = buildStaticRoutes();
  for (const { path, priority, changefreq, lastmod: providedLastmod } of staticRoutes) {
    const url = BASE + path;
    // Try to get the real last-modified date from git for the source file
    let sourceFiles = STATIC_PAGE_FILES[path] || [];
    if (sourceFiles.length === 0 && path.startsWith('/healthcare-market-research/')) {
      sourceFiles = HEALTHCARE_HUB_GIT_FILES;
    }
    if (sourceFiles.length === 0 && path.startsWith('/market-reports')) {
      sourceFiles = MARKET_REPORTS_GIT_FILES;
    }
    // A route-level lastmod (e.g. from a data manifest) is a real content-change
    // date and takes priority over the git-derived source-file date.
    let lastmod = providedLastmod || null;
    if (!lastmod) {
      for (const relFile of sourceFiles) {
        lastmod = getGitLastModified(join(root, relFile));
        if (lastmod) break;
      }
    }
    candidates.set(url, {
      priority: priority || '0.8',
      changefreq: changefreq || 'weekly',
      lastmod: lastmod || today,
      enforceCanonical: false,
      /** Do not drop URLs when live fetch fails (CI/Vercel/build without reachable origin). */
      skipLiveResolution: true,
    });
  }
  for (const { slug, lastmod, contentSilo } of blogContent) {
    if (BLOG_SLUG_SITEMAP_STATIC_ONLY.has(slug)) continue;
    const pathPrefix =
      contentSilo === 'industries' ? '/bionixus-industries/insights' : '/blog';
    const url = `${BASE}${pathPrefix}/${percentEncodeLower(slug)}`;
    candidates.set(url, {
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: lastmod || today,
      enforceCanonical: contentSilo !== 'industries',
      skipLiveResolution: contentSilo === 'industries',
      fallbackOnFetchFailure: contentSilo !== 'industries',
    });
  }
  for (const { slug, lastmod } of caseContent) {
    const url = `${BASE}/case-studies/${percentEncodeLower(slug)}`;
    let caseLastmod = lastmod;
    if (!caseLastmod) {
      for (const relFile of CASE_STUDY_GIT_FILES) {
        caseLastmod = getGitLastModified(join(root, relFile));
        if (caseLastmod) break;
      }
    }
    candidates.set(url, {
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: caseLastmod || today,
      enforceCanonical: true,
      skipLiveResolution: false,
      fallbackOnFetchFailure: true,
    });
  }
  for (const { slug, lastmod } of pressContent) {
    const url = `${BASE}/news/${percentEncodeLower(slug)}`;
    candidates.set(url, {
      priority: '0.75',
      changefreq: 'monthly',
      lastmod: lastmod || today,
      enforceCanonical: true,
      skipLiveResolution: false,
      fallbackOnFetchFailure: true,
    });
  }

  const redirectedOrResolved = [];
  const excluded = [];
  /** @type {Map<string, {priority: string, changefreq: string, lastmod: string}>} */
  const finalUrls = new Map();

  for (const [candidateUrl, meta] of candidates) {
    let candidatePath = '';
    try {
      candidatePath = new URL(candidateUrl).pathname;
    } catch {
      candidatePath = '';
    }
    if (isStageANoindexPath(candidatePath)) {
      excluded.push({ url: candidateUrl, reason: 'stage-a-noindex' });
      continue;
    }
    if (meta.skipLiveResolution) {
      const { skipLiveResolution: _s, fallbackOnFetchFailure: _f, ...rest } = meta;
      const existing = finalUrls.get(candidateUrl);
      if (existing) {
        finalUrls.set(candidateUrl, mergeMeta(existing, rest));
      } else {
        finalUrls.set(candidateUrl, rest);
      }
      continue;
    }

    const result = await resolveCanonicalIndexableUrl(
      candidateUrl,
      Boolean(meta.enforceCanonical)
    );

    const fetchFailed =
      !result.include &&
      meta.fallbackOnFetchFailure &&
      typeof result.reason === 'string' &&
      (result.reason.startsWith('fetch-error') ||
        result.reason.startsWith('status-5') ||
        result.reason === 'max-hops');

    if (!result.include && fetchFailed) {
      redirectedOrResolved.push({
        from: candidateUrl,
        to: candidateUrl,
        reason: `${result.reason} (listed-without-live-check)`,
      });
      const { skipLiveResolution: _s, fallbackOnFetchFailure: _f, ...rest } = meta;
      const existing = finalUrls.get(candidateUrl);
      if (existing) {
        finalUrls.set(candidateUrl, mergeMeta(existing, rest));
      } else {
        finalUrls.set(candidateUrl, rest);
      }
      continue;
    }

    if (!result.include) {
      excluded.push({ url: candidateUrl, reason: result.reason });
      continue;
    }

    const normalizedFinal = normalizeSitemapAbsoluteUrl(result.include);

    if (normalizedFinal !== candidateUrl) {
      redirectedOrResolved.push({ from: candidateUrl, to: normalizedFinal, reason: result.reason });
    }

    const { skipLiveResolution: _s, fallbackOnFetchFailure: _f, ...rest } = meta;
    const existing = finalUrls.get(normalizedFinal);
    if (existing) {
      finalUrls.set(normalizedFinal, mergeMeta(existing, rest));
    } else {
      finalUrls.set(normalizedFinal, rest);
    }
  }

  for (const loc of [...finalUrls.keys()]) {
    const path = pathFromAbsoluteUrl(loc);
    if (isSitemapRedirectSourcePath(path)) {
      excluded.push({ url: loc, reason: 'redirect-source' });
      finalUrls.delete(loc);
      continue;
    }
    if (path === '/r' || path.startsWith('/r/') || path === '/go' || path.startsWith('/go/')) {
      excluded.push({ url: loc, reason: 'panel-redirect-end' });
      finalUrls.delete(loc);
    }
  }

  const lastmodFloor = {
    [`${BASE}/blog/kol-mapping-pharma-middle-east`]: '2026-09-29',
    [`${BASE}/patient-journey-research-gcc`]: '2026-10-05',
    [`${BASE}/gcc-obesity-market`]: '2026-10-12',
    [`${BASE}/saudi-arabia-obesity-market`]: '2026-11-25',
    [`${BASE}/insights/top-market-research-companies-saudi-arabia-2026`]: '2026-12-10',
    [`${BASE}/market-reports/saudi-arabia-rare-diseases-market-report`]: '2026-10-20',
    [`${BASE}/market-reports/saudi-arabia-biosimilars-market-report`]: '2026-10-20',
    [`${BASE}/market-reports/gcc-biosimilars-market-report`]: '2026-10-20',
    [`${BASE}/insights/top-global-healthcare-market-research-companies-2026`]: '2026-12-10',
    [`${BASE}/insights/top-healthcare-market-research-companies-usa-2026`]: '2026-11-05',
    [`${BASE}/insights/top-market-research-companies-uae-2026`]: '2026-12-10',
    [`${BASE}/insights/top-healthcare-market-research-companies-kuwait-2026`]: '2026-12-10',
    [`${BASE}/insights/top-market-research-companies-kuwait-2026`]: '2026-12-10',
    [`${BASE}/insights/top-pharmaceutical-market-research-companies-saudi-arabia-2026`]: '2026-12-10',
    [`${BASE}/insights/top-pharmaceutical-market-research-companies-uae-2026`]: '2026-12-10',
    [`${BASE}/insights/top-healthcare-market-research-companies-egypt-2026`]: '2026-12-10',
    [`${BASE}/egypt-healthcare-market-research`]: '2026-12-10',
    [`${BASE}/insights/top-market-research-companies-gcc-2026`]: '2026-10-27',
    [`${BASE}/blog/market-research-companies-egypt`]: '2026-10-20',
    [`${BASE}/uae-obesity-market`]: '2026-10-29',
    [`${BASE}/kuwait-obesity-market`]: '2026-10-05',
    [`${BASE}/egypt-obesity-market`]: '2026-10-05',
    [`${BASE}/saudi-arabia-consumer-health-market-research`]: '2026-10-05',
    [`${BASE}/market-reports/saudi-arabia-diabetes-market-report`]: '2026-11-25',
    [`${BASE}/healthcare-market-research`]: '2026-12-10',
    [`${BASE}/blog/healthcare-overview-egypt-market-2026`]: '2026-10-17',
    [`${BASE}/iqvia-alternative`]: '2026-12-12',
    [`${BASE}/nielsen-alternative`]: '2026-10-27',
    [`${BASE}/iqvia-alternative-saudi-arabia`]: '2026-09-29',
    [`${BASE}/healthcare-market-research/saudi-arabia`]: '2026-12-10',
    [`${BASE}/insights/top-market-research-companies-dubai-2026`]: '2026-10-17',
    [`${BASE}/pharmaceutical-companies-saudi-arabia`]: '2026-12-12',
    [`${BASE}/pharmaceutical-companies-uae`]: '2026-12-12',
    [`${BASE}/pharmaceutical-companies-egypt`]: '2026-12-12',
    [`${BASE}/pharmaceutical-companies-kuwait`]: '2026-12-12',
    [`${BASE}/healthcare-market-research/uae`]: '2026-10-27',
    [`${BASE}/uae-pharmaceutical-market-research`]: '2026-12-10',
    [`${BASE}/biosimilar-market-entry-saudi-arabia`]: '2026-10-27',
    [`${BASE}/insights/top-market-research-companies-egypt-2026`]: '2026-12-10',
    [`${BASE}/insights/top-public-sector-market-research-companies-uae-2026`]: '2026-10-27',
    [`${BASE}/insights/top-healthcare-market-research-companies-saudi-arabia-2026`]: '2026-12-12',
    [`${BASE}/insights/top-healthcare-market-research-companies-uae-2026`]: '2026-12-12',
    [`${BASE}/insights/top-healthcare-market-research-companies-mena-2026`]: '2026-12-12',
    [`${BASE}/insights/top-healthcare-market-research-companies-uk-2026`]: '2026-12-12',
    [`${BASE}/insights/top-healthcare-market-research-companies-dubai-2026`]: '2026-12-12',
    [`${BASE}/insights/top-healthcare-market-research-companies-europe-2026`]: '2026-12-12',
    [`${BASE}/news/bionixus-egypt-new-administrative-capital-office-2026`]: '2026-10-27',
    [`${BASE}/blog/egypt-drug-prices-2026-alsaadany-doctor-news`]: '2026-10-27',
    [`${BASE}/bionixus-industries/insights/financial-services-market-research-egypt-2026`]: '2026-10-27',
    [`${BASE}/bionixus-market-research-middle-east`]: '2026-10-27',
    [`${BASE}/fr/bionixus-market-research-middle-east`]: '2026-10-27',
    [`${BASE}/zh/bionixus-market-research-middle-east`]: '2026-10-27',
    [`${BASE}/quantitative-healthcare-market-research`]: '2026-10-27',
    [`${BASE}/market-research-gcc`]: '2026-12-20',
    [`${BASE}/healthcare-market-research-bahrain`]: '2026-12-14',
    [`${BASE}/healthcare-market-research-south-korea`]: '2026-12-14',
    [`${BASE}/healthcare-market-research-china`]: '2026-12-14',
    [`${BASE}/healthcare-market-research-usa`]: '2026-12-20',
    [`${BASE}/brazil-healthcare-market-research`]: '2026-12-14',
    [`${BASE}/healthcare-market-research/therapy/cardiovascular`]: '2026-12-14',
    [`${BASE}/healthcare-market-research/therapy/digital-health`]: '2026-12-14',
    [`${BASE}/healthcare-market-research/therapy/neurology-cns`]: '2026-12-14',
    [`${BASE}/healthcare-market-research/therapy/dermatology`]: '2026-12-14',
    [`${BASE}/healthcare-market-research-italy`]: '2026-12-15',
    [`${BASE}/healthcare-market-research-new-zealand`]: '2026-12-15',
    [`${BASE}/uae-pharmaceutical-market-research`]: '2026-12-15',
    [`${BASE}/turkey-healthcare-market-report`]: '2026-12-20',
    [`${BASE}/brazil-healthcare-market-report`]: '2026-12-20',
    [`${BASE}/pharmaceutical-market-research-usa`]: '2026-12-20',
    [`${BASE}/gcc-medical-devices-market-report`]: '2026-12-20',
    [`${BASE}/clinical-diagnostics-market-research`]: '2026-12-20',
  };
  for (const [loc, floor] of Object.entries(lastmodFloor)) {
    const meta = finalUrls.get(loc);
    if (meta && (meta.lastmod || '') < floor) meta.lastmod = floor;
  }

  const urls = [...finalUrls.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([loc, meta]) =>
      urlEntry(
        loc,
        meta.lastmod || today,
        meta.changefreq || 'weekly',
        meta.priority || '0.8',
        alternatesForUrl(loc)
      )
    );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  assertSitemapNotShrunk([...finalUrls.keys()]);

  writeFileSync(outPath, xml, 'utf8');
  writeCompanyDirectoriesSitemap();
  await writePressRssFeed(blogProjectId, blogDataset);
  try {
    const { writeSiteSearchIndex } = await import('./generate-site-search-index.mjs');
    const searchCount = writeSiteSearchIndex(publicDir);
    console.log(`Site search index written (${searchCount} paths).`);
  } catch (err) {
    console.warn('Site search index skipped:', err instanceof Error ? err.message : err);
  }
  console.log(
    `Sitemap written to public/sitemap.xml (${urls.length} canonical URLs from ${candidates.size} candidates).`
  );
  console.log(
    `Resolved/redirected to canonical: ${redirectedOrResolved.length}. Excluded: ${excluded.length}.`
  );
}

main().catch((err) => {
  console.error('Sitemap generation failed:', err);
  process.exit(1);
});
