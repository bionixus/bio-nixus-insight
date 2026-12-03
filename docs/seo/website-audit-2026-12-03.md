# Website SEO audit — 2026-12-03 (cron)

## GSC headline (7-day `data/gsc/current-week/`)

| Metric | This week | Target | vs target |
|--------|-----------|--------|-----------|
| Impressions/day | 4,585 | 15,000 | −69% |
| Clicks/day | 52 | 450 | −88% |
| CTR | 1.13% | 3.0% | −1.87pp |
| Avg position | 19.5 | 5.0 | +14.5 |

**WoW:** impressions +137/day, clicks +19/day, CTR +0.37pp, position improved ~6.3 (impression-weighted).

**Structural CTR drags:** US-only slice 0.12% CTR (35% of impressions); deep-rank pages (pos >40, ≥200 impr) 0.16% CTR; desktop 0.74% vs mobile 2.63%.

**Winning cluster:** `/pharmaceutical-companies-*` at 2.21% CTR (619 clicks / week).

## Production crawl (`audit-thin-pages-bio450.mjs`)

| Check | Count |
|-------|------:|
| URLs audited | 678 |
| Thin (&lt;2,000 words) | 305 |
| 404 | 0 |
| Fetch errors | 0 |

Near-threshold priorities (gap ≤ 100): Turkey/Brazil reports, `/ru/services`, Italy/NZ hubs, DE devices report, UAE pharma, China hub, USA hub.

## Actions shipped this run

1. **CTR:** `/iqvia-alternative` title + meta aligned to “companies like iqvia” cluster (static HTML + `ctr-seo-overrides.js`).
2. **Thin-page depth:** New FAQs / answer blocks on 10 priority URLs (Turkey, Brazil, RU services, Italy, NZ, Germany devices, UAE pharma, China, USA healthcare hubs).
3. **`dateModified` / enrichment dates** bumped on edited report hubs where schema tracked stale dates.

## Next cron backlog (~295 thin pages remain)

- Device reports still below 2,000w: UK, Turkey, Egypt, India, Singapore, Kuwait.
- Therapy spokes: cardiovascular, digital health, neurology, dermatology.
- High-impression low-CTR queries: FMCG cluster, Dubai pharma directory phrasing, `gcc biologics market`, Brazil regulation news queries.

## Post-deploy

1. Re-run `node scripts/audit-thin-pages-bio450.mjs` on production for edited paths.
2. IndexNow: batch URLs from this commit.
3. Monitor “companies like iqvia” / “iqvia alternatives” CTR for 14 days.