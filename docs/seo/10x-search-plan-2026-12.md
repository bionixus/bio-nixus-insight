# 10x search plan — impressions, clicks, qualified calls, position 3–5

Written 2026-12-11. Continues `docs/seo/growth-plan-2026-10-impressions-clicks-meetings.md`.
That October plan is the implementation backbone (consolidation, title freeze, service rebuilds,
scoping-call form). This document resets the scoreboard for a 10x outcome and adds Bing and Safari,
which the October plan left as a checklist.

**Last numbers in the repo:** GSC export 29 Aug–29 Sep 2026, weekly report `reports/weekly-report-2026-10-04.md`.
No December export is in `data/gsc/current-week/`. Week 0 re-baselines before any new URL family ships.

---

## 1. The scoreboard

10x and “average position 3–5” are three different jobs. One sitewide average cannot carry all three.
September already showed why: impressions fell 54% from the Sep 8–15 peak to the Sep 23–29 trough,
clicks fell 27%, and average position **improved** from 17.7 to 11.8. The impressions that vanished
were positions 20–80. Adding those impressions back moves the sitewide average away from 3–5 and
adds almost no calls.

| Scoreboard | What is counted | Baseline (29 Aug–29 Sep, excl. Cairo bot query) | 10x / position target | When |
|---|---|---|---|---|
| **Clicks** | Google Web clicks/day, bot query removed | **51.6/day** | **520/day** | Month 12 |
| **Useful impressions** | Impressions/day on pages whose 28-day position is ≤15 | Not split in the Oct report. Sitewide was **4,377/day**; pages at position >40 with ≥200 impressions were 27,726 impressions in the window at 0.16% CTR | **26,000/day** at position ≤15 (about 6x the whole current site, all of it on page 1–2) | Month 12 |
| **Raw impressions** | All Google impressions/day | 4,377 | **44,000/day** | Month 15–18, only after the useful-impression mix is in place |
| **Position** | Median position of the **money set** (section 3), not the sitewide average | Money URLs sit roughly 5–12 (directories) and 28–40 (buyer head terms). Sitewide average for the window was **19.5** | **Median 3.0–5.0** on the money set. Sitewide average is a health check; expect it near 8–12 while new pages age | Month 12 for the money set |
| **CTA** | Qualified scoping-call requests: budget ≥ $20k or unspecified, `request:scoping-call-request`, from a buyer-intent URL | About **0–1 form leads/month** (AGENTS.md). HighLevel export was wired 2026-10-04; December count is not in the repo | **10 qualified calls/month by day 90**, **10/week by month 6**, **5–7/day by month 18**. 10× of ~1/month is 10/month, which does not pay for the program. The commercial target is the absolute number | See column |

Buyer-intent queries produced **21 clicks in 32 days** in the October diagnosis. Directory and list
pages produced about 73% of clicks and almost none of the meetings. Click 10x and CTA 10x are
therefore different page sets.

---

## 2. Where the 10x comes from

Clicks 52 → 520 is a 10× click gain. Most of it is CTR from rank, not more junk impressions.

| Engine of the gain | Mechanism | Clicks/day at month 12 | Impressions/day at month 12 |
|---|---|---|---|
| Healthcare directories at position 1–3 | `/pharmaceutical-companies-egypt` already does ~8 clicks/day at position ~5.4 and 2.5% CTR. Position 1–2 on the same query family is typically 8–15% CTR. 15 priority countries × pharma, devices, distributors | **250** | **3,500** |
| Buyer head terms on page 1 | Hub, `/pharmaceutical-market-research`, HEOR, market access, competitive intelligence, IQVIA/Nielsen alternatives. These are the pages that can book a call | **80** | **2,000** |
| `/insights/top-*` in 15 sellable markets | Position ≤5, comparison tables, scoping-call CTA | **40** | **1,500** |
| 40 flagship reports | One original BioNixus chart each; the other ~180 reports stay noindexed or merged so they stop pulling the average to 30–50 | **25** | **4,000** |
| Arabic GCC + Egypt twins | `/ar/pharmaceutical-companies-egypt` already converts at 5.7% CTR | **30** | **800** |
| Bing + Copilot + DuckDuckGo/Yahoo | IndexNow and Bing Webmaster. Incremental, not a second Google | **40** | **3,000** |
| Brand (`bionixus`) | LinkedIn, newsletter, talks name the domain | **55** | **200** |
| **Total** | | **~520** | **~15,000 useful**, with raw impressions higher only where position ≤15 |

The October month-12 case (25,000 impressions/day, 500 clicks/day) is this click target.
The extra impression 10x (44,000/day) is month 15–18 and only counts if at least 60% of those
impressions sit on pages at position ≤15. US report queries at 0.12% CTR stay out of the target.

---

## 3. Money set — the only URLs judged on position 3–5

Forty URLs. If a URL is not on this list, its position is allowed to be worse than 5 while it matures.
Changing a title on this list happens once per quarter, logged in `reports/title-iteration-*.md`,
then re-frozen with `node scripts/seo/verify-title-freeze.mjs --allow-title-change=<path>`.
The October freeze expired **2026-11-29**, so a deliberate pass is allowed again. One change, then freeze to 2027-03-11.

**Buyer head terms (rank these; they book calls)**

| Query cluster | Canonical URL | October position (approx.) |
|---|---|---|
| healthcare market research / companies / agencies / firms | `/healthcare-market-research` | 19–34 |
| pharma / pharmaceutical market research companies | `/pharmaceutical-market-research` | new in October |
| heor consulting / heor services | `/heor-consulting` | ~41–51; page rebuilt |
| market access services / consulting | `/services/market-access` | was ~69; thin duplicate 301’d |
| pharma / healthcare competitive intelligence | `/services/competitive-intelligence` | ~50–69 |
| iqvia competitors / companies like iqvia | `/iqvia-alternative` | **2.9–4.0 already**. CTR work only. Owner kept the title because it earns ~50 clicks/week |
| nielsen competitors | `/nielsen-alternative` | ~7 |
| market research companies in {priority country} | `/insights/top-market-research-companies-{country}-2026` | 15–27 |

**Directories that already earn the clicks (push 5–12 → 1–3)**

Priority order, pharma first: Egypt, UAE, Saudi Arabia, Kuwait, Qatar, Oman, Bahrain, Turkey,
then devices for Saudi, UAE, USA, Japan. Slugs already live: `/pharmaceutical-companies-*`,
`/medical-device-companies-*`. Egypt pharma title stays frozen until a 28-day read says otherwise.
It is the top earner.

**Do not put on this list:** US market-size report queries, India volume, the Cairo hospitals
bot query, non-healthcare directories (banks, FMCG, hotels). Those pages keep their own graph
(`/company-directories`, `sitemap-directories.xml`) and never receive links from the money set.
Rule is already in October plan section 3.1a. `scripts/audit-internal-links.mjs` should fail the
build if a money URL links into a non-healthcare spoke.

---

## 4. Google

Google is ~90% of current search clicks. The October phases still stand. Status to honour:

Already shipped (2026-10-04): title freeze, weekly report with bot-query exclusion, four 301s into
the hub and service pages, `/pharmaceutical-market-research`, six service deep-dives, hub rewrite
(case studies still waiting on real client proof), seven title tests, pharma-directory research
link blocks, scoping-call form with the $20k floor, HighLevel-only routing for every other form.

Still open, and this is the Google work for the next 90 days:

1. **Re-baseline.** Export last 28 days and last 3 months into `data/gsc/current-week/`. Run `npm run report:weekly`. Record money-set median position. The September file is ten weeks old.
2. **One canonical per head term.** Country listicles use the country-first title (“Healthcare Market Research Companies in Egypt (2026)”) so they stop competing with the hub on the bare head term. Blocked until now by the freeze; the freeze date has passed.
3. **Inbound links.** `PharmaCompaniesResearchLinks` already points directories at the hub and services. Target ≥150 internal links into `/healthcare-market-research` from healthcare pages only. Count them with `scripts/audit-internal-links.mjs` every Monday.
4. **Directory depth, one country at a time.** Egypt, then UAE, then Saudi, then Kuwait. Each spoke: ≥40 named companies, HQ city, ownership, therapy focus, regulator licence, source, “Updated {month} 2026” in the first 100 words, `dateModified`, `ItemList` of `Organization`. Publish the next country only after the previous one gains impressions within 28 days.
5. **Prune in two reversible steps.** Stage A: `noindex,follow` market reports with 0 clicks and under 20 impressions in 90 days, and drop them from the sitemap. Stage B, one GSC cycle later: 301 to the nearest flagship. Keep every report with ≥1 click, position ≤20, or ≥100 impressions. October’s keep-set was ~80 of 218. Expected effect: sitewide impressions dip for 4–6 weeks, money-set position improves, crawl budget moves to the directories.
6. **CTR on pages already at position ≤8.** IQVIA meta and `FAQPage` only (title stays). NUPCO guide and Saudi payer page already retitled; read them at 28 days and revert any URL whose clicks fell.
7. **Links the head terms need.** One open primary-data study per quarter (GCC physician behaviour, Saudi payer priorities, Egypt pharmacy channel), `Dataset` schema, 10 journalist pitches. ESOMAR / EphMRA / BHBIA profiles point at the hub. Target +40 referring domains to the hub cluster by month 6. Content alone will not move `healthcare market research companies` from the 30s into the top 5.

Publish rule, unchanged: no new URL under 1,800 visible words, without 3 inbound internal links, an owner, and a gate file. Programmatic families need a 20-URL pilot and 28 days of data before the next batch. Max 40 new non-healthcare URLs per month, isolated from the money graph.

---

## 5. Bing (and the engines Bing feeds)

Bing, Yahoo, DuckDuckGo and Copilot share an index. IndexNow is already in the repo
(`api/indexnow-key.ts`, `npm run indexnow:priority`, `npm run indexnow:batch`, Sanity webhook
`api/webhooks/sanity-indexnow.ts`). `docs/seo/bing-recovery-checklist.md` still has the Webmaster
Tools submission unchecked. There is **no Bing export in the repo**, so Bing “10x” has no denominator
until week 0.

Week 0 Bing setup:

1. Bing Webmaster Tools → add `https://www.bionixus.com` if it is not verified → Sitemaps → submit `https://www.bionixus.com/sitemap.xml` and `sitemap-directories.xml`.
2. Confirm `INDEXNOW_KEY` is the key Bing has on file. Run `npm run indexnow:priority` for `scripts/gsc-priority-recrawl.txt` after every money-set deploy.
3. Export Bing Performance (queries, pages, 28 days) to `data/bing/current/` on the same Monday as GSC. Add a Bing block to `scripts/gsc-weekly-report.mjs` once the first file exists: clicks/day, impressions/day, money-set position.
4. Site Scan: fix crawl errors before submitting another directory wave. Bing is harsher than Google on thin duplicates, and the September “crawled, not indexed” footprint (165 of 245 new spokes at zero impressions) will suppress Bing too.

Bing ranking work that differs from Google:

- Exact query in the `<title>` and H1 matters more. The money-set titles already aim at that. Keep them stable.
- Copilot cites the same 150-word answer block the hub and service pages already render in SSR. Every money URL keeps that block: what BioNixus does, where, minimum engagement, one number that is sourced.
- Submit the quarterly primary-data study URL through IndexNow the day it ships. Copilot and Bing pick up fresh URLs from IndexNow faster than from the sitemap alone.
- Expected contribution at month 12: about **40 clicks/day** if Bing is currently near zero, which is a large multiple of today’s Bing and about 8% of the Google click target. Bing does not replace the Google directory push.

`public/robots.txt` already allows `Bingbot`. Leave it allowed.

---

## 6. Safari

Safari is the browser. It does not have its own web ranking index. A Safari user searches with whichever engine is set in Settings → Search. On iPhone and Mac that default is Google in essentially every market BioNixus sells into. Ranking “in Safari” is therefore:

| Safari user setting | What actually ranks the page | Work |
|---|---|---|
| Google (the default) | Google | Section 4. Confirm the HTML Safari receives is the SSR HTML, which it is: Express renders every indexable page |
| Bing, Yahoo, DuckDuckGo, Ecosia | Bing’s index for the first three | Section 5. IndexNow notifies Bing, and Yahoo and DuckDuckGo consume that index |
| Siri / Apple Intelligence answers | Applebot and Applebot-Extended | Already `Allow` in `public/robots.txt`. The citable block is the same 150-word SSR answer. Add `dateModified` and the author from `src/data/editorialAuthors.ts` so the citation has a name and a date |

Safari-specific engineering, once, in week 2:

1. Fetch three money URLs with a Safari user agent and with Googlebot. Diff the visible text. They must match. A mismatch means Safari users (and Applebot) are not seeing the page Google is ranking.
2. Run the mobile LCP check on those three URLs in WebKit (Safari Technology Preview or the existing pagespeed log in `docs/seo/pagespeed-lcp-results.md`). Budget stays LCP < 2.5s, CLS < 0.1. Desktop is 80% of impressions and 0.74% CTR; mobile is 20% of impressions and 2.63% CTR. Safari share sits in both. Speed work targets the desktop report pages and the mobile directory pages, because those are the two templates Safari users actually land on.
3. No separate Safari sitemap, no Safari meta tags, no Apple-only content fork.

---

## 7. CTA — qualified calls, not form fills

Directory visitors are job-seekers, students and suppliers. Sending them through the sales form
makes the CTA number go up and the pipeline go down. The October routing already encodes the split:

| Page type | Primary action | What counts as the KPI |
|---|---|---|
| Buyer URLs: hub, `/pharmaceutical-market-research`, `/services/*`, alternatives, pricing, country healthcare hubs, `/insights/top-*market-research*`, commercial posts (NUPCO, SFDA, HTA, KOL, payer) | “Book a 30-minute scoping call” → `QualificationForm` | `Scoping Call Request` with budget ≥ $20k or unspecified. Thank-you state links to `https://research.bionixus.co.uk/widget/bookings/bionixus` |
| Under $20k | Saved to HighLevel, email reply, no booking link | Excluded from the KPI |
| Directories and industry-matrix spokes | “I need research on this market” (scoping call) · “List or update my company” (HighLevel only) · “Job seeker” points at LinkedIn | Only the first path counts |
| Market reports | Gated sample, then the scoping-call link on the thank-you state | `meeting_link_clicked` after a qualified request |

Still to wire from October section 5.3, and this is the CTA work:

- `StickyCTA`: “Book a call” on buyer routes, absent on directory routes.
- `ExitIntentDialog` in `src/App.tsx` on buyer routes only.
- `/pricing` cover CTA opens the scoping-call dialog.
- Three-bullet “What happens on the call” beside every scoping CTA.
- `meeting_requested` and `meeting_link_clicked` in `src/lib/analytics.ts`. `trackMeetingBooked` already fires for a successful scoping-call submit. Mark `meeting_booked` as a GA4 key event.
- Every Monday: `npm run leads:export` → `data/leads/leads.csv`. The weekly report leads with meeting requests by source page.

CTA math that matches the click plan: a 7% click-to-qualified-call rate on **buyer** clicks, not on all clicks. At month 6, ~40 buyer clicks/day × 7% ≈ 3 qualified calls/day if the form is the only step. At month 12, 80 buyer clicks/day × 7% ≈ 5–6/day, which is the AGENTS.md target. Directory clicks are excluded from this rate on purpose.

Proof the CTA can convert, before writing more pages: three anonymised case studies with real numbers, on the hub. October left this waiting on approved client material. Without it, buyer pages at position 5 still lose the click to IQVIA and Kantar.

---

## 8. Twelve-month sequence

| Window | Ship | Pass gate before the next window |
|---|---|---|
| **Week 0** | Fresh GSC 28-day + 3-month export. Bing Webmaster sitemap + first Bing export. Money-set list frozen in this file. `npm run leads:export` so CTA has a denominator | Both exports on disk. Median money-set position written under section 3 |
| **Days 1–30** | Country-first retitles on listicles (one pass, re-freeze). Finish CTA placement (sticky, exit intent, pricing). IndexNow the money set. Safari-vs-Googlebot HTML diff on 3 URLs | No money URL loses clicks vs the new 28-day baseline. Qualified calls counted weekly, even if the count is zero |
| **Days 31–90** | Egypt, UAE, Saudi, Kuwait directory depth, in that order, 28-day gate between countries. Stage A noindex of dead reports. First primary-data study outlined with Legal/CEO for citable numbers. Arabic Egypt and Saudi twins if the EN spoke gained impressions | Money-set median position ≤8. Clicks ≥100/day. Qualified calls ≥10 in the quarter |
| **Months 4–6** | Remaining GCC directories. 15 priority listicles to 2,500+ words. Stage B 301s. +40 referring domains in progress. Bing report is a standing Monday block | **150 clicks/day, useful impressions ≥8,000/day, money-set median ≤6, ≥10 qualified calls/week** |
| **Months 7–12** | Devices directories in Saudi, UAE, USA, Japan. 40 flagship reports each with one fieldwork chart. 30 commercial posts (NUPCO, SFDA, CHI, HTA, GLP-1 access, KOL, ATU, pricing). Brand demand from LinkedIn and the newsletter | **520 clicks/day. Money-set median position 3–5. Useful impressions ≥15,000/day. Qualified calls on a run-rate toward 5/day** |
| **Months 13–18** | Raw impressions to ~44,000/day by letting page-1 healthcare URLs collect more queries, plus Bing/Copilot. Sitewide average may sit at 8–12. That is the healthy reading | 60% of impressions on pages at position ≤15. 5–7 qualified calls/day |

---

## 9. Monday loop

1. GSC export → `data/gsc/current-week/` (previous window moved to `previous-week/`).
2. Bing export → `data/bing/current/` once the first file exists.
3. `npm run report:weekly` and `npm run leads:export`.
4. Record four lines: clicks/day excl. bot query, useful impressions/day, money-set median position, qualified scoping calls.
5. One change to the money set if a URL lost clicks after a title test. Otherwise the week’s build is the next directory or the next internal-link gap.
6. `npm run indexnow:priority` after deploy.

Revert rule: any money URL whose clicks fall in the 28 days after a title change goes back to the frozen title in the same week.

---

## 10. Decisions this plan locks

1. Position 3–5 is the **median of the money set**, measured in GSC and in Bing Webmaster for the same URLs. The sitewide average stays a health check.
2. Click 10x (520/day) is the month-12 commitment. Raw impression 10x (44,000/day) is month 15–18 and only with 60% of impressions at position ≤15.
3. CTA success is qualified scoping calls from buyer URLs. Directory “contact us” fills are a separate HighLevel stream and are not reported as the CTA.
4. Non-healthcare directories keep expanding on an isolated graph, capped at 40 new URLs/month.
5. Safari work is a rendering and Applebot check, plus Bing for non-Google Safari search settings. There is no Safari-only content track.
6. No new programmatic family until the Egypt → Kuwait directory sequence has a 28-day impression gain.
