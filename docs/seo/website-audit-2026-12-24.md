# Website SEO audit — 2026-12-24 (cron)

## GSC snapshot (`data/gsc/current-week/`)

| Metric | Value | Target | Gap |
|--------|-------|--------|-----|
| Impressions/day | 10,221 | 15,000 | −4,779 |
| Clicks/day | 64 | 450 | −387 |
| CTR | 0.62% | 3.0% | −2.38 pp |
| Avg position | 30.9 | 5.0 | +25.9 |

Full narrative: `reports/weekly-report-2026-12-24.md`.

### CTR drag buckets (from weekly report)

- **United States:** 34% of impressions @ **0.06% CTR** — structural SERP/position issue, not copy-only.
- **Deep rank (pos >40, ≥200 impr):** **0.05% CTR** — includes `/gcc-medical-devices-market-report` (6,337 impr, pos ~58) and `/uk-medical-devices-market-report` (2,496 impr, pos ~70). Content depth is sufficient; titles/meta and ranking work are the lever.
- **Winning cluster:** `/pharmaceutical-companies-*` @ **1.57% CTR**.
- **Page-1 CTR gaps:** FMCG directory pages, `companies like iqvia`, `bionixus alternatives` (pos ~1.7, 0% CTR).

## Production crawl (`scripts/audit-thin-pages-bio450.mjs`)

| Check | Count |
|-------|------:|
| URLs audited | 678 |
| Thin (<2,000 SSR words) | **305** |
| 404 | **0** |
| HTTP errors | **0** |

Near-threshold priorities addressed in this deploy: Turkey, Brazil healthcare reports; UK devices; USA healthcare landing; GCC/Japan/UK meta CTR.

## Changes shipped this run

1. **UK medical devices** — `deviceRegistrationSteps` in `europe.ts`, GeoLLM block, fixed truncated meta, CTR override.
2. **Turkey / Brazil healthcare reports** — executive summary depth + `dateModified` 2026-12-24.
3. **Healthcare market research USA** — IQVIA/syndicated FAQs for LLM + query coverage.
4. **GCC devices report** — title/meta iteration (“market report”, NUPCO hook) + `dateModified`.
5. **IQVIA alternative** — meta mentions “Companies like IQVIA”; static HTML synced.

## Post-deploy

1. IndexNow: `/uk-medical-devices-market-report`, `/gcc-medical-devices-market-report`, `/turkey-healthcare-market-report`, `/brazil-healthcare-market-report`, `/healthcare-market-research-usa`, `/iqvia-alternative`.
2. Re-run thin-page audit — expect Turkey/Brazil/UK/USA to clear 2,000w locally after deploy.
3. Rotate GSC CSV Monday; refresh `title-freeze` if CTR overrides change again.
4. **Queue:** ~300 remaining thin URLs; AR pharma directory shells; FMCG page-1 title tests.

## DEPLOY CHECKLIST

- `src/data/marketIntelligence/europe.ts`
- `src/pages/UkMedicalDevicesMarketReport.tsx`
- `src/pages/TurkeyHealthcareMarketReport.tsx`
- `src/pages/BrazilHealthcareMarketReport.tsx`
- `src/pages/HealthcareMarketResearchUsa.tsx`
- `src/pages/GccMedicalDevicesMarketReport.tsx`
- `lib/ctr-seo-overrides.mjs`
- `src/server/ctr-seo-overrides.js`
- `public/conf/iqvia-alternative.html`
- `docs/seo/website-audit-2026-12-24.md`
- `reports/weekly-report-2026-12-24.md` (generated)
- `scripts/data/bio-450-thin-page-audit.json` (generated)