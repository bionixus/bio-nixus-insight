# Website SEO, CTR, and content audit — 2026-12-23

**Automation:** cron `0 4 * * *` · **GSC window:** `data/gsc/current-week/` (same export as 2026-12-11 — rotate CSV Monday)  
**Production crawl:** `node scripts/audit-thin-pages-bio450.mjs` @ 2026-12-23T04:04Z

## Executive summary

| Signal | Value | Target | Status |
|--------|-------|--------|--------|
| Impressions/day | 10,221 | 15,000 | Below |
| Clicks/day | 64 | 450 | Below |
| CTR | 0.62% | 3.0% | Below |
| Avg position | 30.9 | 5.0 | Below |
| Thin service/landing URLs | **305** / 678 | 0 | In progress |
| HTTP 404 (sitemap crawl) | **0** | 0 | OK |
| Crawl errors | **0** | 0 | OK |

Headline metrics are **unchanged vs last week** because GSC CSVs were not refreshed; position/CTR trend tables in `reports/weekly-report-2026-12-23.md` still reflect the 11 Nov–8 Dec export.

## CTR and ranking diagnostics

1. **United States drag:** 34% of impressions at **0.06% CTR** — desktop-heavy deep rankings (pos >40) dilute site average (0.05% CTR on 118k impr bucket).
2. **Winning cluster:** `/pharmaceutical-companies-*` at **1.57% CTR**, pos ~6–12 — protect URLs and titles (freeze rules apply).
3. **Page-1 CTR gaps:** FMCG head terms (`fmcg`, `fmcg companies`) at pos 4–8 with **<1% CTR** — title/meta tests on hub `/market-research/fmcg` and country FMCG directories (`ctr-seo-overrides.js`).
4. **Device reports:** `/gcc-medical-devices-market-report` (6.3k impr, pos 58, 0% CTR) and `/japan-medical-devices-market-report` (521 impr, pos 64) — content depth is adequate on GCC (3.5k+ words); priority is **SERP repositioning** (internal links from high-CTR directories, IndexNow, title tests) rather than thin copy.
5. **LLM / chat visibility:** Expanded `GeoLLMAnswerBlock` on high-impression thin reports (South Korea, UK med devices) and `/market-research-gcc` for extractable Q&A schema.

## Thin pages (production)

- **305** URLs below 2,000 visible words in `<main>` (threshold BIO-450).
- **0** 404s on sitemap + extra paths (prior 404 routes such as `/msl-insight-research-middle-east` are live with 4k+ words).
- **Priority queue (GSC impressions × thin):**
  - `/south-korea-medical-devices-market-report` — 5,947 impr, was 1,632w → **expanded in repo 2026-12-23**
  - `/uk-medical-devices-market-report` — 2,496 impr, was 1,838w → **expanded in repo 2026-12-23**
  - `/market-research-gcc` — 1,754w → **expanded in repo 2026-12-23**
  - `/brazil-healthcare-market-report`, `/turkey-healthcare-market-report` — near threshold → **topped up**
  - `/ar/pharmaceutical-companies-*` — high impr but ~600–700w (directory template; separate BOFU sprint)

## Changes shipped this run (code)

| File | Change |
|------|--------|
| `src/pages/SouthKoreaMedicalDevicesMarketReport.tsx` | GEO block, segments table, MFDS/NHIS section, FAQs, `dateModified` |
| `src/pages/UkMedicalDevicesMarketReport.tsx` | GEO block, segments table, FAQs, breadcrumbs, `dateModified` |
| `src/data/marketResearchCountryContent.ts` | GCC FAQs, structure/methodology copy |
| `src/pages/market-research-country/MarketResearchCountryLanding.tsx` | GCC GEO block + internal links |
| `src/pages/BrazilHealthcareMarketReport.tsx` | Executive copy + `dateModified` |
| `src/pages/TurkeyHealthcareMarketReport.tsx` | Executive copy + `dateModified` |
| `src/server/ctr-seo-overrides.js` | `/iqvia-alternative` meta for "bionixus alternatives" CTR |
| `reports/weekly-report-2026-12-23.{md,data.json}` | Regenerated from existing GSC CSV |

## Recommended next actions

1. **GSC:** Drop fresh `Queries/Pages/Chart/Countries/Devices.csv` into `data/gsc/current-week/` and re-run `node scripts/gsc-weekly-report.mjs`.
2. **Post-deploy:** Re-crawl thin inventory; expect South Korea, UK, GCC hub to clear 2,000w threshold.
3. **CTR:** A/B titles for FMCG hub and `/fmcg-companies-pakistan` (page-1, low CTR).
4. **Indexation:** IndexNow batch for expanded URLs + `/iqvia-alternative` after meta deploy.
5. **Remaining ~300 thin URLs:** Continue `docs/seo/bio-450-thin-page-research-briefs.md` queue (10–25 URLs per sprint).

## DEPLOY CHECKLIST

- [ ] `npm run build:client && npm run build:server` (full `npm run build` if sitemap guard passes)
- [ ] Deploy Node SSR bundle + `ctr-seo-overrides.js`
- [ ] Verify production word count on `/south-korea-medical-devices-market-report`, `/uk-medical-devices-market-report`, `/market-research-gcc`
- [ ] Submit URLs in Search Console / IndexNow
- [ ] Refresh GSC CSV next business week