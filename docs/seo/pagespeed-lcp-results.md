# PageSpeed LCP — baseline and post-change metrics

## CSV baseline (mobile lab, pre-change)

Sample from `Pagespeed report for www.bionixus.com (2).csv`:

| URL | Score | LCP (ms) |
|-----|-------|----------|
| `/ar/blog/...` (worst) | 46–55 | 6350–8250 |
| `/bahrain-healthcare-market-report` | 50 | 6401 |
| `/` | 57 | 6391 |
| `/about` | 82 | 2852 |
| `/ar/strategic-portfolio` (static HTML) | 76 | 4208 |

Most SSR routes clustered near **6.3s LCP** — consistent with a shared JS boot bottleneck.

## Build metrics (after code-splitting)

| Asset | Before (approx.) | After |
|-------|------------------|-------|
| `dist/client/assets/index.js` (gzip) | ~745 KB | **~559 KB** |

Lazy chunks now include `BlogPost`, `HealthcareReportPage`, per-country report pages, and `charts` (deferred via `ReportTherapySpendChartLazy`).

## Changes shipped in this pass

1. **`hydrateRoot`** — preserve SSR markup; no `innerHTML` wipe before paint.
2. **Blog LCP preload** — `lcpPreloadImageUrl` in `fetchRouteData` + `<link rel="preload" as="image">` in SSR head.
3. **Route code-splitting** — [`src/routes/lazyReportPages.ts`](../../src/routes/lazyReportPages.ts) and [`src/routes/lazyMarketingPages.ts`](../../src/routes/lazyMarketingPages.ts).
4. **Deferred Recharts** — [`ReportTherapySpendChartLazy`](../../src/components/report-premium/ReportTherapySpendChartLazy.tsx).
5. **SEO share image** — smaller, `fetchpriority="low"`, inserted after first hero `<h1>` section.
6. **`modulepreload` + CSS preload** — [`lib/ssr-client-asset-hints.mjs`](../../lib/ssr-client-asset-hints.mjs), production [`server.js`](../../server.js), and [`api/indexnow-key.ts`](../../api/indexnow-key.ts).
7. **Critical LCP CSS** — inline `<style id="critical-lcp">` in [`index.html`](../../index.html) plus `.sr-lcp` / `[data-hero-lcp]` rules in [`src/index.css`](../../src/index.css) so hero headings paint before scroll-reveal JS.
8. **Deferred analytics** — GTM, GA4, Statsig, and Vercel Analytics load after 3s idle (`DeferredAnalytics` in [`src/App.tsx`](../../src/App.tsx)).
9. **Scroll-reveal LCP fix** — report/home heroes use `.sr-lcp`; in-viewport `.sr` elements reveal immediately in [`useScrollReveal`](../../src/hooks/useScrollReveal.ts).

## Re-test after deploy (mobile)

```bash
npx lighthouse "https://www.bionixus.com/" \
  --only-categories=performance --form-factor=mobile \
  --output=json --output-path=./lighthouse-home.json

npx lighthouse "https://www.bionixus.com/bahrain-healthcare-market-report" \
  --only-categories=performance --form-factor=mobile \
  --output=json --output-path=./lighthouse-bahrain.json

npx lighthouse "https://www.bionixus.com/about" \
  --only-categories=performance --form-factor=mobile \
  --output=json --output-path=./lighthouse-about.json
```

## GSC desktop CWV (2026-09-03 export)

`bionixus.com-core-web-vitals-2026-09-03.zip` — 142 URLs **Need improvement** (LCP > 2.5s desktop), 0 Good, INP N/A. Shared bottleneck: SSR HTML `s-maxage=60` expired before repeat CrUX hits (`x-vercel-cache: MISS`).

Follow-up shipped:

1. **Edge-cache HTML 1h + 24h SWR** — `CDN-Cache-Control` / `Vercel-CDN-Cache-Control` in [`api/indexnow-key.ts`](../../api/indexnow-key.ts) and [`server.js`](../../server.js).
2. **Do not modulepreload `index.js`** — [`lib/ssr-client-asset-hints.mjs`](../../lib/ssr-client-asset-hints.mjs) preloads CSS only so JS does not steal LCP bandwidth.
3. **Sitewide `main h1` critical CSS** — paint the heading before Tailwind/JS; Georgia fallback (Playfair is not linked).
4. **Defer WhatsApp / sticky CTA / cookie banner** 2.5s after idle in [`src/App.tsx`](../../src/App.tsx).

**Targets:** typical SSR routes LCP &lt; 4.0s; maintain `/about` ~2.8s or better.

Compare JSON `categories.performance.score` and `audits['largest-contentful-paint'].numericValue` against the CSV baseline above.

## Money URLs, mobile lab, 13 December 2026

Lighthouse mobile, simulated throttling, production `www.bionixus.com` before the lead-paint fix. Budget is LCP under 2.5s and CLS under 0.1.

| URL | LCP | CLS | LCP element |
|-----|-----|-----|-------------|
| `/healthcare-market-research` | 13.4s | 0.001 | Hero lead paragraph. Time to first byte 39ms, element render delay 2,452ms. The lead sat in `.sr` (`opacity: 0`) until scroll-reveal JS. |
| `/pharmaceutical-companies-egypt` | 1.1s | 0 | Directory hero lead. Already inside the budget. |
| `/iqvia-alternative` | 1.7s | 0.001 | Static answer block. Already inside the budget. |

The hub lead is no longer a scroll-reveal target. `ReportPremiumHero` marks that block `sr-lcp`, and the critical CSS plus `index.css` keep `[data-report-hero] .text-base` painted before JavaScript. Production replay after deploy (`x-vercel-cache: MISS`): LCP 1.3s, CLS 0, element render delay 263ms. Same paragraph. Egypt and the IQVIA page were left unchanged.

## Hub main thread, 13 December 2026

The same mobile run that measured the live hub at 1.3s LCP also recorded **1,480ms** total blocking time. The entry bundle was 5,471 kB (1,347 kB gzip) because `buildCompanyDirectoryRoutes` imported every directory page, including company lists and prose, into the shell that hydrates every URL.

The route table is now path-only (`src/data/companyDirectories/routePaths.ts`). Page copy loads with the lazy directory chunk. Entry bundle after the split: 2,893 kB (661 kB gzip), down from 5,471 kB (1,347 kB gzip). Local replay of the hub: LCP 1.5s, CLS 0, total blocking time 550ms. Two live mobile runs after deploy: LCP 1.3s both times, layout shift 0 and 0.001, total blocking time 1,190ms and 1,340ms (the pre-split live run was 1,480ms). `scripts/verify-company-directories.mjs` fails if the path list drifts from the registry.

## Money URLs, desktop lab, 14 December 2026

Lighthouse desktop preset, production `www.bionixus.com`. Budget is LCP under 2.5s and CLS under 0.1. No page change followed this run.

| URL | LCP | CLS | Total blocking time | Score |
|-----|-----|-----|---------------------|-------|
| `/healthcare-market-research` | 0.4s | 0 | 40ms | 1.00 |
| `/pharmaceutical-companies-egypt` | 0.3s | 0 | 50ms | 1.00 |
| `/iqvia-alternative` | 0.5s | 0.002 | 0ms | 1.00 |

`npm run audit:desktop` on the top 20 impression URLs found one static flag: `/gcc-pharmaceutical-market-research` meta length 174. That count included two `&amp;` sequences. The description Google shows is 166 characters, under the script’s 170 cutoff. The audit now measures the decoded text. Titles were not edited.
