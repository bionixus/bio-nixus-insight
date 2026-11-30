# BioNixus website SEO audit — 2026-11-30

## GSC snapshot (week ending import in `data/gsc/current-week/`)

| Metric | This week | Target | vs target |
|---|---|---|---|
| Impressions/day | 4,585 | 15,000 | −10,415 |
| Clicks/day | 52 | 450 | −398 |
| CTR | **1.13%** | 3.0% | −1.87 pp |
| Avg. position | **19.5** | 5.0 | +14.5 |

Week-over-week: impressions +137/day, clicks +18/day, CTR +0.37 pp, position improved ~6.3 places vs prior week.

### CTR diagnostics

- **United States:** 34.9% of impressions at **0.12% CTR** — largest single-country drag.
- **Desktop:** 0.74% CTR (80% of device impressions); **mobile 2.63%**.
- **Winning cluster:** `/pharmaceutical-companies-*` at **2.21% CTR**.
- **Insights listicles:** 0.84% CTR.
- **Page-1 underperformers:** `companies like iqvia` (pos 3.1, 0% CTR), Dubai/UAE pharma directory intents, FMCG head terms.

Full narrative: `reports/weekly-report-2026-11-30.md`.

## Production crawl (BIO-450, 2026-11-30 pre-deploy)

| Check | Result |
|---|---|
| URLs audited | 678 |
| Thin pages (&lt;2,000 visible words) | **305** |
| HTTP 404 | **0** |
| Server errors | **0** |

Inventory: `docs/seo/bio-450-thin-page-inventory.csv`, JSON: `scripts/data/bio-450-thin-page-audit.json`.

## Local SSR verify (post-edit)

| Path | Words in `<main>` |
|---|---|
| `/pharmaceutical-market-research-qatar` | 2,180 |
| `/healthcare-market-research-china` | 2,255 |
| `/germany-medical-devices-market-report` | 2,153 |

## Changes shipped this cron (branch `cursor/bc-f4b98dfc-…`)

1. **`/pharmaceutical-market-research-qatar`** — GLP-1/obesity launch module, IQVIA-alternative FAQ, meta description fix; LLM/geo cross-links.
2. **`/healthcare-market-research-china`** — executive decision framework, NRDL/VBP calendar section, medtech access FAQs.
3. **`/germany-medical-devices-market-report`** — hospital procurement signals section, KHZG FAQ, `dateModified` 2026-11-30; extra Germany medtech market paragraph.

## LLM / chat appearance notes

- GeoLLM blocks already present on Qatar and China landings; expansions add cite-worthy NRDL/VBP timing and Qatar public/private GLP-1 segmentation.
- IQVIA competitor queries (pos 3–4, 0% CTR) still need body tests on `/iqvia-alternative` and UAE pharma spokes — not changed this run.

## Recommended next actions

1. Deploy and `npm run indexnow:priority` for Qatar pharma, China healthcare, Germany devices paths.
2. Thin backlog **~302** post-deploy — near-threshold hubs (Turkey/Brazil reports ~27–30 word gap) and `/healthcare-market-research-usa` (gap 200).
3. US CTR: body copy on USA listicle and directory pages (not meta-only).
4. Upload fresh GSC export weekly to `data/gsc/current-week/`.

## DEPLOY CHECKLIST

- `src/pages/QatarPharmaceuticalMarketResearch.tsx`
- `src/pages/HealthcareMarketResearchChina.tsx`
- `src/pages/GermanyMedicalDevicesMarketReport.tsx`
- `src/data/developedMarketMedtechPages.ts`
- `docs/seo/website-audit-2026-11-30.md`
- `reports/weekly-report-2026-11-30.md`
- `scripts/data/bio-450-thin-page-audit.json`