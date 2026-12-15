# BioNixus Website SEO Audit — 2026-12-15

**Automation:** Daily cron (website content & ranking)  
**GSC weekly report:** `reports/weekly-report-2026-12-15.md` (`data/gsc/current-week/`)  
**Production crawl:** `node scripts/audit-thin-pages-bio450.mjs` @ 2026-12-15T04:02Z

---

## Executive summary

| Metric | Value | Δ vs prior run (2026-12-14) |
|--------|------:|----------------------------|
| Impressions/day | **10,221** | flat |
| Clicks/day | **64** | flat |
| CTR | **0.62%** | flat (−2.38pp vs 3% target) |
| Avg. position | **30.9** | flat (still −11.3 vs prior week in report) |
| Live pages audited | **678** | +21 vs crawl snapshot in repo |
| Thin pages (&lt;2,000 words) | **305** | flat |
| 404 errors | **0** | — |
| Server crawl errors | **0** | — |

**Actions in this run:** Refreshed weekly GSC report; production thin-page crawl; cherry-picked 2026-12-14 FAQ expansion batch onto release branch; expanded Italy, New Zealand, UAE pharmaceutical BOFU, Turkey/Brazil healthcare market reports (near-threshold); homepage meta description mentions **BioNixus alternatives** (title frozen).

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
- **Device reports:** `/gcc-medical-devices-market-report` (6,337 impr, 0% CTR, pos ~58); `/japan-medical-devices-market-report` (521 impr, pos ~64).
- **Winning cluster:** `/pharmaceutical-companies-*` at **1.57% CTR**.

### Query alerts

| Query / topic | Note |
|---------------|------|
| gcc biologics market | Pos collapse 6.2 → 49.1 — monitor after GCC hub FAQ deploy |
| bionixus alternatives | Pos ~1.7 @ **0% CTR** — homepage meta description updated (title frozen) |
| iqvia competitors / alternatives | `/iqvia-alternative` CTR override maintained |

---

## Production crawl — thin pages & errors

- **305** service/landing URLs below 2,000 SSR-visible words.
- **0** sitemap URLs returning 404.
- **0** fetch errors.

### Near-threshold — addressed this run

| Path | Prior words | Gap | Action |
|------|------------:|----:|--------|
| `/healthcare-market-research-italy` | 1,956 | 44 | +2 FAQs |
| `/healthcare-market-research-new-zealand` | 1,934 | 66 | +2 FAQs |
| `/uae-pharmaceutical-market-research` | 1,938 | 62 | +2 FAQs (EDE + UPP) |
| `/turkey-healthcare-market-report` | 1,973 | 27 | +1 FAQ; `dateModified` 2026-12-15 |
| `/brazil-healthcare-market-report` | 1,970 | 30 | +1 FAQ; `dateModified` 2026-12-15 |

### Next batch (post-deploy verify)

- Germany / India device reports (~67–74 word gap)
- `/healthcare-market-research-usa` and therapy pages from 2026-12-14 batch (local SSR word count)
- GCC + Japan **medical devices** market reports (impression volume; larger content gap)

---

## LLM / chat retrieval

- FAQ blocks use `<details>`/`<summary>` with `FAQPage` JSON-LD on expanded pages.
- `public/llms.txt` unchanged; buyer pages listed in **Buyer and agent pages** section remain citation targets.

---

## Deploy checklist

- [ ] `npm run build` + SSR smoke on expanded paths
- [ ] Production curl word-count verify (Italy, NZ, UAE pharma, Turkey, Brazil reports)
- [ ] IndexNow batch for modified URLs
- [ ] Re-crawl `audit-thin-pages-bio450.mjs` after deploy

**Files changed (this run):** see git commit on branch `cursor/website-seo-and-content-audit-e2b3`.