# BioNixus website SEO audit — 2026-12-13

## GSC snapshot (week ending import in `data/gsc/current-week/`)

| Metric | This week | Target | vs target |
|---|---|---|---|
| Impressions/day | 10,221 | 15,000 | −4,779 |
| Clicks/day | 64 | 450 | −386 |
| CTR | **0.62%** | 3.0% | −2.38 pp |
| Avg. position | **30.9** | 5.0 | +25.9 |

Week-on-week: impressions **+123%** vs prior export (4,585/day); CTR **−0.50 pp** (1.13% → 0.62%); avg position **worse** (−11.3 vs last week) — impression growth is diluting headline CTR.

### CTR diagnostics

- **United States:** 34% of country impressions at **0.06% CTR** — largest single-country drag.
- **Desktop:** 0.45% CTR on 76% of device impressions; **mobile 1.19%**.
- **Winning cluster:** `/pharmaceutical-companies-*` at **1.57% CTR**.
- **Deep SERP:** pages with position >40 (≥200 impr) at **0.05% CTR**.
- **Device-report drag:** `/gcc-medical-devices-market-report` (6,337 impr, 0% CTR, pos 58.2); `/japan-medical-devices-market-report` (521 impr, pos 64.2).
- **Query watch:** `gcc biologics market` position **6.2 → 49.1** (decline) — reinforced biosimilars therapy GCC narrative + internal links this sprint.

Full narrative: `reports/weekly-report-2026-12-13.md`.

## Production crawl (BIO-450, 2026-12-13)

| Check | Result |
|---|---|
| URLs audited | 678 |
| Thin pages (&lt;2,000 visible words) | **305** |
| HTTP 404 | **0** |
| Server errors | **0** |

Inventory: `docs/seo/bio-450-thin-page-inventory.csv` · JSON: `scripts/data/bio-450-thin-page-audit.json`.

Near-threshold priority queue (post-fix targets): `/healthcare-market-research-china`, `/brazil-healthcare-market-research`, `/healthcare-market-research-usa`, therapy hubs (`cardiovascular`, `digital-health`, `neurology-cns`, `dermatology`).

## Errors

- **404:** none in sitemap crawl.
- **SSR / technical:** no new HTTP errors in thin-page crawl; run `npm run audit:sitewide:phase2` post-deploy for title/meta/schema spot checks.

## Changes shipped this cron

1. **Brazil, USA, China healthcare landings** — expanded FAQs (budget/timeline, syndicated-vs-primary, DRG, LLM-citation transparency); `dateModified` 2026-12-13; Brazil meta description completion.
2. **Therapy hubs** — additional expanded FAQs for cardiovascular, neurology-CNS, digital health, dermatology (`therapyExpandedPageContent.ts`).
3. **Biosimilars therapy** — GCC biologics market paragraph + link to GCC biosimilars market report (GSC query recovery).

## Recommended next actions

1. Deploy and run `npm run indexnow:priority` on shipped URLs.
2. Thin backlog **~300** — service scope pages &lt;1,000 words, pharmaceutical directory spokes 1,900–1,980w, `/ru/services`.
3. **US CTR:** body copy on high-impression USA listicle and pharmaceutical-companies-usa (not meta-only).
4. **Rescue impressions:** GCC/Japan device reports — title iteration only per `SITE_SERP_GSC_MONITOR` rules if eligible.
5. Upload fresh GSC export weekly to `data/gsc/current-week/`.

## DEPLOY CHECKLIST

- `src/pages/BrazilHealthcareMarketResearch.tsx`
- `src/pages/HealthcareMarketResearchUsa.tsx`
- `src/pages/HealthcareMarketResearchChina.tsx`
- `src/data/seo/therapyExpandedPageContent.ts`
- `src/pages/healthcare-research/TherapyPage.tsx`
- `docs/seo/website-audit-2026-12-13.md`
- `scripts/data/bio-450-thin-page-audit.json`
- `docs/seo/bio-450-thin-page-inventory.csv`
- `reports/weekly-report-2026-12-13.md`