# Website SEO & content audit — 2026-12-19 (cron)

## GSC snapshot (7-day, `data/gsc/current-week`)

| Metric | Value | Target | Δ vs target |
|--------|------:|-------:|------------:|
| Impressions/day | 10,221 | 15,000 | −4,779 |
| Clicks/day | 64 | 450 | −386 |
| CTR | 0.62% | 3.0% | −2.38pp |
| Avg position | 30.9 | 5.0 | +25.9 |

**Report:** `reports/weekly-report-2026-12-19.md`

### Structural CTR / rank notes

- **US drag:** 34% of impressions at **0.06% CTR** — desktop-heavy mix (76% impr @ 0.45% CTR).
- **Deep SERP bucket:** Pages with position >40 and ≥200 impressions = **0.05% CTR** (118k impr).
- **Device reports (not thin):** `/gcc-medical-devices-market-report` (~6.3k impr, pos ~58, 0% CTR); `/japan-medical-devices-market-report` (pos ~64). Word count OK (~3.5k / ~4.1k SSR words) — priority is **intent/title/SERP fit**, not length.
- **Winning cluster:** `/pharmaceutical-companies-*` at **1.57% CTR**; company-directory matrix **1.21% CTR**.
- **Money queries still soft:** `healthcare market research companies` (pos ~41), `heor consulting` (pos ~50), IQVIA-competitor terms ~7–9 with room to lift CTR.

## Production crawl (`scripts/audit-thin-pages-bio450.mjs`)

| Check | Count |
|-------|------:|
| URLs audited | 678 |
| Thin (&lt;2,000 words in `<main>`) | **305** |
| HTTP 404 | **0** |
| Fetch/render errors | **0** |

Artifact: `scripts/data/bio-450-thin-page-audit.json` (generated 2026-12-19 UTC).

### Near-threshold batch (this run)

Expanded or merged content targeting **≤100 word gap** pages:

- `/turkey-healthcare-market-report`
- `/brazil-healthcare-market-report`
- `/healthcare-market-research-china`
- `/healthcare-market-research-italy`
- `/pharmaceutical-market-research-qatar`
- `/ru/services`

Merged prior branch `cursor/website-seo-and-content-audit-435f` (TR/BR report FAQs, Qatar/RU/services expansions, CTR overrides).

### CTR meta

- Added override for `/fmcg-companies-nigeria` (page-1 FMCG queries, low CTR).

## LLM / GEO

- `public/llms.txt` present and Q4 2026 refreshed — no change this run.
- Expanded pages keep **FAQ `<details>`**, **BreadcrumbNav**, **JSON-LD** (FAQ/Service/Article), and **GeoLLMAnswerBlock** where already used.

## Post-deploy checklist

1. Deploy branch `cursor/website-seo-and-content-audit-dbd4`.
2. Re-run production thin crawl; expect **~297** thin URLs if near-threshold batch clears (12 URLs ≤100 word gap pre-deploy).
3. IndexNow: expanded paths above + `/fmcg-companies-nigeria` title/meta.
4. Re-check GSC in 7 days for impressions/day and FMCG Nigeria CTR.
5. Next cron batch: HMR therapy/country landings **1,650–1,950w** band (see audit JSON sort by `gap`).

## DEPLOY CHECKLIST (files changed this run)

- `docs/seo/website-audit-2026-12-19.md`
- `reports/weekly-report-2026-12-19.md` (+ `.data.json`)
- `scripts/data/bio-450-thin-page-audit.json`
- `docs/seo/bio-450-thin-page-inventory.csv`
- Content/SEO pages (merge + expansions): see git log on branch
- `src/server/ctr-seo-overrides.js` + `lib/ctr-seo-overrides.mjs`