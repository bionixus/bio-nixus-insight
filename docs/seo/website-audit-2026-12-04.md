# BioNixus Website SEO Audit — 2026-12-04

**Automation:** Daily cron (website content and ranking)  
**GSC baseline:** `reports/weekly-report-2026-12-04.md` (current-week export)  
**Production crawl:** `node scripts/audit-thin-pages-bio450.mjs` @ 2026-12-04T04:04Z (pre-deploy)

---

## Executive summary

| Metric | Value | Δ vs 2026-12-03 (memory) |
|--------|------:|--------------------------|
| Impressions/day | **4,585** | +137 |
| Clicks/day | **52** | +19 |
| CTR | **1.13%** | +0.38pp |
| Avg. position | **19.5** | +6.3 (closer to #1) |
| Live pages audited | **678** | +0 |
| Thin pages (&lt;2,000 words) | **305** | unchanged pre-deploy |
| 404 errors | **0** | — |
| Server errors | **0** | — |

**Actions delivered this run:** refreshed GSC weekly report; near-threshold content expansion (Turkey, Brazil, Italy market intelligence; Italy/NZ hub FAQs; RU services FAQs); IQVIA comparison-cluster title/meta refresh; `dateModified` on Turkey and Brazil healthcare reports.

---

## Google Search Console — impressions & CTR

### Site vs targets (7-day rolling)

| Metric | This week | Target | Gap |
|--------|----------:|-------:|-----|
| Impressions/day | 4,585 | 15,000 | −10,415 |
| Clicks/day | 52 | 450 | −398 |
| CTR | 1.13% | 3.0% | −1.87pp |
| Avg. position | 19.5 | 5.0 | +14.5 |

### Structural CTR drag (unchanged priorities)

- **United States:** 34.9% of impressions @ **0.12% CTR** — desktop-heavy mix (80% impr @ 0.74% CTR).
- **Deep SERP pages (pos &gt;40, ≥200 impr):** **0.16% CTR** on 27,726 impressions.
- **Japan + GCC device reports:** still dilute headline CTR when included in mixes.
- **Winning cluster:** `/pharmaceutical-companies-*` at **2.21% CTR**, 27,999 impressions.

### IQVIA / competitor-intent queue (page-1, 0% CTR)

| Query | Position | Impressions | Landing | Action this run |
|-------|----------|------------:|---------|---------------|
| companies like iqvia | 3.1 | 64 | `/iqvia-alternative` | **Title + meta** → comparison framing |
| looking for something better than iqvia | 4.3 | 83 | `/iqvia-alternative` | Same |
| iqvia alternatives | 4.0 | 48 | `/iqvia-alternative` | Same |
| best services for pharmaceutical market access besides iqvia | 4.1 | 91 | `/iqvia-alternative` | Same |

### FMCG / Dubai pharma CTR flags (next sprint)

| Query | Position | Impressions | Suggested page | Action |
|-------|----------|------------:|----------------|--------|
| fmcg | 6.4 | 549 | FMCG directory hubs | Title/meta on hub + UAE/KSA FMCG lists |
| pharmaceutical companies in dubai | 6.7 | 148 | `/pharmaceutical-companies-uae` | Snippet test |
| pharma companies in uae | 5.2 | 87 | `/pharmaceutical-companies-uae` | Snippet test |

---

## Production crawl — thin pages & errors

| Check | Result |
|-------|--------|
| 404 | **0** |
| 5xx / crawl errors | **0** |
| Thin service/landing pages | **305** of 678 |

### Near-threshold priority (post-fix target ≥2,000w)

| Path | Pre-deploy words | Gap | Fix in this run |
|------|-----------------:|----:|-----------------|
| `/turkey-healthcare-market-report` | 1,973 | 27 | Market intel hospitals + therapy segments |
| `/brazil-healthcare-market-report` | 1,970 | 30 | Market intel hospitals + therapy segments |
| `/ru/services` | 1,969 | 31 | +2 RU FAQs |
| `/healthcare-market-research-italy` | 1,956 | 44 | +1 SSR FAQ (regional SSR) |
| `/healthcare-market-research-new-zealand` | 1,934 | 66 | +1 SSR FAQ (PHARMAC nine-factor) |

~300 additional thin URLs remain in `docs/seo/bio-450-thin-page-inventory.csv` — continue batch via `scripts/generate-bio450-research-briefs.mjs`.

---

## LLM / chat retrieval

- Standalone reports and country hubs already use **GeoLLMAnswerBlock** + **FAQPage** JSON-LD where implemented.
- This run adds **citable FAQ answers** on Italy (SSR regional access), New Zealand (PHARMAC), and RU services (IQVIA vs fieldwork positioning).
- IQVIA static page remains the canonical comparison document for syndicated-vs-primary positioning.

---

## Post-deploy checklist

1. Re-run `node scripts/audit-thin-pages-bio450.mjs` on production for paths above + `/iqvia-alternative`.
2. IndexNow batch: Turkey, Brazil, Italy, NZ hubs, RU services, iqvia-alternative.
3. Monitor IQVIA cluster CTR 14d (`companies like iqvia`, `iqvia alternatives`).
4. Next thin batch: UK/Turkey **device** reports, therapy spokes, FMCG CTR on `/fmcg-companies-*`.

## DEPLOY CHECKLIST (files changed)

- `reports/weekly-report-2026-12-04.md`, `reports/weekly-report-2026-12-04.data.json`
- `docs/seo/website-audit-2026-12-04.md`
- `src/data/marketIntelligence/mena.ts`, `americas.ts`, `europe.ts`
- `src/pages/TurkeyHealthcareMarketReport.tsx`, `BrazilHealthcareMarketReport.tsx`
- `src/pages/HealthcareMarketResearchItaly.tsx`, `HealthcareMarketResearchNewZealand.tsx`
- `src/data/servicesHubContent.ru.ts`
- `lib/ctr-seo-overrides.mjs`, `src/server/ctr-seo-overrides.js`, `data/seo/title-freeze.json`
- `public/conf/iqvia-alternative.html`
- `scripts/data/bio-450-thin-page-audit.json`, `docs/seo/bio-450-thin-page-inventory.csv` (crawl refresh)