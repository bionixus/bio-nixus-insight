# Money-set baseline, 12 December 2026

Window: Google Search Console, 12 November 2026 through 9 December 2026 (28 days). Property `sc-domain:bionixus.com`. Chart totals are the daily KPI. Page rows do not sum to the chart.

| KPI | This window | September baseline (29 Aug–29 Sep, bot query removed) |
|---|---|---|
| Clicks / day | 63.5 (1,778 clicks) | 51.6 |
| Impressions / day | 10,221 (286,175 impressions) | 4,377 |
| Useful impressions (pages at position ≤ 15) | 3,452 / day (96,645 in 28 days) | — |
| Money-set median position | 15.25 (23 of 25 URLs with impressions) | — |
| Qualified scoping calls | not exported in this environment | ~0–1 form leads / month |

The position KPI is the median of the money set in `data/seo/money-set-baseline-2026-12.json`, not the sitewide average. Day-90 gate is a median of 8 or better. Month-12 target is 3–5. Raw impression 10x (about 44,000/day) stays a month 15–18 goal and only counts if 60% of impressions sit on pages at position 15 or better.

## What this release changed

- Country-first titles on the healthcare listicles whose October freeze had expired on 29 November 2026. Re-frozen for 8 weeks on 12 December 2026. The USA listicle stays on `USA Healthcare Market Research Companies 2026 | BioNixus` because that URL is frozen through 24 December 2026.
- Egypt, UAE, Saudi Arabia, and Kuwait pharmaceutical directories each list at least 40 companies, with `dateModified` 2026-12-12 and “Updated December 2026” in the opening answer. Qatar is not deepened in this release. The 28-day impression read for Egypt starts 12 December 2026.
- Eleven market-report URLs with 0 clicks, under 20 impressions, and position worse than 20 in the prior 90 days are `noindex, follow`. They drop out of the sitemap. URLs with no GSC row stay indexed.

## Blocked in this environment

`HIGHLEVEL_API_KEY`, `GHL_API_KEY`, `INDEXNOW_KEY`, and Bing Webmaster credentials are not in the process environment. `npm run leads:export` and `npm run indexnow:priority` were not run. Bing sitemap submit stays a manual step in Bing Webmaster Tools. See `data/bing/README.md`.
