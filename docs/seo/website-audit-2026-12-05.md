# Website audit — 2026-12-05 (cron)

## Google Search Console (7-day, `data/gsc/current-week/`)

| Metric | This week | Target | vs last week |
|--------|-----------|--------|--------------|
| Impressions/day | 4,585 | 15,000 | +137/day |
| Clicks/day | 52 | 450 | +18/day |
| CTR | 1.13% | 3.0% | +0.37 pp |
| Avg. position | 19.5 | 5.0 | improved +6.3 |

Full report: `reports/weekly-report-2026-12-05.md`

### CTR priorities (page-1, &lt;1.5% CTR)

- **IQVIA cluster** (`companies like iqvia` pos **3.1**, 64 impr, 0% CTR): title test shipped — *Companies Like IQVIA: 10 Competitors Compared (2026)* on `/iqvia-alternative` (static HTML + CTR overrides + title-freeze).
- **FMCG hub** (`fmcg` pos 6.4, 549 impr): defer title test to next batch (multi-landing ambiguity).
- **Deep-rank device reports** (`/japan-medical-devices-market-report` pos 18.6): content depth ongoing; GCC device report already ≥3,500w on production.

## Production crawl (`audit-thin-pages-bio450.mjs`)

| Check | Count |
|-------|------:|
| URLs audited | 678 |
| Thin (&lt;2,000w) | **305** |
| 404 | **0** |
| Errors | **0** |

Inventory: `scripts/data/bio-450-thin-page-audit.json`, `docs/seo/bio-450-thin-page-inventory.csv`

## Shipped this run (P0 near-threshold + high-impression device reports)

| Path | Prod words (before) | Local SSR (after) | Change |
|------|--------------------:|------------------:|--------|
| `/turkey-healthcare-market-report` | 1,973 | **2,474** | +`marketIntelligence` Turkey hospitals, therapy, devices steps |
| `/turkey-medical-devices-market-report` | 1,692 | **2,190** | same data layer |
| `/brazil-healthcare-market-report` | 1,970 | **2,406** | Brazil hospitals, ANVISA device steps |
| `/uk-medical-devices-market-report` | 1,839 | **2,088** | UK `deviceRegistrationSteps` |
| `/healthcare-market-research-italy` | 1,956 | **2,059** | hub link + device/IVD FAQ |
| `/healthcare-market-research-new-zealand` | 1,934 | **2,040** | hub link + PHARMAC FAQ |
| `/ru/services` | 1,969 | **2,099** | +2 RU service FAQs |

## LLM / AI citation hygiene

- Italy and New Zealand country service pages: early **hub link** within first 200 words + existing `GeoLLMAnswerBlock`.
- JSON-LD `dateModified` refreshed on Turkey, Brazil, UK device reports (2026-12-05).

## Post-deploy checklist

1. Deploy branch; re-run `node scripts/audit-thin-pages-bio450.mjs` — expect **−7** thin pages from paths above.
2. IndexNow: turkey/brazil/uk device reports, Italy/NZ hubs, `/iqvia-alternative`.
3. Monitor IQVIA cluster CTR over 14 days.
4. Next thin batch (~298 remaining): Japan/UK device reports (if still under), GCC therapy spokes, pharma country hubs under 1,800w.