# Website SEO audit — 2026-12-11 (cron)

## GSC scorecard (week ending 2026-12-11)

| Metric | This week | vs prior week | Target |
|--------|-----------|---------------|--------|
| Impressions/day | 4,585 | +137 | 15,000 |
| Clicks/day | 52 | +18 | 450 |
| CTR | 1.13% | +0.37 pp | 3.0% |
| Avg. position | 19.5 | +6.3 (better) | 5.0 |

**Structural CTR drags (unchanged):** United States 34.9% of impressions at **0.12% CTR**; desktop **0.74% CTR** vs mobile **2.63%**; insights listicle cluster **0.84% CTR**; winning pharma directory cluster **2.21% CTR**.

**Money queries still at 0% CTR on page 1:** `companies like iqvia` (pos 3.1, 64 impr), `iqvia alternatives` (pos 4.0, 48 impr), `looking for something better than iqvia` (pos 4.3, 83 impr).

Full report: `reports/weekly-report-2026-12-11.md`.

## Production crawl (pre-deploy)

- **Thin (&lt;2,000 words):** 472 service/landing URLs
- **404:** 0
- **HTTP errors:** 0

Inventory: `docs/seo/bio-448-thin-page-inventory.csv`.

## Shipped in this run (pending deploy)

| URL | Issue | Fix |
|-----|-------|-----|
| `/india-medical-devices-market-report` | 1,694 words; 1,143 impr/wk | +Manufacturing/PLI/procurement section; hub link; `dateModified` 2026-12-11 |
| `/singapore-medical-devices-market-report` | 1,698 words; 614 impr/wk | +ASEAN hub/distribution section; hub link; `dateModified` 2026-12-11 |
| `/brazil-healthcare-market-report` | 1,967 words; 1,554 impr/wk | +SUS/ANS dual-channel paragraph; `dateModified` 2026-12-11 |
| `/healthcare-market-statistics` | 1,647 words; 956 impr/wk | +“How teams use” narrative + FAQ (`details`/`summary`); `dateModified` 2026-12-11 |
| `/iqvia-alternative` | 0% CTR on “companies like iqvia” | +2 FAQ items (visible + JSON-LD); `dateModified` 2026-12-11 (title frozen) |

**Local SSR word-count verify:** `src/lib/seo/__tests__/thin-pages-dec11-2026.test.ts` — all four routes ≥2,000 words in `<main>`.

## Post-deploy checklist

1. Re-run `node scripts/audit-thin-pages-bio448.mjs` on the five URLs above.
2. IndexNow: india devices, singapore devices, brazil healthcare, healthcare-market-statistics, iqvia-alternative.
3. Monitor IQVIA comparison query CTR; US slice still 0.12% CTR.
4. Next thin batch: `/insights/top-market-research-companies-qatar-2026`, `/spain-medical-devices-market-report`, `/egypt-healthcare-market-research`, `/about`.

## LLM / chat appearance notes

- Statistics hub now states citeability and minimum engagement for custom cuts (helps answer bots without inventing numbers).
- IQVIA page FAQ explicitly answers “companies like IQVIA” and “best IQVIA alternatives in 2026” with named vendor buckets and BioNixus scope — aligned to GSC zero-CTR page-1 queries.