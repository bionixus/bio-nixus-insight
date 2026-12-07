# Website SEO audit — 2026-12-07 (cron)

## GSC snapshot (7-day, `data/gsc/current-week/`)

| Metric | This week | Target | vs last week |
|---|---|---|---|
| Impressions/day | 4,585 | 15,000 | +137 |
| Clicks/day | 52 | 450 | +19 |
| CTR | 1.13% | 3.0% | +0.38 pp |
| Avg position | 19.5 | 5.0 | improved +6.3 |

Report: `reports/weekly-report-2026-12-07.md`

**CTR diagnostics:** US traffic (34.9% impressions) at 0.12% CTR; ex-US CTR 1.66%. Mobile 2.63% vs desktop 0.74%. Priority page-1 CTR gaps: `fmcg`, `companies like iqvia` (pos ~3.1, 0% CTR), IQVIA-alternative intent queries.

## Production crawl (`audit-thin-pages-bio450.mjs`)

| Check | Count |
|---|---|
| URLs audited | 678 |
| 404 | 0 |
| Errors | 0 |
| Thin (&lt;2000 words) | 305 (pre-deploy baseline) |

## Shipped this run

- Merged 2026-12-06 audit branch (Turkey/Brazil GeoLLM, cardiovascular therapy, IQVIA meta test).
- **UK / Germany medical device reports:** GeoLLM blocks, device `deviceRegistrationSteps` intel, procurement sections, FAQs, `dateModified` 2026-12-07.
- **Therapy hubs:** neurology-CNS, digital-health, dermatology premium depth + expanded FAQs (local SSR ≥2000 words).
- **FMCG Kenya:** meta description refresh (title frozen per `title-freeze.json`).

## Post-deploy checklist

1. Re-run production thin audit — expect UK/Germany device + therapy pages above 2k.
2. IndexNow: UK/Germany device reports, neurology/digital-health/dermatology therapy URLs.
3. Monitor `companies like iqvia` and FMCG Kenya CTR (14d).
4. ~300 thin pages remain — next batch: `healthcare-market-research-usa`, India/Egypt device reports, pharma BOFU hubs.

## DEPLOY CHECKLIST (files changed)

- `src/data/marketIntelligence/europe.ts`
- `src/pages/UkMedicalDevicesMarketReport.tsx`
- `src/pages/GermanyMedicalDevicesMarketReport.tsx`
- `src/pages/healthcare-research/TherapyPage.tsx`
- `src/data/seo/therapyExpandedPageContent.ts`
- `scripts/data/company-directories-manifest.json`
- `docs/seo/website-audit-2026-12-07.md`
- `reports/weekly-report-2026-12-07.md` (+ `.data.json`)
- Sitemap/RSS from `npm run build`