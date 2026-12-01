# Website SEO audit — 2026-11-29 (cron)

## GSC snapshot (weekly report)

| Metric | This week | Target | vs last week |
|--------|-----------|--------|----------------|
| Impressions/day | 4,585 | 15,000 | +137 |
| Clicks/day | 52 | 450 | **+18** |
| CTR | 1.13% | 3.0% | +0.37 pp |
| Avg. position | 19.5 | 5.0 | **+6.3** (improved) |

**Structural CTR notes**

- US desktop drag: **0.12% CTR** on 34.9% of impressions.
- Winning cluster: `/pharmaceutical-companies-*` at **2.21% CTR**.
- Page-1 low-CTR queries include `companies like iqvia` (pos **3.1**, 64 impr, **0% CTR**) — title frozen; added answer-first body on `/iqvia-alternative`.

## Production crawl (BIO-450)

| Check | Count |
|-------|------:|
| URLs audited | 678 |
| HTTP errors | **0** |
| 404 in sitemap | **0** |
| Thin (&lt;2,000 words) | **305** |

Prior Nov 28 thin-page batch (Turkey/Brazil reports, `ru/services`, GCC hub, four therapy slugs) is **cherry-picked** on this branch; production still reflects pre-merge counts until deploy.

## Shipped this run

1. **Cherry-pick** `40b08b2f` — Nov 28 thin-page expansions + weekly report artifacts.
2. **Fresh GSC report** — `reports/weekly-report-2026-11-29.md`.
3. **Depth — priority BOFU**
   - `/healthcare-market-research-usa` — FAQs + US planning checklist (IRA/PBM/IDN).
   - `/uae-pharmaceutical-market-research` — EDE 2026 FAQs + payer paragraph.
   - `/market-research-gcc` — FAQs + cross-border patient-flow copy in `marketResearchCountryContent.ts`.
   - `/germany-medical-devices-market-report` — hospital committee + GCC export FAQs.
4. **CTR / LLM** — `/iqvia-alternative` static HTML: “Companies like IQVIA” section + `dateModified` 2026-11-29.

## Post-deploy

1. Re-run `node scripts/audit-thin-pages-bio450.mjs` for expanded paths.
2. IndexNow: USA healthcare, UAE pharma, GCC hub, Germany devices report, `/iqvia-alternative`.
3. Monitor `companies like iqvia` / `iqvia alternatives` CTR (titles still governed by freeze).
4. Next thin batch: `/pharmaceutical-market-research-qatar`, `/healthcare-market-research-china`, med-device reports cluster.

## DEPLOY CHECKLIST

- `src/pages/HealthcareMarketResearchUsa.tsx`
- `src/pages/UaePharmaceuticalMarketResearch.tsx`
- `src/data/marketResearchCountryContent.ts`
- `src/pages/GermanyMedicalDevicesMarketReport.tsx`
- `public/conf/iqvia-alternative.html`
- `reports/weekly-report-2026-11-29.md` (+ `.data.json`)
- `docs/seo/website-audit-2026-11-29.md`
- Cherry-pick files from Nov 28 (therapy GCC TR/BR, sitemap/rss if prebuild regenerates)