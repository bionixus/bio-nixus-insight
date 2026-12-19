# BioNixus Website SEO Audit — 2026-12-18

**Automation:** Daily cron (website content & ranking)  
**GSC weekly report:** `reports/weekly-report-2026-12-18.md` (`data/gsc/current-week/`)  
**Production crawl (pre-deploy):** `node scripts/audit-thin-pages-bio450.mjs` @ 2026-12-18T04:03Z — **305** thin, **0** 404, **0** errors

---

## Executive summary

| Metric | Value | Note |
|--------|------:|------|
| Impressions/day | **10,221** | vs 15,000 target (same GSC export week as 12-11) |
| Clicks/day | **64** | vs 450 target |
| CTR | **0.62%** | vs 3.0% target; US slice **0.06%** CTR drag |
| Avg. position | **30.9** | Deep-SERP pages dilute headline CTR |
| Thin pages (&lt;2,000 words) | **305** on live prod; **expect ~297** after prior batch + this run deploy |
| 404 / crawl errors | **0** / **0** | No 404 content writes required |

**This run:** Cherry-picked unmerged daily-audit branch (`4a16be8c`…`994a6984`) onto `cursor/website-seo-and-content-audit-435f`; added FAQs for **`/ru/services`** and **`/pharmaceutical-market-research-qatar`**; local SSR verify confirms near-threshold URLs ≥2,000 words.

---

## Google Search Console — impressions & CTR

See `reports/weekly-report-2026-12-18.md` for full tables.

| Priority | Action |
|----------|--------|
| US CTR | 34% of impressions @ 0.06% — continue buyer-intent title tests on non-frozen directory URLs |
| Device reports | `/gcc-medical-devices-market-report`, `/japan-medical-devices-market-report` — high impressions, pos 58–64; ranking work > word count |
| Winning cluster | `/pharmaceutical-companies-*` @ **1.57% CTR** — template for listicle meta |
| Page-1 low CTR | FMCG head terms (`fmcg`, `fmcg companies`) — overrides shipped on `/fmcg-companies-pakistan` in prior batch |

---

## Production crawl — thin pages & errors

- **305** URLs below 2,000 SSR-visible words on production (merged expansions not yet deployed).
- **0** sitemap 404s; **0** fetch errors.

### Shipped on this branch (word-count + LLM)

| Path | Action |
|------|--------|
| Device reports (DE/IN/TR) | +regulatory / procurement FAQs |
| `/turkey-healthcare-market-report`, `/brazil-healthcare-market-report` | +launch-sequencing FAQs |
| HMR near-threshold + therapy slugs | FAQ batch (Italy, NZ, UAE, USA, China, Bahrain, South Korea, therapy hub) |
| `/ru/services` | +EAEU / multi-market programme FAQs |
| `/pharmaceutical-market-research-qatar` | +HMC procurement / National Health Strategy FAQs |

### Local SSR word count (post-build)

| Path | Words |
|------|------:|
| `/turkey-healthcare-market-report` | 2,128 |
| `/brazil-healthcare-market-report` | 2,124 |
| `/healthcare-market-research-italy` | 2,086 |
| `/ru/services` | 2,108 |
| `/pharmaceutical-market-research-qatar` | 2,066 |
| `/germany-medical-devices-market-report` | 2,116 |
| `/india-medical-devices-market-report` | 2,012 |
| `/turkey-medical-devices-market-report` | 2,000 |

---

## LLM / chat visibility

- FAQ blocks use `<details>`/`<summary>` + FAQPage JSON-LD on touched reports and service pages.
- `public/llms.txt` unchanged; buyer/agent hub links remain current.

---

## Deploy checklist

- [ ] `npm run build` (requires Sanity token in CI for sitemap prebuild; production pipeline has credentials)
- [ ] IndexNow: device reports, TR/BR healthcare reports, `/ru/services`, `/pharmaceutical-market-research-qatar`
- [ ] Post-deploy: `node scripts/audit-thin-pages-bio450.mjs` — confirm thin count drop (~297 target)