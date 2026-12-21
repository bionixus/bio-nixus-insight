# Website SEO & content audit — 2026-12-21

**Automation:** daily cron · **Report:** `reports/weekly-report-2026-12-21.md`

## Google Search Console (performance)

| Metric | This week | Target | Gap |
|--------|-----------|--------|-----|
| Impressions/day | 10,221 | 15,000 | −4,779 |
| Clicks/day | 64 | 450 | −387 |
| CTR | 0.62% | 3.0% | −2.38 pp |
| Avg. position | 30.9 | 5.0 | +25.9 |

**Note:** `data/gsc/current-week/` was not rotated since the 2026-12-11 export — refresh CSVs on Monday for a true week-over-week delta.

### CTR structural drag

- **United States:** 34% of impressions at **0.06% CTR** — directory/FMCG head terms rank page 1 with wrong intent; keep healthcare CTAs in snippets.
- **Desktop:** 76% of impressions, **0.45% CTR** vs mobile **1.19%**.
- **Deep SERP:** pages with position &gt;40 and ≥200 impressions contribute **0.05% CTR** on 118k impressions — prioritize title/meta and content depth on high-impression URLs.
- **Device reports:** `/gcc-medical-devices-market-report` (6,337 impr, pos ~58, 0% CTR) and `/japan-medical-devices-market-report` (521 impr, pos ~64) still dilute mix despite **≥3,500 words** each — focus on CTR snippets and indexation, not word count.

### Winning / fix clusters

| Cluster | Signal | Action |
|---------|--------|--------|
| `/pharmaceutical-companies-*` | 1.57% CTR, pos 6–12 | Maintain; internal link from thin HMR pages |
| FMCG directory pages | Page-1 impressions, &lt;1% CTR | Tighten titles; avoid implying consumer job listings |
| `iqvia competitors` / `companies like iqvia` | Page 1, low CTR | `/iqvia-alternative` title + meta refreshed 2026-12-21 |
| `bionixus alternatives` | pos 1.7, 0% CTR | 301 `/bionixus-alternatives` → `/iqvia-alternative` |
| USA healthcare MR | High impr, pos ~37 | Expand `/healthcare-market-research-usa` + pharma USA pages |

## Production crawl (thin pages, errors, 404)

**Run:** `node scripts/audit-thin-pages-bio450.mjs` · **Base:** https://www.bionixus.com · **Threshold:** 2,000 words in `<main>`

| Metric | 2026-12-21 | Prior (2026-09-28) |
|--------|------------|---------------------|
| URLs audited | 678 | 657 |
| Thin (&lt;2,000w) | **305** | 347 |
| 404 | **0** | 0 |
| Errors | **0** | 0 |
| HMR cluster thin | 27 | 29 |

**Artifact:** `scripts/data/bio-450-thin-page-audit.json`, `docs/seo/bio-450-thin-page-inventory.csv`

## Changes shipped this run (2026-12-21)

1. **Content ≥2,000w push:** USA healthcare MR, US pharma MR, GCC hub copy, clinical diagnostics FAQs, Turkey/Brazil healthcare report cross-links.
2. **CTR / cannibalization:** IQVIA alternative meta; redirects for `bionixus-alternatives` and `bionixus-alternative`.
3. **Sitemap `lastmod`:** updated for touched URLs in `scripts/generate-sitemap.mjs`.
4. **Weekly report:** regenerated `reports/weekly-report-2026-12-21.md`.

## LLM / chat visibility

- `public/llms.txt` already lists GCC hub, IQVIA alternative, USA listicles — no structural gap.
- **GeoLLMAnswerBlock** present on USA HMR; expanded buyer-brief section adds citeable plain-language positioning for AI crawlers.
- **Post-deploy:** IndexNow / GSC URL inspection for modified paths (see checklist below).

## Remaining queue (next cron)

1. **P2 near-threshold (gap &lt;50w):** e.g. `/turkey-healthcare-market-report`, `/brazil-healthcare-market-report`, `/ru/services` — batch top-up.
2. **HMR 1,650–1,950w band:** 27 URLs — continue BIO-451 expansion order from `bio-450-thin-page-research-briefs.md`.
3. **GSC data hygiene:** rotate `current-week/` / `previous-week/` CSV exports every Monday.
4. **FMCG snippet tests:** page-1 queries with &lt;1% CTR — title length and intent alignment.
5. **Build guard:** if `npm run build` fails sitemap shrink check, reconcile dynamic routes before merge.

## DEPLOY CHECKLIST

- [ ] `server.js` — IQVIA alias redirects
- [ ] `src/routes.tsx` — client-side redirects
- [ ] `src/server/ctr-seo-overrides.js` — `/iqvia-alternative` description
- [ ] `src/data/marketResearchCountryContent.ts` — GCC body
- [ ] `src/pages/HealthcareMarketResearchUsa.tsx`
- [ ] `src/pages/UsaPharmaceuticalMarketResearch.tsx`
- [ ] `src/data/clinicalDiagnosticsOffering.ts`
- [ ] `src/pages/TurkeyHealthcareMarketReport.tsx`
- [ ] `src/pages/BrazilHealthcareMarketReport.tsx`
- [ ] `scripts/generate-sitemap.mjs` → run build to refresh `public/sitemap.xml`
- [ ] IndexNow / GSC inspect: `/market-research-gcc`, `/healthcare-market-research-usa`, `/pharmaceutical-market-research-usa`, `/clinical-diagnostics-market-research`, `/iqvia-alternative`