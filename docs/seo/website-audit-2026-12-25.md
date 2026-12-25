# Website SEO audit — 2026-12-25 (cron)

## GSC snapshot (`data/gsc/current-week/`)

| Metric | Value | Target | Gap |
|--------|-------|--------|-----|
| Impressions/day | 10,221 | 15,000 | −4,779 |
| Clicks/day | 64 | 450 | −386 |
| CTR | 0.62% | 3.0% | −2.38 pp |
| Avg position | 30.9 | 5.0 | +25.9 |

Full narrative: `reports/weekly-report-2026-12-25.md`.

### CTR drag buckets

- **United States:** ~34% of impressions @ **0.06% CTR** — structural position/demand, not copy-only.
- **Deep rank (pos >40):** `/gcc-medical-devices-market-report` still ~6.3k impr @ ~58 (content depth OK on crawl); title/meta iteration continues.
- **Winning cluster:** `/pharmaceutical-companies-*` @ **~1.57% CTR**.
- **Page-1 gaps:** FMCG generic queries, `bionixus alternatives` (pos ~1.7, 0% CTR).

## Production crawl (`scripts/audit-thin-pages-bio450.mjs`, 2026-12-25T04:03Z)

| Check | Count |
|-------|------:|
| URLs audited | 678 |
| Thin (<2,000 SSR words) | **305** |
| 404 | **0** |
| HTTP errors | **0** |

Near-threshold on production (pre-deploy): Turkey/Brazil healthcare reports (~1,970w); UK devices / USA healthcare MR still below 2k until yesterday’s branch ships.

## Changes shipped this run

1. **Japan specialty pages** — expanded `japan-medical-device-market-access` and `japan-medical-disposables-market` in `specialtyMarketDemandContent.ts` (signal grids, FAQs, hub links, `dateModified` 2026-12-25) for LLM/chat snippets and thin-page clearance.
2. **Brazil healthcare MR** — regional scoping copy, full meta description, `dateModified` 2026-12-25.
3. **FMCG Pakistan** — GSC-backed title/meta iteration (`fmcg` page-1, low CTR); re-frozen via `verify-title-freeze.mjs`.
4. **Cherry-picked 2026-12-24 audit** — UK devices GeoLLM + `deviceRegistrationSteps`, Turkey/Brazil report depth, USA hub FAQs, GCC/Japan/UK CTR meta, IQVIA static sync.
5. **Reports** — `reports/weekly-report-2026-12-25.md` + thin-page inventory JSON refresh.

## Post-deploy

1. IndexNow: `/japan-medical-device-market-access`, `/japan-medical-disposables-market`, `/brazil-healthcare-market-research`, `/fmcg-companies-pakistan`, plus 2026-12-24 URL batch.
2. Re-run `audit-thin-pages-bio450.mjs` — expect Japan specialty + Brazil MR + prior Turkey/Brazil/UK/USA fixes to clear 2,000w.
3. Refresh GSC CSV Monday; monitor FMCG Pakistan + IQVIA cluster CTR for 14 days.
4. **Queue:** ~300 remaining thin URLs; `bionixus alternatives` landing URL confirmation; US SERP structural work.

## DEPLOY CHECKLIST

- `src/data/specialtyMarketDemandContent.ts`
- `src/pages/BrazilHealthcareMarketResearch.tsx`
- `lib/ctr-seo-overrides.mjs`
- `src/server/ctr-seo-overrides.js`
- `data/seo/title-freeze.json`
- `docs/seo/website-audit-2026-12-25.md`
- `reports/weekly-report-2026-12-25.md` (+ `.data.json`)
- Cherry-picked: `src/pages/UkMedicalDevicesMarketReport.tsx`, `TurkeyHealthcareMarketReport.tsx`, `BrazilHealthcareMarketReport.tsx`, `HealthcareMarketResearchUsa.tsx`, `GccMedicalDevicesMarketReport.tsx`, `europe.ts`, `public/conf/iqvia-alternative.html`, etc.