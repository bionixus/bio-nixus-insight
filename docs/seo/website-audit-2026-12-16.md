# BioNixus Website SEO Audit — 2026-12-16

**Automation:** Daily cron (website content & ranking)  
**GSC weekly report:** `reports/weekly-report-2026-12-16.md` (`data/gsc/current-week/`)  
**Production crawl:** `node scripts/audit-thin-pages-bio450.mjs` @ 2026-12-16T04:03Z

---

## Executive summary

| Metric | Value | Δ vs prior run (2026-12-15) |
|--------|------:|----------------------------|
| Impressions/day | **10,221** | flat |
| Clicks/day | **64** | flat |
| CTR | **0.62%** | flat (−2.38pp vs 3% target) |
| Avg. position | **30.9** | flat |
| Live pages audited | **678** | — |
| Thin pages (&lt;2,000 words) | **305** | flat |
| 404 errors | **0** | — |
| Server crawl errors | **0** | — |

**Actions in this run:** Refreshed GSC weekly report; production thin-page crawl; shipped cherry-picked 2026-12-14/15 FAQ batch (therapy + HMR near-threshold); expanded **Germany**, **India**, and **Turkey** medical device market reports with regulator-accurate FAQs (SSR + JSON-LD); sitemap `lastmod` for those URLs.

---

## Google Search Console — impressions & CTR

| Metric | This week | Target | vs last week |
|--------|----------:|-------:|-------------:|
| Impressions/day | 10,221 | 15,000 | +5,636 |
| Clicks/day | 64 | 450 | +12 |
| CTR | 0.62% | 3.0% | −0.50pp |
| Avg. position | 30.9 | 5.0 | −11.3 (worse) |

### Structural CTR drag

- **United States:** 34% of impressions @ **0.06% CTR**.
- **Deep SERP:** Position &gt;40 pages with ≥200 impressions: **0.05% CTR** on ~118k impressions.
- **Device reports (high impr, deep rank):** `/gcc-medical-devices-market-report` (6,337 impr, 0% CTR, pos ~58); `/japan-medical-devices-market-report` (521 impr, pos ~64). Both already ≥2,000 SSR words — priority is **ranking** (internal links, query intent), not word count.
- **Winning cluster:** `/pharmaceutical-companies-*` at **1.57% CTR**.

### Query alerts

| Query / topic | Note |
|---------------|------|
| gcc biologics market | Pos collapse 6.2 → 49.1 — monitor GCC hub / therapy cross-links |
| bionixus alternatives | Pos ~1.7 @ **0% CTR** — homepage meta mentions alternatives (title frozen) |
| china medical device market access | Pos 9.2 → 62.1 — watch China access spokes |

---

## Production crawl — thin pages & errors

- **305** service/landing URLs below 2,000 SSR-visible words.
- **0** sitemap URLs returning 404.
- **0** fetch errors.

### Addressed this run (medical device reports)

| Path | Prior words | Gap | Action |
|------|------------:|----:|--------|
| `/germany-medical-devices-market-report` | 1,933 | 67 | +2 MDR / hospital-group FAQs |
| `/india-medical-devices-market-report` | 1,696 | 304 | +3 Ayushman Bharat / CDSCO / parks FAQs |
| `/turkey-medical-devices-market-report` | 1,692 | 308 | +3 FAQs + executive prose (verified 2,000w SSR local) |

### Next thin batch (unchanged backlog)

- Remaining **~300** thin URLs — prioritise HMR spokes 1,650–1,950 words and `/healthcare-market-research/therapy/*` via `therapyExpandedPageContent.ts`.
- **No 404 content writes required** this run.

---

## LLM / chat visibility

- FAQ expansions use `<details>`/`<summary>` via `FAQSection` and FAQPage JSON-LD on touched reports.
- Homepage description names **BioNixus alternatives** for branded query match without changing frozen title.

---

## Deploy checklist

- [ ] `npm run build` (prebuild refreshes sitemap)
- [ ] IndexNow: `/germany-medical-devices-market-report`, `/india-medical-devices-market-report`, `/turkey-medical-devices-market-report`
- [ ] Post-deploy: re-run `audit-thin-pages-bio450.mjs` — expect thin count **303** if thresholds cleared