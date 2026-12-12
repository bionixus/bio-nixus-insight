# Website SEO audit — 2026-12-12 (cron)

## GSC performance (7-day export in `data/gsc/current-week/`)

| Metric | This week | Target | vs last week (2026-12-11) |
|---|---|---|---|
| Impressions/day | 10,221 | 15,000 | +5,636/day (+123%) |
| Clicks/day | 64 | 450 | +12/day |
| CTR | 0.62% | 3.0% | −0.50 pp (mix shift: more impressions at deep ranks) |
| Avg. position | 30.9 | 5.0 | −11.3 (worse average; more URLs in index with weak ranks) |

**Diagnosis:** Impressions scaled sharply while CTR fell — typical when new directory pages enter the index. USA remains the largest CTR drag (34% of impressions @ 0.06% CTR). Winning cluster: `/pharmaceutical-companies-*` @ 1.57% CTR. Problem buckets: `/gcc-medical-devices-market-report` (0% CTR, pos ~58), insights listicles @ 0.30% CTR.

Full scorecard: `reports/weekly-report-2026-12-12.md`.

## Production crawl

| Check | Result |
|---|---|
| URLs audited (bio-450) | 678 live |
| Thin (&lt;2,000 words) | 305 |
| 404 / errors | **0** |
| Thin incl. insights (bio-448) | 472 |

## Shipped this run (pending deploy)

| URL | Action |
|---|---|
| `/about` | Services summary + 8-question FAQ with FAQPage JSON-LD |
| `/healthcare-market-statistics` | +3 benchmark stats, 6-question FAQ, `dateModified` 2026-12-12 |
| `/brazil-healthcare-market-report` | +CMED FAQ, `dateModified` |
| `/turkey-healthcare-market-report` | +FX/SUT FAQ, `dateModified` |
| `/medical-device-companies-spain` | Field-note expansion (crosses 2k word threshold) |
| `/insights/top-market-research-companies-qatar-2026` | Landscape paragraph + `dateModified` |

## LLM / AI search

- FAQ blocks use native `<details>/<summary>` (SSR-visible).
- About and statistics pages now expose cite-friendly Q&A aligned to “who is BioNixus” and “healthcare market statistics source” intents.
- Prioritize: money queries still underperforming (`companies like iqvia`, `healthcare market research companies`, `heor consulting`) — see `lib/ctr-seo-overrides.mjs` and frozen titles in GSC monitor.

## Post-deploy checklist

1. `npm run build` → deploy → re-curl word counts on URLs above.
2. IndexNow batch: about, healthcare-market-statistics, brazil/turkey reports, spain devices, qatar listicle.
3. Monitor USA CTR slice; consider title tests only on pages with pos ≤15 and CTR &lt;2% (`SITE_SERP_GSC_MONITOR.iterateTitleIf`).
4. Next thin batch: near-threshold HMR country hubs (`/healthcare-market-research-usa`, `/brazil-healthcare-market-research`, therapy subpages).