# Title iteration — 2026-12-10

GSC export: 11 Nov – 8 Dec 2026 (Web). Titles change at most once per quarter. These two URLs lost the plural query match after earlier rewrites, and clicks fell. No "Ranked" or "#1" wording.

| Path | Before | After | Why |
|---|---|---|---|
| `/iqvia-alternative` | IQVIA Alternative Middle East: Primary Research 2026 \| BioNixus | IQVIA Alternatives & Competitors: Primary Research 2026 | Clicks/day 1.56 → 0.11 since September. "iqvia competitors" pos 3.6 → 5.8. "iqvia alternatives" 131 impr, pos 8.9, 0 clicks. Middle East stays in the description. |
| `/nielsen-alternative` | NielsenIQ vs Competitors: Audit or Fieldwork (2026) | Nielsen Alternatives & Competitors: Audit or Fieldwork | "nielsen alternatives" 459 impr, pos 7.2, 0 clicks. H1 already used the plural phrase. |

Accepted with `node scripts/seo/verify-title-freeze.mjs --allow-title-change=/iqvia-alternative,/nielsen-alternative`. Re-frozen 2026-12-10 for 8 weeks.

If clicks on either URL fall over the next 28 days, revert that URL.

Directory titles are not CTR overrides. Thirteen medical-device pages whose titles led with "Medtech" and earned clicks below the "Top N Medical Device Companies in {country} (2026)" pattern now use that pattern. Singapore stays on "Singapore Medtech" because the queries are "medtech singapore" and "singapore medtech". Switzerland stays because that title is earning clicks at position 9.9.
