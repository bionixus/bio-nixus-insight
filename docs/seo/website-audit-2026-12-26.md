# Website SEO audit — 2026-12-26

**Branch:** `cursor/website-seo-and-content-audit-73b4`  
**Production crawl:** `SITE_AUDIT_BASE_URL=https://www.bionixus.com node scripts/audit-thin-pages-bio450.mjs` @ 2026-12-26T04:04Z  
**GSC report:** `reports/weekly-report-2026-12-26.md`

## Executive summary

| Metric | Value | Notes |
|--------|-------|--------|
| URLs audited | 678 | Live |
| Thin pages (<2,000 words) | **305** | Same count as 2026-12-25 pre-deploy backlog |
| 404 errors | **0** | — |
| Fetch errors | **0** | SSR healthy |

## GSC (7d ending export in `data/gsc/current-week/`)

| Metric | This week | Target |
|--------|-----------|--------|
| Impressions/day | 10,221 | 15,000 |
| Clicks/day | 64 | 450 |
| CTR | 0.62% | 3.0% |
| Avg position | 30.9 | 5.0 |

**CTR drag slices:** United States 0.06% CTR (34% impressions); `/gcc-medical-devices-market-report` 6,337 impr @ pos 58.2, 0% CTR; page-1 queries `bionixus alternatives` (pos 1.7, 0% CTR), `fmcg` cluster under 1.5% CTR.

**Winning cluster:** `pharmaceutical-companies-*` 1.57% CTR @ scale.

## Fixes applied (this run)

### Near-threshold thin pages (FAQ / SSR prose, +50–120 words each)

- `/turkey-healthcare-market-report` — city hospitals & digital health FAQ
- `/brazil-healthcare-market-report` — CMED / CONITEC 2026 FAQ
- `/ru/services` — 152-ФЗ / cross-border data FAQ
- `/healthcare-market-research-italy` — Lombardia / Lazio SSR FAQ
- `/healthcare-market-research-new-zealand` — PHARMAC nine factors FAQ
- `/germany-medical-devices-market-report` — NUB / DRG 2026 FAQ
- `/india-healthcare-market-report` — state tender / PMRDA FAQ
- `/uae-pharmaceutical-market-research` — EDE / emirate formulary FAQ
- `/pt/insights/top-empresas-pesquisa-mercado-brasil-2026` — LGPD FAQ
- `/es/insights/top-empresas-investigacion-mercado-argentina-2026` — ANMAT / obras sociales FAQ

### CTR / LLM snippet

- `src/server/ctr-seo-overrides.js` — `/iqvia-alternative`, `/gcc-medical-devices-market-report`, `/fmcg-companies-pakistan`
- `public/conf/iqvia-alternative.html` — matched title/meta for static IQVIA page
- `server.js` — 301 `/bionixus-alternatives` → `/iqvia-alternative`

## Remaining backlog

1. **~295 thin pages** after deploy verification — prioritise HMR country/therapy gaps >500 words and GSC pages with ≥200 impressions below pos 25.
2. **US CTR structural** (0.06%) — locale/hub titles; not addressed in this pass.
3. **GCC/Japan device reports** — above 2,000 words but deep SERP; needs internal links + query-specific FAQs + IndexNow after meta refresh.

## Post-deploy checklist

- [ ] Deploy branch
- [ ] Re-run `node scripts/audit-thin-pages-bio450.mjs` — expect ≥10 near-threshold URLs cleared
- [ ] `npm run indexnow:batch` for changed URLs
- [ ] GSC URL Inspection on `/iqvia-alternative`, `/gcc-medical-devices-market-report`, `/fmcg-companies-pakistan`

## DEPLOY CHECKLIST (files changed)

- `src/pages/TurkeyHealthcareMarketReport.tsx`
- `src/pages/BrazilHealthcareMarketReport.tsx`
- `src/pages/HealthcareMarketResearchItaly.tsx`
- `src/pages/HealthcareMarketResearchNewZealand.tsx`
- `src/pages/GermanyMedicalDevicesMarketReport.tsx`
- `src/pages/IndiaHealthcareMarketReport.tsx`
- `src/pages/UaePharmaceuticalMarketResearch.tsx`
- `src/pages/PtTopEmpresasPesquisaMercadoBrasil2026.tsx`
- `src/pages/EsTopMarketResearchCompaniesArgentina2026.tsx`
- `src/data/servicesHubContent.ru.ts`
- `src/server/ctr-seo-overrides.js`
- `public/conf/iqvia-alternative.html`
- `server.js`
- `reports/weekly-report-2026-12-26.md`
- `docs/seo/website-audit-2026-12-26.md`