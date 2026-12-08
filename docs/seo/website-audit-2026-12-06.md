# Website SEO audit — 2026-12-06 (cron)

## Google Search Console (7-day, `data/gsc/current-week/`)

| Metric | This week | Target | vs last week |
|---|---|---|---|
| Impressions/day | 4,585 | 15,000 | +137/day |
| Clicks/day | 52 | 450 | +19/day |
| CTR | 1.13% | 3.0% | +0.37 pp |
| Avg. position | 19.5 | 5.0 | +6.3 (improved) |

Full narrative: `reports/weekly-report-2026-12-06.md`.

**Highlights**

- **Winning cluster:** `/pharmaceutical-companies-*` at ~2.21% CTR; company-directory matrix ~1.91% CTR.
- **CTR drag:** US traffic ~34.9% of impressions at 0.12% CTR; desktop 0.74% CTR vs mobile 2.63%.
- **Device reports:** Japan med devices pos ~18.6 (284 impr); GCC device report minimal volume at pos ~20.
- **Money queries (page-1, low CTR):** `companies like iqvia` (pos 3.1, 64 impr, 0% CTR), FMCG head terms, UAE/Dubai pharma variants — see weekly report table.

## Production crawl (`audit-thin-pages-bio450.mjs`)

| Check | Result |
|---|---|
| URLs audited | 678 |
| HTTP errors | 0 |
| 404 | 0 |
| Thin (&lt;2,000 words in `<main>`) | 305 |

Near-threshold (gap &lt;50w) before this deploy: Turkey healthcare, Brazil healthcare, RU `/ru/services`, Italy healthcare hub.

## Shipped in this run (branch `cursor/website-audit-and-content-69de`)

1. **Turkey healthcare & medical devices reports** — `GeoLLMAnswerBlock`, expanded FAQs, hub breadcrumbs, `dateModified` 2026-12-06; Turkey market intel data: device registration steps, therapy segments, major hospitals.
2. **Brazil healthcare report** — `GeoLLMAnswerBlock`, CONITEC/CMED FAQs, `dateModified`.
3. **Italy healthcare hub** — AIFA CPR / regional SSR FAQ.
4. **RU services hub** — two compliance / cross-portfolio FAQs.
5. **`/healthcare-market-research/therapy/cardiovascular`** — reuses cardiology premium pathway sections (was thin vs cardiology duplicate).
6. **`/iqvia-alternative`** — meta description CTR test (“Companies like IQVIA…”) via CTR overrides + static HTML; title unchanged (frozen).

## Post-deploy checklist

- [ ] Re-run `node scripts/audit-thin-pages-bio450.mjs` — expect fewer near-threshold + Turkey devices above 2,000w.
- [ ] IndexNow: Turkey reports, Brazil healthcare, cardiovascular therapy, iqvia-alternative.
- [ ] Monitor IQVIA comparison cluster + FMCG page-1 queries for 14 days.
- [ ] ~300 thin URLs remain — next batch: Germany/UK device reports, pharma country BOFU hubs, therapy spokes.

## LLM / chat appearance

- Added **GeoLLMAnswerBlock** on Turkey/Brazil report pages (citable summary + bullet facts for AI crawlers).
- Cardiovascular therapy page depth aligned with cardiology (FAQ + premium sections already in SSR HTML).