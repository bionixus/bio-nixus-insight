# Website audit — 2026-12-01 (cron)

## GSC scorecard (7-day, `data/gsc/current-week/`)

| Metric | This week | vs prior week | Target |
|--------|-----------|---------------|--------|
| Impressions/day | 4,585 | +137 | 15,000 |
| Clicks/day | 52 | +18 | 450 |
| CTR | 1.13% | +0.37 pp | 3.0% |
| Avg position | 19.5 | +6.3 (closer to #1) | 5.0 |

Full report: `reports/weekly-report-2026-12-01.md`.

### CTR diagnostics (actions)

- **US drag:** 34.9% of impressions @ **0.12% CTR** — desktop-heavy; continue USA hub and listicle work.
- **Winning cluster:** `/pharmaceutical-companies-*` @ **2.21% CTR** — protect titles; expand spokes with impressions.
- **Money queries @ 0% CTR on page 1:** `companies like iqvia` (pos 3.1), `iqvia alternatives` (pos 4.0), `best services for pharmaceutical market access besides iqvia` (pos 4.1) — **title/meta + LLM answer block updated on `/iqvia-alternative`** (2026-12-01).
- **Device reports:** Japan pos improving (~18.6); GCC device report still low volume.

## Production crawl (`audit-thin-pages-bio450.mjs`)

| Check | Count |
|-------|------:|
| URLs audited | 678 |
| HTTP 404 | 0 |
| Fetch errors | 0 |
| Thin (&lt;2000 words) | 305 |

Inventory: `scripts/data/bio-450-thin-page-audit.json`, `docs/seo/bio-450-thin-page-inventory.csv`.

## Content shipped this run (priority thin + LLM)

| URL | Gap (pre) | Change |
|-----|----------:|--------|
| `/turkey-healthcare-market-report` | 27 | SGK e-reçete / biosimilar FAQ; `dateModified` |
| `/brazil-healthcare-market-report` | 30 | Farmácia Popular / injunction access FAQ |
| `/healthcare-market-research-china` | 92 | NRDL/VBP calendar + medtech DRG FAQs |
| `/healthcare-market-research-usa` | 201 | Medicare Part D / IRA FAQ |
| `/healthcare-market-research/therapy/cardiovascular` | 107 | Pathway section + 2 FAQs |
| `/iqvia-alternative` | n/a (thick) | Comparison-intent title, meta, H1, answer block for chat/LLM |

## Post-deploy checklist

1. Re-run thin audit on the six URLs above (expect ≥2000 words).
2. IndexNow: turkey/brazil healthcare reports, China/USA hubs, cardiovascular therapy, iqvia-alternative.
3. Monitor IQVIA-comparison query CTR for 14 days before further title tests.
4. Next thin batch: near-threshold reports (Germany/UK devices), `/healthcare-market-research-italy`, GCC hub.

## DEPLOY CHECKLIST (files changed)

- `src/pages/TurkeyHealthcareMarketReport.tsx`
- `src/pages/BrazilHealthcareMarketReport.tsx`
- `src/pages/HealthcareMarketResearchChina.tsx`
- `src/pages/HealthcareMarketResearchUsa.tsx`
- `src/pages/healthcare-research/TherapyPage.tsx`
- `lib/ctr-seo-overrides.mjs`
- `src/server/ctr-seo-overrides.js`
- `data/seo/title-freeze.json`
- `public/conf/iqvia-alternative.html`
- `src/lib/seo/__tests__/gsc-oct-2026-buyer-ctr.test.ts`
- `docs/seo/website-audit-2026-12-01.md`
- `reports/weekly-report-2026-12-01.md` (from `npm run report:weekly`)