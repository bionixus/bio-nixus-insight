# BioNixus website SEO audit — 2026-12-02

**Automation:** Daily cron (`website-content-and-ranking`)  
**GSC week:** `data/gsc/current-week/` (report: `reports/weekly-report-2026-12-02.md`)

## GSC snapshot

| Metric | This week | Target | vs last week |
|---|---|---|---|
| Impressions/day | 4,585 | 15,000 | +137 |
| Clicks/day | 52 | 450 | +18 |
| CTR | **1.13%** | 3.0% | +0.37 pp |
| Avg. position | **19.5** | 5.0 | ▲ +6.3 |

**CTR diagnostics**

- **United States:** 34.9% of impressions, **0.12% CTR** — still the largest drag.
- **Mobile:** 2.63% CTR vs desktop 0.74%.
- **Winning cluster:** `/pharmaceutical-companies-*` at **2.21% CTR**.
- **Page-1 CTR gap:** `companies like iqvia` (pos 3.1, 0% CTR), `looking for something better than iqvia` (pos 4.3, 0% CTR) — title/meta iteration on `/iqvia-alternative`.

## Production crawl (BIO-450 pre-deploy)

| Check | Result |
|---|---|
| URLs audited | 678 |
| Thin pages (<2,000 words) | **305** |
| HTTP 404 | **0** |
| Server errors | **0** |
| HMR thin cluster | 27 `/healthcare-market-research*` URLs |

Near-threshold P0 (gap <120w): Turkey/Brazil reports, Italy/NZ hubs, Germany/UK device reports, USA/China hubs, cardio therapy.

## Changes shipped this run

1. **CTR / LLM — `/iqvia-alternative`** — title and meta aligned to “companies like IQVIA” global intent (`lib/ctr-seo-overrides.mjs`, mirror, static conf HTML, JSON-LD `dateModified`).
2. **Italy hub** — connected diagnostics section + FAQ (targets portable diagnostic / connectivity queries).
3. **New Zealand hub** — PHARMAC connected-device FAQ.
4. **Germany / UK MedTech** — depth in `developedMarketMedtechPages.ts` + Germany device FAQ.
5. **Turkey / Brazil reports** — diabetes / ANVISA-CONITEC FAQs + executive copy for GSC therapy queries.
6. **UK medical devices report** — connectivity executive copy, FAQ, and related-intelligence links.
7. **Cardiovascular therapy** — extra FAQ + LLM-visible summary in therapy reference content.

## Recommended next actions

1. Deploy; re-run `node scripts/audit-thin-pages-bio450.mjs` on production for the eight URLs above.
2. `npm run indexnow:priority` for Italy, NZ, Germany/UK devices, Turkey, Brazil, iqvia-alternative, cardio therapy.
3. Monitor IQVIA comparison query CTR 14d.
4. Thin backlog **~300** — next batch: `/healthcare-market-research-usa`, `/healthcare-market-research-china`, `/uae-pharmaceutical-market-research`, locale `/ru/services`.

## DEPLOY CHECKLIST

- `docs/seo/website-audit-2026-12-02.md`
- `reports/weekly-report-2026-12-02.md`
- `scripts/data/bio-450-thin-page-audit.json`
- `docs/seo/bio-450-thin-page-inventory.csv`
- `lib/ctr-seo-overrides.mjs`
- `src/server/ctr-seo-overrides.js`
- `public/conf/iqvia-alternative.html`
- `src/pages/HealthcareMarketResearchItaly.tsx`
- `src/pages/HealthcareMarketResearchNewZealand.tsx`
- `src/data/developedMarketMedtechPages.ts`
- `src/pages/GermanyMedicalDevicesMarketReport.tsx`
- `src/pages/TurkeyHealthcareMarketReport.tsx`
- `src/pages/BrazilHealthcareMarketReport.tsx`
- `src/pages/UkMedicalDevicesMarketReport.tsx`
- `src/data/seo/therapyExpandedPageContent.ts`
- `src/data/seo/therapyMarketReferenceContent.ts`
- `data/seo/title-freeze.json`