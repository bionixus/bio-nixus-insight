# BioNixus website audit — 2026-12-10 (cron)

## GSC performance (7-day, `data/gsc/current-week/`)

| Metric | This week | Target | vs last week |
|---|---|---|---|
| Impressions/day | 4,585 | 15,000 | +137/day |
| Clicks/day | 52 | 450 | +19/day |
| CTR | 1.13% | 3.0% | +0.37 pp |
| Avg. position | 19.5 | 5.0 | +6.3 (improved) |

Report: `reports/weekly-report-2026-12-10.md`

**CTR diagnostics:** US slice still drags (0.12% CTR, 35% impressions). Excl. US CTR 1.66%. Mobile 2.63% vs desktop 0.74%. Winning cluster: `pharmaceutical-companies-*` at 2.21% CTR. Insights listicles 0.84% CTR.

**Page-1 CTR gaps (0% CTR):** `companies like iqvia` (pos 3.1), `looking for something better than iqvia` (pos 4.3), `best services for pharmaceutical market access besides iqvia` (pos 4.1).

## Production crawl (`node scripts/audit-thin-pages-bio448.mjs`)

| Check | Count |
|---|---|
| URLs audited | 939 |
| Thin (&lt;2,000 words) | 472 |
| 404 | 0 |
| Errors | 0 |
| Pass | 467 |

All `/healthcare-market-research/{country}` hubs pass ≥2,100 words on live site.

**Thin + GSC overlap:** 289 thin URLs with measurable impressions; top by volume include `/brazil-healthcare-market-report`, `/india-medical-devices-market-report`, `/healthcare-market-statistics`, `/ar/pharmaceutical-companies-egypt`, `/insights/top-market-research-companies-qatar-2026`.

## Shipped this run (code)

1. **LLM / IQVIA queries** — `/iqvia-alternative` static page: new FAQ + JSON-LD for “companies like IQVIA”; `dateModified` 2026-12-10 (title frozen per `title-freeze.json`).
2. **Arabic Egypt pharma directory** — `/ar/pharmaceutical-companies-egypt`: expanded companies, market-context sections, FAQs (~688 → target 2,000+ words post-deploy).
3. **Qatar listicle** — `/insights/top-market-research-companies-qatar-2026`: GeoLLM `aeoAnswer`, hero depth, HMC/MoPH landscape copy, FAQs.
4. **Brazil healthcare report** — `/brazil-healthcare-market-report`: CONITEC vs GCC FAQ + cross-hub narrative.
5. **Statistics hub** — `/healthcare-market-statistics`: GeoLLM block, FAQ (`details`/`summary`), new benchmark stats, CTA.

## Post-deploy checklist

- [ ] Re-run thin-page audit; confirm ≥2,000w on: `ar/pharmaceutical-companies-egypt`, `insights/top-market-research-companies-qatar-2026`, `brazil-healthcare-market-report`, `healthcare-market-statistics`
- [ ] IndexNow: above URLs + `iqvia-alternative`
- [ ] Monitor IQVIA-comparison queries (14d) for CTR lift without title change
- [ ] Next thin batch: `/india-medical-devices-market-report`, industry insights listicles (avg ~853 words), localized `/ar` directory pages

## DEPLOY CHECKLIST (files changed)

- `docs/seo/website-audit-2026-12-10.md`
- `docs/seo/bio-448-thin-page-inventory.json` / `.csv` (regenerated)
- `reports/weekly-report-2026-12-10.md` / `.data.json`
- `src/data/arPharmaDirectories.ts`
- `src/pages/templates/ArPharmaCompaniesDirectoryPage.tsx`
- `src/data/topCompanies/gcc/qatar.general.en.ts`
- `src/pages/BrazilHealthcareMarketReport.tsx`
- `src/data/healthcareMarketStatistics.ts`
- `src/pages/HealthcareMarketStatistics.tsx`
- `public/conf/iqvia-alternative.html`