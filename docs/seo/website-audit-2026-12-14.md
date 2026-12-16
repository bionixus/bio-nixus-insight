# BioNixus Website SEO Audit — 2026-12-14

**Automation:** Daily cron (website content & ranking)  
**GSC weekly report:** `reports/weekly-report-2026-12-14.md` (`data/gsc/current-week/`)  
**Production crawl:** `node scripts/audit-thin-pages-bio450.mjs` @ 2026-12-14T04:00Z

---

## Executive summary

| Metric | Value | Δ vs 2026-12-13 (memory) |
|--------|------:|--------------------------|
| Impressions/day | **10,221** | flat (~10,221) |
| Clicks/day | **64** | ~+19% vs 54 prior est. |
| CTR | **0.62%** | flat (still −2.38pp vs 3% target) |
| Avg. position | **30.9** | worse (−11.3 vs prior week in report) |
| Live pages audited | **678** | +21 |
| Thin pages (&lt;2,000 words) | **305** | flat |
| 404 errors | **0** | — |
| Server crawl errors | **0** | — |

**Actions in this run:** Refreshed weekly GSC report; production thin-page crawl; expanded FAQs and GCC biologics context on priority near-threshold hubs (Bahrain, South Korea, China, USA, Brazil, GCC market hub, four therapy pages) for SSR depth, FAQPage / LLM answer blocks, and `gcc biologics market` query defense.

---

## Google Search Console — impressions & CTR

| Metric | This week | Target | vs last week |
|--------|----------:|-------:|-------------:|
| Impressions/day | 10,221 | 15,000 | +5,636 |
| Clicks/day | 64 | 450 | +12 |
| CTR | 0.62% | 3.0% | −0.50pp |
| Avg. position | 30.9 | 5.0 | −11.3 (worse) |

### Structural CTR drag (from weekly report)

- **United States:** 34% of impressions @ **0.06% CTR** — largest country-level drag.
- **Deep SERP:** Pages with position &gt;40 and ≥200 impressions: **0.05% CTR** on 118k impressions.
- **Device reports:** `/gcc-medical-devices-market-report` (6,337 impr, 0% CTR, pos 58); `/japan-medical-devices-market-report` (521 impr, pos 64).
- **Winning cluster:** `/pharmaceutical-companies-*` at **1.57% CTR** (444 clicks / 28k impr).

### Query alerts

| Query / topic | Prior pos | Current pos | Note |
|---------------|----------:|------------:|------|
| gcc biologics market | 6.2 | 49.1 | Sharp decline — GCC hub biologics FAQ + paragraph added this run |
| companies like iqvia | ~8.7 | 7.3 | Still page-1; monitor snippet |
| bionixus alternatives | — | 1.7 @ 0% CTR | Brand query; ensure `/iqvia-alternative` snippet |

---

## Production crawl — thin pages & errors

- **305** service/landing URLs below 2,000 SSR-visible words (threshold: main/article text).
- **0** sitemap URLs returning 404.
- **0** fetch errors in crawl.

### Near-threshold priority queue (country HMR & GCC)

| Path | Words | Gap | Action this run |
|------|------:|----:|-----------------|
| `/healthcare-market-research-bahrain` | 1,897 | 103 | +2 FAQs (deploy pending) |
| `/brazil-healthcare-market-research` | 1,898 | 102 | +2 FAQs |
| `/healthcare-market-research-china` | 1,908 | 92 | +2 FAQs |
| `/healthcare-market-research-south-korea` | 1,845 | 155 | +3 FAQs |
| `/healthcare-market-research-usa` | 1,799 | 201 | +2 FAQs |
| `/market-research-gcc` | 1,754 | 246 | +2 FAQs + biologics market-structure paragraph |
| `/healthcare-market-research/therapy/cardiovascular` | 1,893 | 107 | +2 expanded FAQs |
| `/healthcare-market-research/therapy/digital-health` | 1,868 | 132 | +2 expanded FAQs |
| `/healthcare-market-research/therapy/neurology-cns` | 1,815 | 185 | +3 expanded FAQs |
| `/healthcare-market-research/therapy/dermatology` | 1,698 | 302 | +4 expanded FAQs |

Next batch after deploy verify: Italy, New Zealand, UAE pharmaceutical BOFU, device market reports &gt;150 word gap.

---

## LLM / chat retrieval

- **GeoLLMAnswerBlock** present on expanded country HMR pages; FAQ sections use `<details>`/`<summary>` with `FAQPage` JSON-LD.
- GCC hub now disambiguates **Gulf Cooperation Council** vs **Global Capability Centres** in an explicit FAQ (common query confusion).
- Therapy expansions append to `THIN_THERAPY_EXPANDED_FAQS` merged in `TherapyPage.tsx` for SSR-visible FAQ text.

---

## Post-deploy checklist

1. Deploy and re-run `node scripts/audit-thin-pages-bio450.mjs` — confirm thin count drops on shipped URLs.
2. `npm run indexnow:batch` (or priority list) for paths in table above.
3. Re-check `gcc biologics market` and USA slice CTR in next GSC export.
4. Continue thin-page batch: 10–25 URLs from `docs/seo/bio-450-thin-page-research-briefs.md` P0 queue.

---

## Files changed (this run)

- `reports/weekly-report-2026-12-14.md` (+ `.data.json`)
- `scripts/data/bio-450-thin-page-audit.json` (crawl refresh)
- `docs/seo/bio-450-thin-page-inventory.csv` (crawl refresh)
- `docs/seo/website-audit-2026-12-14.md`
- `src/pages/HealthcareMarketResearchInBahrain.tsx`
- `src/pages/HealthcareMarketResearchSouthKorea.tsx`
- `src/pages/HealthcareMarketResearchChina.tsx`
- `src/pages/HealthcareMarketResearchUsa.tsx`
- `src/pages/BrazilHealthcareMarketResearch.tsx`
- `src/data/marketResearchCountryContent.ts` (GCC)
- `src/data/seo/therapyExpandedPageContent.ts`