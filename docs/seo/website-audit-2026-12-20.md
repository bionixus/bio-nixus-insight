# Website SEO & content audit — 2026-12-20 (cron)

## GSC snapshot (7-day, `data/gsc/current-week`)

| Metric | Value | Target | Δ vs target |
|--------|------:|-------:|------------:|
| Impressions/day | 10,221 | 15,000 | −4,779 |
| Clicks/day | 64 | 450 | −386 |
| CTR | 0.62% | 3.0% | −2.38pp |
| Avg position | 30.9 | 5.0 | +25.9 |

**Report:** `reports/weekly-report-2026-12-20.md`

### Structural CTR / rank notes

- **US drag:** ~34% of impressions at **0.06% CTR**; desktop **0.45% CTR** on ~76% of device impressions.
- **Deep SERP bucket:** Position >40 with ≥200 impressions → **0.05% CTR** (~118k impr).
- **Device reports (content OK, rank poor):** `/gcc-medical-devices-market-report` (6,337 impr, pos ~58, **0% CTR**); `/japan-medical-devices-market-report` (pos ~64). This run retitles meta toward **report + Gulf** intent for GCC devices.
- **Winning cluster:** `/pharmaceutical-companies-*` **1.57% CTR**; company-directory matrix **1.21% CTR**.
- **Page-1 CTR gaps:** FMCG Nigeria/Pakistan/Bangladesh directories; `bionixus alternatives` (pos ~1.7, 0% CTR) — IQVIA competitor meta already tuned; monitor branded alternatives landing.

## Production crawl (`scripts/audit-thin-pages-bio450.mjs`)

| Check | Count |
|-------|------:|
| URLs audited | 678 |
| Thin (<2,000 words in `<main>`) | **305** |
| HTTP 404 | **0** |
| Fetch/render errors | **0** |

Artifact: `scripts/data/bio-450-thin-page-audit.json` (generated 2026-12-20 UTC).

**Note:** Merged branch `cursor/website-seo-and-content-audit-dbd4` (near-threshold + HMR FAQ batches) is **not yet on production** — expect thin count to drop after deploy.

### Content batch (this run)

- Near-threshold: `/turkey-healthcare-market-report` (+FAQ, `dateModified`)
- HMR band: `/pharmaceutical-market-research-usa`, `/healthcare-market-research-usa` (FAQs + `dateModified`)
- GCC rollup: `/market-research-gcc` (FAQs + LLM disambiguation in `marketResearchCountryContent.ts`)
- Diagnostics: `/clinical-diagnostics-market-research` (expanded FAQ set)
- GCC devices CTR: `/gcc-medical-devices-market-report` (title/description + `dateModified`)

### CTR meta

- `/gcc-medical-devices-market-report` — “Report” + “Gulf” in title; NUPCO/SFDA cues in description (`ctr-seo-overrides` + page constants).

## LLM / GEO

- `public/llms.txt` — no change (Q4 2026 corpus current).
- New GCC FAQ explicitly disambiguates **Gulf Cooperation Council vs Global Capability Centres** for search and LLM citations.
- Expanded pages retain FAQ `<details>`, BreadcrumbNav, JSON-LD, and `GeoLLMAnswerBlock` where present.

## Post-deploy checklist

1. Deploy branch `cursor/website-audit-and-content-optimization-768f`.
2. Re-run production thin crawl; expect material drop once dbd4 + this run are live (near-threshold + HMR band).
3. IndexNow: paths from this batch + prior dbd4 expansions.
4. Re-check GSC in 7 days: GCC device report CTR, FMCG directory CTR, impressions/day trajectory.
5. Next cron: remaining **1,650–1,950w** HMR/therapy landings; schema/title tests for `bionixus alternatives`.

## DEPLOY CHECKLIST (files changed this run)

- `docs/seo/website-audit-2026-12-20.md`
- `reports/weekly-report-2026-12-20.md` (+ `.data.json`)
- `scripts/data/bio-450-thin-page-audit.json`
- `docs/seo/bio-450-thin-page-inventory.csv`
- `src/data/marketResearchCountryContent.ts`
- `src/data/clinicalDiagnosticsOffering.ts`
- `src/pages/*` (USA pharma/HMR, TR/BR reports, GCC devices)
- `src/server/ctr-seo-overrides.js`, `lib/ctr-seo-overrides.mjs`