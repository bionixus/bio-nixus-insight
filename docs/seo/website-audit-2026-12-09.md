# Website SEO audit — 2026-12-09 (cron)

## GSC headline vs targets

| Metric | This week | Target | WoW |
|---|---|---|---|
| Impressions/day | 4,585 | 15,000 | +137 |
| Clicks/day | 52 | 450 | +19 |
| CTR | 1.13% | 3.0% | +0.37pp |
| Avg. position | 19.5 | 5.0 | +6.3 (improved) |

Source: `reports/weekly-report-2026-12-09.md`

## Production crawl (thin / 404 / errors)

- **Audited:** 939 service/landing URLs (`node scripts/audit-thin-pages-bio448.mjs`)
- **Thin (&lt;2,000 words in `<main>`):** 472
- **404:** 0
- **HTTP errors:** 0
- **Pass ≥2,000w:** 467

Inventory: `docs/seo/bio-448-thin-page-inventory.csv`

## CTR and ranking priorities (actioned this run)

1. **IQVIA comparison cluster** — queries such as `companies like iqvia` (pos ~3, 0% CTR): updated `/iqvia-alternative` title/meta in `src/server/ctr-seo-overrides.js` for comparison intent.
2. **US CTR drag** — 34.9% impressions @ 0.12% CTR; continue desktop snippet tests on winning `/pharmaceutical-companies-*` templates (no URL changes).
3. **Page-1 low CTR** — 50+ queries under 1.5% CTR at positions 3–10; next batch: FMCG directory titles (separate from healthcare silo).

## LLM / chat appearance

- Added `GeoLLMAnswerBlock` on `/uk-medical-devices-market-report`.
- Added `RU_SERVICES_GEO_LLM` on `/ru/services`.
- GCC hub: explicit disambiguation vs Global Capability Centres + expanded FAQs for SFDA reference pricing and NUPCO tenders.

## Thin-page upgrades shipped (this run)

| URL | Pre-crawl words | Change |
|---|---|---|
| `/uk-medical-devices-market-report` | 1,836 | Procurement landscape + GeoLLM + hub link |
| `/healthcare-market-research-india` | 1,714 | Hub link, decision blueprint, +2 FAQs |
| `/market-research-gcc` | 1,756 | +2 FAQs, regulatory/methodology paragraphs |
| `/ru/services` | 1,969 | GeoLLM block + 2 FAQs |

Re-verify post-deploy with production thin audit.

## Remaining backlog (~468 thin)

Prioritise BOFU with GSC impressions: `/healthcare-market-research/*` country hubs still under 2,000w, `/insights/*` listicles (58 thin), legacy `/global-websites/*` (14 thin).

## Deploy checklist

- `src/pages/UkMedicalDevicesMarketReport.tsx`
- `src/pages/HealthcareMarketResearchIndia.tsx`
- `src/data/marketResearchCountryContent.ts`
- `src/data/servicesHubContent.ru.ts`
- `src/data/servicesHubContent.ts`
- `src/server/ctr-seo-overrides.js`
- `docs/seo/bio-448-thin-page-inventory.{json,csv}`
- `reports/weekly-report-2026-12-09.{md,json}`
- `docs/seo/website-audit-2026-12-09.md`