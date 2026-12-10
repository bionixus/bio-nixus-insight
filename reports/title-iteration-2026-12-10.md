# Title iteration — 2026-12-10

GSC export: 11 Nov – 8 Dec 2026 (Web). Titles change at most once per quarter. These two URLs lost the plural query match after earlier rewrites, and clicks fell. No "Ranked" or "#1" wording.

| Path | Before | After | Why |
|---|---|---|---|
| `/iqvia-alternative` | IQVIA Alternative Middle East: Primary Research 2026 \| BioNixus | IQVIA Alternatives & Competitors: Primary Research 2026 | Clicks/day 1.56 → 0.11 since September. "iqvia competitors" pos 3.6 → 5.8. "iqvia alternatives" 131 impr, pos 8.9, 0 clicks. Middle East stays in the description. |
| `/nielsen-alternative` | NielsenIQ vs Competitors: Audit or Fieldwork (2026) | Nielsen Alternatives & Competitors: Audit or Fieldwork | "nielsen alternatives" 459 impr, pos 7.2, 0 clicks. H1 already used the plural phrase. |

Accepted with `node scripts/seo/verify-title-freeze.mjs --allow-title-change=/iqvia-alternative,/nielsen-alternative`. Re-frozen 2026-12-10 for 8 weeks.

If clicks on either URL fall over the next 28 days, revert that URL.

Directory titles are not CTR overrides. Thirteen medical-device pages whose titles led with "Medtech" and earned clicks below the "Top N Medical Device Companies in {country} (2026)" pattern now use that pattern. Singapore stays on "Singapore Medtech" because the queries are "medtech singapore" and "singapore medtech". Switzerland stays because that title is earning clicks at position 9.9.

## Prompt-match titles, same day

Four titles missed the tracked prompt wording. Saudi pharma and Egypt healthcare are directory titles, not CTR overrides. UAE general had 0 clicks near position 20. The global healthcare page used "MR" and missed "firms".

| Path | Before | After | Why |
|---|---|---|---|
| `/insights/top-pharmaceutical-market-research-companies-saudi-arabia-2026` | Pharma Market Research Firms Saudi Arabia 2026 \| BioNixus | Top Pharma Market Research Companies in Saudi Arabia 2026 | Query is "top market research companies in pharma in Saudi". The previous title missed top, companies, and that wording. Search currently prefers the healthcare Saudi page. |
| `/insights/top-healthcare-market-research-companies-egypt-2026` | Healthcare Market Research Companies Egypt 2026 \| BioNixus | Top Healthcare Market Research Companies in Egypt 2026 | Query is "top healthcare market research companies in Egypt". Search returns Infomine, ESOMAR, and third-party lists. The branded form would exceed 60 characters, so this title ships without the brand suffix. |
| `/insights/top-market-research-companies-uae-2026` | Top Market Research Company in UAE: 2026 Guide \| BioNixus | Top Market Research Companies in UAE 2026 \| BioNixus | Query is the plural "Top market research companies in UAE". The frozen title is singular. The stored weekly export shows 0 clicks near position 20. |
| `/insights/top-global-healthcare-market-research-companies-2026` | Top Healthcare MR Companies 2026: BioNixus vs IQVIA | Top Healthcare Market Research Firms in 2026 \| BioNixus | Query is "Who are the top healthcare market research firms in 2026?". The previous title used "MR" and missed "firms". |

Saudi general, Egypt general, the Kuwait healthcare override, and UAE pharma keep their titles because those titles already match the query. If clicks on a changed frozen URL fall over the next 28 days, revert that URL.

Accepted with `node scripts/seo/verify-title-freeze.mjs --allow-title-change=/insights/top-market-research-companies-uae-2026,/insights/top-global-healthcare-market-research-companies-2026`.
