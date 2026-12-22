# BioNixus Website SEO Audit — 2026-12-17

**Automation:** Daily cron (website content & ranking)  
**GSC weekly report:** `reports/weekly-report-2026-12-17.md` (`data/gsc/current-week/`)  
**Production crawl (pre-deploy baseline):** `node scripts/audit-thin-pages-bio450.mjs` @ 2026-12-17T04:01Z — **305** thin, **0** 404, **0** errors

---

## Executive summary

| Metric | Value | Note |
|--------|------:|------|
| Impressions/day | **10,221** | vs 15,000 target |
| Clicks/day | **64** | vs 450 target |
| CTR | **0.62%** | vs 3.0% target; US slice **0.06%** CTR drag |
| Avg. position | **30.9** | Deep-SERP pages dilute headline CTR |
| Thin pages (&lt;2,000 words) | **305** on live prod; **expect ~297** post-deploy of this branch |
| 404 / crawl errors | **0** / **0** | No 404 content writes required |

**This run:** Merged pending daily-audit FAQ batch (therapy, HMR, DE/IN/TR device reports); expanded **Turkey** and **Brazil** healthcare market reports above 2,000 SSR words; CTR overrides for **`/fmcg-companies-pakistan`** (page-1, 0.23% CTR on head query `fmcg`) and **`/pharmaceutical-companies-bangladesh`** (entered top-10 pages by clicks).

---

## Google Search Console — impressions & CTR

See `reports/weekly-report-2026-12-17.md` for full tables.

| Priority | Action |
|----------|--------|
| US CTR | 34% of impressions @ 0.06% — continue buyer-intent title tests on non-frozen directory URLs |
| Device reports | `/gcc-medical-devices-market-report`, `/japan-medical-devices-market-report` — high impressions, pos 58–64; content depth OK; focus internal links + query intent |
| Winning cluster | `/pharmaceutical-companies-*` @ **1.57% CTR** — template for listicle meta |
| Branded | `bionixus alternatives` @ pos ~1.7, 0% CTR — homepage description names alternatives (title frozen) |

---

## Production crawl — thin pages & errors

- **305** URLs below 2,000 SSR-visible words on production (cherry-picked expansions not yet deployed).
- **0** sitemap 404s; **0** fetch errors.

### Shipped in this branch (word-count + LLM)

| Path | Action |
|------|--------|
| `/germany-medical-devices-market-report` | +MDR / hospital-group FAQs |
| `/india-medical-devices-market-report` | +CDSCO / Ayushman Bharat FAQs |
| `/turkey-medical-devices-market-report` | +TİTCK / procurement FAQs |
| `/turkey-healthcare-market-report` | +biosimilar / hospital-group FAQ |
| `/brazil-healthcare-market-report` | +CMED / SUS procurement FAQ |
| HMR near-threshold + therapy slugs | FAQ batch via page components + `therapyExpandedPageContent.ts` |

### CTR (SERP snippet)

| Path | Rationale |
|------|-----------|
| `/fmcg-companies-pakistan` | 1,402 impr/wk; head queries `fmcg` @ pos 7.4, 0.23% CTR |
| `/pharmaceutical-companies-bangladesh` | Top-10 page by clicks; query cluster "top … pharmaceutical … bangladesh" |

---

## LLM / chat visibility

- FAQ blocks use `<details>`/`<summary>` + FAQPage JSON-LD on touched reports.
- `public/llms.txt` unchanged this run; buyer/agent hub links remain current.

---

## Deploy checklist

- [ ] `npm run build` (prebuild refreshes sitemap `lastmod`)
- [ ] IndexNow: device reports + `/turkey-healthcare-market-report` + `/brazil-healthcare-market-report` + CTR URLs above
- [ ] Post-deploy: `node scripts/audit-thin-pages-bio450.mjs` — confirm thin count drop and DE/IN/TR device reports ≥2,000w