# BioNixus website SEO audit — 2026-12-08

**Cron audit** · GSC export week ending 2026-12-08 · Production crawl: `node scripts/audit-thin-pages-bio450.mjs` @ 2026-12-08T04:01Z

## GSC snapshot (vs targets)

| Metric | This week | Target | WoW |
|---|---|---|---|
| Impressions/day | 4,585 | 15,000 | +137 |
| Clicks/day | 52 | 450 | +19 |
| CTR | 1.13% | 3.0% | +0.37 pp |
| Avg. position | 19.5 | 5.0 | +6.3 (improved) |

Full report: `reports/weekly-report-2026-12-08.md`

### CTR / ranking priorities

- **US CTR drag:** 34.9% impressions @ 0.12% CTR — continue US title/meta tests on money pages; expand primary-research copy on `/healthcare-market-research-usa` (LLM answer blocks).
- **Page-1, low CTR:** `companies like iqvia` (pos 3.1, 0% CTR), `looking for something better than iqvia` (pos 4.3) — maintain `/iqvia-alternative` answer-first content; no title freeze breach.
- **Winning cluster:** `/pharmaceutical-companies-*` at 2.21% CTR — protect URL slugs; deepen internal links from thin spokes.
- **Deep SERP dilution:** pages pos >40 with ≥200 impr at 0.16% CTR — continue thin-page programme (305 remaining on production pre-deploy).

## Production crawl (pre-deploy)

| Check | Count |
|---|---|
| URLs audited | 678 |
| Thin (&lt;2,000 words) | **305** |
| 404 in sitemap scope | **0** |
| Fetch errors | **0** |

Inventory: `docs/seo/bio-450-thin-page-inventory.csv`

## Shipped this run (local SSR verified ≥2,000w)

| URL | Production gap | Local SSR |
|---|---|---|
| `/india-medical-devices-market-report` | 304 | ~2,025 |
| `/egypt-medical-devices-market-report` | 257 | ~2,007 |
| `/turkey-healthcare-market-report` | 27 | ~2,086 |
| `/brazil-healthcare-market-report` | 30 | ~2,080 |
| `/germany-medical-devices-market-report` | 67 | ~2,014 |
| `/healthcare-market-research-usa` | 201 | ~2,000 |
| `/healthcare-market-research/therapy/cardiovascular` | 107 | ~2,106 |
| `/healthcare-market-research/therapy/neurology-cns` | 185 | ~2,071 |
| `/healthcare-market-research/therapy/digital-health` | 132 | ~2,022 |
| `/healthcare-market-research/therapy/dermatology` | 302 | ~2,001 |

**LLM / AI visibility:** GeoLLMAnswerBlock + FAQ schema added or refreshed on device reports and USA hub; therapy hubs received citation-oriented premium sections.

## Post-deploy checklist

1. Deploy and re-run `node scripts/audit-thin-pages-bio450.mjs` — expect thin count −10 vs 305.
2. IndexNow priority: India/Egypt device reports, USA hub, four therapy hubs, Turkey/Brazil healthcare reports.
3. Monitor IQVIA-comparison queries + US CTR slice for 14 days.
4. Next thin batch: `/uk-medical-devices-market-report`, `/healthcare-market-research-india`, `/market-research-gcc`, locale `/ru/services`.

## DEPLOY CHECKLIST (files changed)

- `src/pages/IndiaMedicalDevicesMarketReport.tsx`
- `src/pages/EgyptMedicalDevicesMarketReport.tsx`
- `src/pages/TurkeyHealthcareMarketReport.tsx`
- `src/pages/BrazilHealthcareMarketReport.tsx`
- `src/pages/GermanyMedicalDevicesMarketReport.tsx`
- `src/pages/HealthcareMarketResearchUsa.tsx`
- `src/pages/healthcare-research/TherapyPage.tsx`
- `src/components/healthcare-research/TherapyThinPremiumExpansion.tsx`
- `src/data/seo/therapyExpandedPageContent.ts`
- `reports/weekly-report-2026-12-08.md`
- `docs/seo/website-audit-2026-12-08.md`