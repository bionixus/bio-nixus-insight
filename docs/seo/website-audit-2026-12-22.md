# BioNixus website SEO audit — 2026-12-22

## GSC snapshot (`data/gsc/current-week/`)

| Metric | This week | Target | vs target |
|---|---|---|---|
| Impressions/day | **10,221** | 15,000 | −4,779 |
| Clicks/day | **64** | 450 | −386 |
| CTR | **0.62%** | 3.0% | −2.38 pp |
| Avg. position | **30.9** | 5.0 | +25.9 |

Full narrative: `reports/weekly-report-2026-12-22.md` (same CSV window as 2026-12-11 — refresh `data/gsc/current-week/` on Monday).

### CTR priorities

- **United States:** 34% of impressions at **0.06% CTR** — desktop deep-SERP dilution; fix snippet/body on USA hub + pharma USA + listicles.
- **Winning cluster:** `/pharmaceutical-companies-*` at **1.57% CTR** — protect URLs; internal link from thin spokes.
- **Page-1 CTR gaps:** FMCG directory queries (pos 4–8, CTR &lt;1.5%); **bionixus alternatives** @ pos ~1.7, 0% CTR → `/iqvia-alternative` meta names Bionixus explicitly.
- **Device reports:** `/gcc-medical-devices-market-report`, `/japan-medical-devices-market-report` — high impressions, poor position/CTR; content depth not the primary lever (already multi-thousand words).

### LLM / AI visibility

- Expand FAQ + Service/Article schema on decision pages (USA healthcare, GCC hub, clinical diagnostics, RU services).
- GeoLLM answer blocks and plain-language payer/regulator naming (SFDA, NUPCO, PBM, AIFA) for citable SSR HTML.

## Production crawl (BIO-450, 2026-12-22T04:05Z)

| Check | Result |
|---|---|
| URLs audited | 678 |
| Thin pages (&lt;2,000 visible words) | **305** |
| HTTP 404 | **0** |
| Server errors | **0** |
| HMR thin subset | **27** near-threshold |

Inventory: `scripts/data/bio-450-thin-page-audit.json`, `docs/seo/bio-450-thin-page-inventory.csv`.

## Changes this run (branch `cursor/website-seo-and-content-audit-8476`)

1. **Near-threshold reports:** `/turkey-healthcare-market-report`, `/brazil-healthcare-market-report` — executive copy + FAQs; `dateModified` 2026-12-22.
2. **Priority hubs:** `/market-research-gcc` (content data), `/healthcare-market-research-usa`, `/pharmaceutical-market-research-usa`, `/healthcare-market-research-italy` — expansion + LLM-oriented FAQs/sections.
3. **Clinical diagnostics:** `/clinical-diagnostics-market-research` — three SSR FAQs (search/AI, KSA+TR spine, compliance).
4. **RU services:** `/ru/services` — two FAQs (syndicated vs primary, AI citation).
5. **CTR:** `/iqvia-alternative` description iteration for “bionixus alternatives”.
6. **Reporting:** `reports/weekly-report-2026-12-22.md` regenerated from current GSC CSVs.

## Recommended next actions

1. **Deploy** → re-run `SITE_AUDIT_BASE_URL=https://www.bionixus.com node scripts/audit-thin-pages-bio450.mjs`; expect Turkey/Brazil/GCC/USA/Italy/clinical/RU paths ≥2,000w.
2. **IndexNow + GSC URL inspect:** USA hubs, GCC hub, clinical diagnostics, iqvia-alternative.
3. **Thin backlog:** ~295 pages remain; next batch = HMR therapy pages 1,650–1,950w band + FMCG page-1 CTR tests.
4. **Fresh GSC drop** weekly to `data/gsc/current-week/`.

## DEPLOY CHECKLIST

- `src/pages/TurkeyHealthcareMarketReport.tsx`
- `src/pages/BrazilHealthcareMarketReport.tsx`
- `src/data/marketResearchCountryContent.ts`
- `src/pages/HealthcareMarketResearchUsa.tsx`
- `src/pages/UsaPharmaceuticalMarketResearch.tsx`
- `src/pages/HealthcareMarketResearchItaly.tsx`
- `src/data/clinicalDiagnosticsOffering.ts`
- `src/data/servicesHubContent.ru.ts`
- `src/server/ctr-seo-overrides.js`
- `lib/ctr-seo-overrides.mjs`
- `docs/seo/website-audit-2026-12-22.md`
- `reports/weekly-report-2026-12-22.md`
- `reports/weekly-report-2026-12-22.data.json`
- `scripts/data/bio-450-thin-page-audit.json` (crawl artifact)