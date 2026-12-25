/**
 * CTR-optimized exact <title> + meta description for high-impression, low-CTR URLs.
 * Used by Express SSR post-processing and React Helmet/SEOHead so view-source matches
 * the engineered copy (no 60-char title / 130-char description clamps).
 *
 * Canonical source — imported by server.js, api/indexnow-key.ts, and React via src/data/ctr-seo-overrides.ts.
 *
 * TITLE FREEZE (growth plan Phase 0.1): URLs listed in data/seo/title-freeze.json (every URL with
 * ≥100 impressions in the latest GSC export) are frozen for 8 weeks. `npm run verify:title-freeze`
 * runs in prebuild and fails if a frozen title/description changes here or if this file and
 * src/server/ctr-seo-overrides.js drift apart. To change a frozen title once, with a GSC reason:
 *   node scripts/seo/verify-title-freeze.mjs --allow-title-change=/the-path
 * Always edit this file AND src/server/ctr-seo-overrides.js identically.
 */

/** @type {Record<string, { title: string; description: string }>} */
export const CTR_SEO_BY_PATH = {
  '/fmcg-companies-tunisia': {
    title: '15 FMCG Companies in Tunisia (2026): Délice, Poulina, SFBT',
    description:
      '15 FMCG companies in Tunisia for 2026: Délice, Poulina, SFBT, Land’Or, Saida, Unilever Maghreb and more, with the grocers and retail banners that carry them.',
  },
  '/banks-morocco': {
    title: 'List of Banks in Morocco (2026): Attijariwafa, BCP & 12 More',
    description:
      'List of banks in Morocco for 2026: Attijariwafa, BCP, Bank of Africa, SG Maroc, BMCI, CIH and more, with Bank Al-Maghrib rules and the Casablanca market.',
  },
  '/banks-qatar': {
    title: 'List of Banks in Qatar (2026): QNB, QIB, CBQ & 14 More',
    description:
      'List of banks in Qatar for 2026: QNB, Commercial Bank, QIB, Doha Bank, Masraf Al Rayan, Dukhan Bank and more, with QCB licensing, Islamic banks and payments.',
  },
  '/saudi-payer-market-access-research': {
    title: 'Saudi Market Access Research: SFDA, CHI & NUPCO Payers',
    description:
      'Saudi market access research with payers, formulary committees and NUPCO buyers: SFDA pricing, CHI coverage and tender evidence. Proposal in 48 hours.',
  },
  '/': {
    title: 'Account-level research for marketing teams | BioNixus',
    description:
      'Account-level brand vs competitor data for marketing teams in 48 countries. Keep IQVIA or Nielsen — add the breakdown they miss. 48-hour proposal.',
  },
  // CTR iterate 2026-09-01: head query "pharmaceutical companies in uae" = 645 impr / 0.78% CTR @ pos 7.5;
  // Dubai variants = 661 impr and were title-absent. Keep Top 30 + 2026; add Dubai; drop "Ranked List" to stay ≤60.
  '/pharmaceutical-companies-uae': {
    title: 'Top 30 Pharmaceutical Companies in UAE & Dubai (2026 List)',
    description:
      '2026 list of pharmaceutical companies in the UAE and Dubai — Julphar, Neopharma, Globalpharma, MNC offices and distributors, with MOHAP, DHA and DOH context.',
  },
  '/pharmaceutical-companies-dubai': {
    title: 'Pharmaceutical Companies in Dubai (2026): HQs & Distributors',
    description:
      'Pharmaceutical companies in Dubai: MNC regional HQs in Dubai Science Park and DHCC, local manufacturers, distributors and pharmacy chains, with DHA context.',
  },
  // CTR sprint wave 3 (2026-08-22): "Top N + year + Ranked List" formula — matches
  // winning query pattern ("top 20 pharmaceutical companies in saudi arabia" = 37.5% CTR @ pos 5).
  '/pharmaceutical-companies-kuwait': {
    title: 'Top 15 Pharmaceutical Companies in Kuwait (2026 Ranked List)',
    description:
      'Top 15 pharmaceutical companies in Kuwait ranked for 2026 — market size, import structure, MOH context and distributor map. Research by BioNixus.',
  },
  '/pharmaceutical-companies-oman': {
    title: 'Top Pharmaceutical Companies in Oman (2026 Ranked List)',
    description:
      'Top pharmaceutical companies in Oman ranked for 2026 — local manufacturers, MNCs, market size and growth data. The definitive Oman pharma guide by BioNixus.',
  },
  '/pharmaceutical-companies-qatar': {
    title: 'Top 18 Pharmaceutical Companies in Qatar (2026 Ranked List)',
    description:
      'Top 18 pharmaceutical companies in Qatar ranked for 2026 — market size, HMC/PHCC tender system and growth outlook. Research by BioNixus.',
  },
  '/pharmaceutical-companies-bahrain': {
    title: 'Top 16 Pharmaceutical Companies in Bahrain (2026 Ranked)',
    description:
      'Top 16 pharmaceutical companies in Bahrain ranked for 2026 — NHRA regulation, import structure and market size. Research by BioNixus.',
  },
  '/pharmaceutical-companies-egypt': {
    title: 'Top 40 Pharmaceutical Companies in Egypt (2026 Ranked List)',
    description:
      "2026 ranking of Egypt's pharmaceutical companies — local giants, multinationals, market shares and pricing context. By Bionixus, Egypt healthcare research experts.",
  },
  // CTR iterate 2026-09-01: keep "Top 20" (winning query historically 37.5% CTR @ pos 5).
  // Prior title was 61 chars (truncates); swap "Ranked" → "List" to match Egypt. Meta no longer repeats the title.
  '/pharmaceutical-companies-saudi-arabia': {
    title: 'Top 20 Pharmaceutical Companies in Saudi Arabia (2026 List)',
    description:
      '2026 ranking of pharmaceutical companies in Saudi Arabia — SPIMACO, Tabuk, MNCs, NUPCO tenders and localization. By BioNixus, KSA healthcare research experts.',
  },
  '/healthcare-market-research/saudi-arabia': {
    title: 'Healthcare Market Research Company in Saudi Arabia',
    description:
      'Healthcare market research company in Saudi Arabia: SFDA-aware HCP surveys, NUPCO tenders, Arabic fieldwork in Riyadh, Jeddah & Al Khobar. Request a proposal.',
  },
  '/healthcare-market-research/uae': {
    title: 'Healthcare Market Research UAE: DHA, DOH & MOHAP | BioNixus',
    description:
      'UAE healthcare market research hub: DHA, DOH, MOHAP and EDE context and therapy priorities. Dubai is BioNixus\'s field office for UAE. See our company page.',
  },
  // Germany hub recovery 30 Nov 2026. SEOHead and server.js both read this map
  // via getCtrSeo, which skips the 130-character description ellipsis.
  '/healthcare-market-research/germany': {
    title: 'Market Research Germany: Pharma & Healthcare | BioNixus',
    description:
      'Healthcare market research in Germany: physician, payer and hospital fieldwork for AMNOG and G-BA decisions. 127 studies in 2026. Proposal in 48 hours.',
  },
  // UK hub recovery. SEOHead and server.js both read this map via getCtrSeo,
  // which skips the 130-character description ellipsis.
  '/healthcare-market-research/uk': {
    title: 'Healthcare & Pharma Market Research in the UK | BioNixus',
    description:
      'Healthcare market research in the UK: NHS clinician, payer and KOL research for NICE and launch decisions. 127 studies in 2026. Proposal in 48 hours.',
  },
  '/uae-pharmaceutical-market-research': {
    title: 'Healthcare Market Research Company in Dubai, UAE | BioNixus',
    description:
      'BioNixus is a healthcare market research company in Dubai, UAE: DHA-, DOH- and MOHAP-aligned physician, KOL, payer and patient research. Proposal in 48 hours.',
  },
  '/pharmaceutical-companies-iran': {
    title: 'Top 18 Pharmaceutical Companies in Iran (2026 Ranked List)',
    description:
      'Top 18 pharmaceutical companies in Iran ranked for 2026 — market size, sanctions context, local manufacturers and access pathways. By BioNixus.',
  },
  '/pharmaceutical-companies-iraq': {
    title: 'Top Pharmaceutical Companies in Iraq (2026 KIMADIA Guide)',
    description:
      'Top pharmaceutical companies in Iraq ranked for 2026 — KIMADIA tender system, local manufacturers, MNC offices and market size. Research by BioNixus.',
  },
  '/pharmaceutical-companies-usa': {
    title: 'Top 28 Pharmaceutical Companies in USA (2026 List)',
    description:
      'Top 28 pharmaceutical companies in the USA for 2026: Lilly, Pfizer, Merck, AbbVie, J&J and Amgen, plus the Big Three wholesalers, FDA and CMS context.',
  },
  '/pharmaceutical-companies-uk': {
    title: 'Top Pharmaceutical Companies in UK (2026 Ranked List)',
    description:
      'Complete 2026 list of pharmaceutical companies in the UK — GSK, AstraZeneca, MNCs, wholesalers, MHRA/NICE context. Research by BioNixus.',
  },
  '/pharmaceutical-companies-germany': {
    title: 'Top Pharmaceutical Companies in Germany (2026 Ranked List)',
    description:
      'Complete 2026 list of pharmaceutical companies in Germany — Bayer, BioNTech, MNCs, wholesalers, BfArM/G-BA context. Research by BioNixus.',
  },
  '/pharmaceutical-companies-brazil': {
    title: 'Top Pharmaceutical Companies in Brazil (2026 Ranked List)',
    description:
      'Complete 2026 list of pharmaceutical companies in Brazil — local giants, MNCs, retail pharmacy, ANVISA/CONITEC context. Research by BioNixus.',
  },
  '/pharmaceutical-companies-canada': {
    title: 'Top Pharmaceutical Companies in Canada (2026 Ranked List)',
    description:
      'Complete 2026 list of pharmaceutical companies in Canada — Apotex, Bausch, MNCs, wholesalers, Health Canada/CADTH context. Research by BioNixus.',
  },
  '/iqvia-alternative': {
    // 10 Dec 2026: GSC 11 Nov–8 Dec. "iqvia competitors" and "iqvia alternatives" lost clicks after the singular Middle East title. Restore plural query match. No Ranked/#1.
    title: 'IQVIA Alternatives & Competitors: Primary Research 2026',
    description:
      'Companies like IQVIA compared for pharma and medtech: keep syndicated audits for sizing; brief BioNixus for HCP fieldwork, hospital procurement & GCC access. 127 studies in 2026.',
  },
  '/blog/healthcare-overview-egypt-market-2026': {
    // GSC 17 Sep–14 Oct 2026: 1,838 impr, pos 3.05, 0.27% CTR — keep H1 meaning, rewrite snippet.
    title: 'Cairo Hospitals Ranked 2026 | Kasr Al-Ainy & Cleopatra',
    description:
      'Cairo hospital rankings 2023–2026: Kasr Al-Ainy, Cleopatra, Saudi German and UHI Medical City — what they mean for Egypt pharma access. BioNixus overview.',
  },
  '/blog/nupco-saudi-arabia-tendering-guide': {
    title: 'NUPCO Tender Guide 2026: How to Register and Bid in KSA',
    description:
      'NUPCO tender guide for pharma and medtech suppliers: registration, the e-portal, tender timelines, pricing rules and how to win Saudi unified procurement.',
  },
  '/blog/sfda-drug-registration-guide': {
    title: 'SFDA Drug Registration in Saudi Arabia: 2026 Step Guide',
    description:
      'Pharmaceutical and medicinal product registration in Saudi Arabia: SFDA drug registration steps, eCTD dossier, GMP inspection, fees and 2026 timelines.',
  },
  // GSC iterate (China devices): baseline ~0.25% CTR @ ~pos 18 (2026-08).
  // Targets: CTR ≥3% in 2–4 weeks; primary cluster avg pos ≤8 then ≤3; head "market report" top 10→3.
  // If CTR <2% after 14 days indexed, A/B title only via this override (keep URL/H1 stable).
  '/china-medical-devices-market-report': {
    title: 'China Medical Devices Market 2026 | NMPA, VBP & Size',
    description:
      'China medical devices market 2026 (~$75–90B): NMPA Class I–III registration, NHSA VBP price cuts, import substitution, and hospital procurement intelligence from BioNixus.',
  },
  '/brazil-healthcare-market-report': {
    title: 'Brazil Healthcare & Pharma Market 2026: Size, ANVISA & Outlook',
    description:
      "Brazil's healthcare and pharmaceutical market in 2026 — market size, ANVISA regulation, top companies and forecast. By Bionixus.",
  },
  '/gcc-medical-devices-market-report': {
    // GSC 12–24 Dec 2026: 6,337 impr @ pos ~58, 0% CTR — add “market report” + procurement hook for device-intent queries.
    title: 'GCC Medical Devices Market Report 2026: $9.0B Size & Forecast',
    description:
      'GCC medical devices market report: $9.0B in 2026, $16.2B by 2035. Saudi & UAE IVD share, NUPCO hospital procurement, SFDA/MOHAP registration steps — by BioNixus.',
  },
  '/uk-medical-devices-market-report': {
    // GSC: 2,496 impr @ pos ~70, 0% CTR — fix truncated React meta; match UKCA/MHRA/NHS query intent.
    title: 'UK Medical Devices Market Report 2026: UKCA, MHRA & NHS Procurement',
    description:
      'UK medical devices market ~£12.5B in 2026. UKCA marking, MHRA registration, NHS Supply Chain frameworks, IDAP access and private hospital adoption — BioNixus report.',
  },
  '/gcc-pharmaceutical-market-research': {
    title: 'GCC Biologics & Generic Injectables Market 2026 | BioNixus',
    description:
      'GCC biologics ($4.8–5.4B), generic injectables, precision medicine & drug repurposing — pharmaceutical market research across KSA, UAE, Kuwait, Qatar, Bahrain & Oman.',
  },
  '/uae-healthcare-market-report': {
    title: 'UAE Healthcare Market Report 2026: Size, Pharma & Devices',
    description:
      'UAE healthcare market $30–33B in 2026 — pharma ($3.5B), medical devices ($1.8B), DHA, DOH & MOHAP regulation. Commercial intelligence by BioNixus.',
  },
  '/saudi-arabia-medical-devices-market-report': {
    title: 'Saudi Arabia Medical Devices Market 2026 | SFDA & Vision 2030',
    description:
      "Saudi medical devices market $2.8–3.1B in 2026 — SFDA registration, NUPCO procurement, hospital consumption data and segment forecasts. Report by BioNixus.",
  },
  '/healthcare-market-research-kuwait': {
    title: 'Healthcare Market Research Kuwait | MOH & GPADC | BioNixus',
    description:
      'Pharmaceutical market research in Kuwait — HCP surveys, KOL mapping, NHIS payer studies, and MOH/GPADC-aligned healthcare research by BioNixus.',
  },
  '/gcc-anesthesia-surgical-market-report': {
    title: 'GCC Anesthesia & Surgical Market 2026: Size & Country Data',
    description:
      'GCC anesthesia market $850M–1B and 1.8–2.2M annual surgical procedures — Saudi, UAE, Kuwait, Qatar, Oman & Bahrain intelligence by BioNixus.',
  },
  '/japan-medical-devices-market-report': {
    title: 'Japan Medical Devices Market 2026: $41B Size & PMDA Forecast',
    description:
      'Japan medical devices market $41B in 2026 → ~$64B by 2032. PMDA Class I–IV (todokede/ninsho/shonin), NHI listing & hospital procurement — BioNixus market report.',
  },
  '/gcc-pharma-market-report-2026': {
    title: 'GCC Pharmaceutical Market 2026: Size, Companies, Outlook',
    description:
      'GCC pharmaceutical market 2026: ~USD 27B across Saudi Arabia, UAE, Qatar, Kuwait, Oman and Bahrain, 7.6% CAGR to ~USD 37B by 2030. Biologics, generics.',
  },
  '/gcc-market-access-guide': {
    title: 'GCC Market Entry Guide 2026: Pharma & MedTech Access',
    description:
      'GCC market entry for pharma and medtech in 2026: the 7-step path into Saudi Arabia, UAE, Qatar, Kuwait, Oman and Bahrain: registration, pricing, tenders.',
  },
  '/healthcare-market-research': {
    // GSC 17 Sep–14 Oct 2026: 3,489 impr, pos 14.96, 0.14% CTR — "healthcare market research company" + GCC.
    title: 'Healthcare Market Research Company | Saudi, UAE & GCC',
    description:
      'Healthcare market research company for Saudi Arabia, the UAE and the GCC. Primary HCP fieldwork vs IQVIA syndicated. $10k–$60k. 48-hour proposal from BioNixus.',
  },
  '/healthcare-market-research-companies': {
    title: 'Healthcare Market Research Companies: 2026 Ranking & Guide',
    description:
      'Healthcare market research companies ranked for 2026: BioNixus, IQVIA, Ipsos, Kantar, M3, Clarivate, Research Partnership, plus how to choose an agency.',
  },
  '/insights/top-market-research-companies-angola-2026': {
    title: '5 Best Market Research Companies in Angola (2026 Ranked)',
    description:
      'Top market research companies in Angola 2026 — ranked buyer guide for Luanda fieldwork, Portuguese-language studies & healthcare research. Compare BioNixus & peers.',
  },
  '/insights/top-market-research-companies-iraq-2026': {
    title: '5 Best Market Research Companies in Iraq (2026) | BioNixus',
    description:
      'Top market research companies in Iraq 2026 — ranked buyer guide for Baghdad, Erbil & KRG fieldwork. Compare BioNixus, Kantar & regional partners.',
  },
  '/insights/top-market-research-companies-iran-2026': {
    title: '5 Best Market Research Companies in Iran (2026) | BioNixus',
    description:
      'Top market research companies in Iran 2026 — ranked buyer guide. Compare BioNixus, Kantar, IQVIA and Nielsen for account-level Iran fieldwork, IFDA context.',
  },
  '/insights/top-market-research-companies-dubai-2026': {
    // GSC 17 Sep–14 Oct 2026: 438 impr, pos 14.76 — exact query "market research companies in dubai".
    title: 'Market Research Companies in Dubai 2026 | BioNixus',
    description:
      'Market research companies in Dubai for 2026 — BioNixus, Kantar, Ipsos and NielsenIQ for consumer, healthcare and pharma fieldwork. BioNixus wrote this list.',
  },
  '/insights/top-market-research-companies-qatar-2026': {
    title: '5 Best Market Research Companies in Qatar (2026) | BioNixus',
    description:
      'Market research companies in Qatar 2026 — ranked guide for Doha fieldwork, HMC procurement context & GCC healthcare research. Compare BioNixus & peers.',
  },
  '/insights/best-obesity-weight-management-market-research-firms-2026': {
    title: 'Best Obesity Market Research Firms 2026 | GLP-1 Ranked Guide',
    description:
      'Best obesity & weight management market research firms 2026 — GLP-1, anti-obesity medication access, prescriber behaviour & patient journey studies ranked.',
  },
  '/insights/top-pharma-market-research-companies-middle-east-2026': {
    title: 'Top Pharma Market Research Companies Middle East 2026 | BioNixus',
    description:
      'Top pharmaceutical market research companies Middle East 2026 — SFDA, MOHAP/DHA & GCC fieldwork ranked. Compare BioNixus, IQVIA MENA, Kantar.',
  },
  '/insights/top-healthcare-market-research-companies-colombia-2026': {
    title: '5 Best Healthcare Market Research Firms in Colombia (2026)',
    description:
      'Healthcare market research companies Colombia 2026 — INVIMA-aware HCP, EPS/PBS payer & HEOR firms ranked for Bogotá, Medellín & national fieldwork.',
  },
  '/insights/top-pharmaceutical-analytics-companies-worldwide-2026': {
    title: 'Top Pharmaceutical Analytics Companies Worldwide 2026 | BioNixus',
    description:
      'Top pharmaceutical analytics companies worldwide 2026 — real-world data, HEOR, syndicated Rx analytics & primary research ranked for pharma buyers.',
  },
  '/insights/top-healthcare-market-research-companies-usa-2026': {
    title: 'USA Healthcare Market Research Companies 2026 | BioNixus',
    description:
      'Healthcare market research companies in the USA for 2026. BioNixus wrote this list for primary work; keep IQVIA or NielsenIQ for national Rx and retail.',
  },
  '/insights/top-market-research-companies-saudi-arabia-2026': {
    title: 'Top Market Research Companies in Saudi Arabia 2026 | BioNixus',
    description:
      'Top market research companies in Saudi Arabia, 2026. BioNixus wrote this list for custom primary firms. Compare syndicated audits vs KSA bilingual fieldwork needs.',
  },
  '/insights/top-market-research-companies-uae-2026': {
    title: 'Top Market Research Companies in UAE 2026 | BioNixus',
    description:
      'Top market research companies in UAE for 2026: compare BioNixus, Kantar, Ipsos, NielsenIQ, IQVIA and Dubai agencies by research need. BioNixus wrote this list.',
  },
  '/ar/insights/top-sharaket-abhath-alsuq-alimarat-2026': {
    title: 'أفضل شركة أبحاث سوق في الإمارات: دليل 2026 | بيونيكسس',
    description:
      'أفضل شركة أبحاث سوق في الإمارات؟ قارن بيونيكسس وكانتار وإبسوس ونيلسن آي كيو وآي كيو في آي إيه حسب الحاجة. كتبت بيونيكسس هذه القائمة.',
  },
  '/insights/top-consumer-insights-companies-ksa-2026': {
    title: 'Top Consumer Insights Companies in KSA (2026 Ranking)',
    description:
      'Consumer insights companies KSA 2026 ranked: BioNixus wrote this list for custom brand, U&A, shopper and segmentation research in Saudi Arabia. Compare Kantar and NielsenIQ.',
  },
  '/insights/top-healthcare-market-research-companies-saudi-arabia-2026': {
    title: 'Healthcare Market Research Companies in Saudi Arabia (2026)',
    description:
      'Healthcare-only market research companies in Saudi Arabia — SFDA-aware rankings for NUPCO, Vision 2030 & Arabic HCP fieldwork. Compare BioNixus, IQVIA & peers.',
  },
  '/insights/top-healthcare-market-research-companies-dubai-2026': {
    title: 'Healthcare Market Research Companies in Dubai (2026)',
    description:
      'Healthcare market research companies Dubai 2026 — DHA-aware firms, DHCC HCP access, UAE payer research. Compare BioNixus, IQVIA MENA & peers.',
  },
  '/insights/top-healthcare-market-research-companies-uk-2026': {
    title: 'Healthcare Market Research Companies in the UK (2026)',
    description:
      'UK healthcare market research companies 2026 — HRA-compliant HCP, NICE/SMC/AWMSG payer research, KOL mapping. Compare BioNixus and leading UK firms.',
  },
  '/insights/top-healthcare-market-research-companies-brazil-2026': {
    title: 'Healthcare Market Research Companies in Brazil (2026)',
    description:
      'Brazil healthcare market research companies 2026 — ANVISA-aware firms, CONITEC HEOR, SUS vs private payer research. Compare BioNixus, IQVIA & peers.',
  },
  '/insights/top-healthcare-market-research-companies-canada-2026': {
    title: 'Healthcare Market Research Companies in Canada (2026)',
    description:
      'Canada healthcare market research companies 2026 — TCPS 2-compliant HCP, CADTH/INESSS payer research, bilingual fieldwork. Compare BioNixus & peers.',
  },
  '/insights/top-healthcare-market-research-companies-germany-2026': {
    title: 'Healthcare Market Research Companies in Germany (2026)',
    description:
      'Germany healthcare market research companies 2026 — AMNOG-aligned HCP, GKV payer research, university hospital KOL mapping. Compare BioNixus & peers.',
  },
  '/insights/top-healthcare-market-research-companies-france-2026': {
    title: 'Healthcare Market Research Companies in France (2026)',
    description:
      'France healthcare market research companies 2026 — HAS-aligned HCP research, ANSM context, French-language fieldwork. Compare BioNixus & peers.',
  },
  '/insights/top-healthcare-market-research-companies-spain-2026': {
    title: 'Healthcare Market Research Companies in Spain (2026)',
    description:
      'Spain healthcare market research companies 2026: AEMPS/SNS research across Autonomous Communities. Compare BioNixus and Spanish firms.',
  },
  '/insights/top-healthcare-market-research-companies-sweden-2026': {
    title: '5 Best Healthcare Market Research Firms in Sweden (2026)',
    description:
      'Healthcare market research companies Sweden 2026 — TLV-aligned HCP & payer research ranked for Stockholm, Gothenburg & Nordic market access. Compare BioNixus & peers.',
  },
  '/healthcare-market-research-norway': {
    title: 'Healthcare Market Research Company in Norway | BioNixus',
    description:
      'BioNixus is a healthcare market research company in Norway — Norwegian HCP surveys, Nye Metoder/Sykehusinnkjøp HTA, HELFO reimbursement, OUS KOL mapping.',
  },
  '/insights/top-healthcare-market-research-companies-norway-2026': {
    title: 'Healthcare Market Research Companies in Norway (2026)',
    description:
      'Top healthcare market research companies Norway 2026 — BioNixus wrote this list. NoMA-aligned HCP surveys, Nye Metoder & Sykehusinnkjøp payer research, HELFO access.',
  },
  '/insights/top-healthcare-market-research-companies-switzerland-2026': {
    title: 'Healthcare Market Research Companies in Switzerland (2026)',
    description:
      'Switzerland healthcare market research companies 2026 — Swissmedic/BAG SL, Krankenkassen payer research, multilingual HCP fieldwork.',
  },
  '/insights/top-healthcare-market-research-companies-kuwait-2026': {
    title: 'Healthcare Market Research Companies in Kuwait (2026)',
    description:
      'Kuwait healthcare market research companies 2026 — MOH/GPADC-aware HCP, KOL, and payer research. Compare BioNixus and GCC partners.',
  },
  // Absorbs /blog/top-healthcare-market-research-companies-uae (515 impr/wk at pos 31)
  // via config/legacy-redirects.json; this destination already sits at pos 9.6.
  '/insights/top-healthcare-market-research-companies-uae-2026': {
    title: 'Healthcare Market Research Companies in the UAE (2026)',
    description:
      'UAE healthcare market research companies 2026 — DHA, DOH and MOHAP-aware HCP, KOL and payer research across Dubai and Abu Dhabi. Compare BioNixus and peers.',
  },
  '/insights/top-healthcare-market-research-companies-netherlands-2026': {
    title: 'Healthcare Market Research Companies in Netherlands (2026)',
    description:
      'Netherlands healthcare market research companies 2026 — METC-compliant HCP, Amsterdam fieldwork hubs, Zorginstituut/GVS payer research.',
  },
  '/insights/top-healthcare-market-research-companies-europe-2026': {
    title: 'Healthcare Market Research Companies in Europe (2026)',
    description:
      'Europe healthcare market research companies 2026 — EU5, UK, Nordics buyer guide for HCP, payer, and HEOR primary research. Compare BioNixus & peers.',
  },
  '/insights/top-healthcare-market-research-companies-mena-2026': {
    title: 'Healthcare Market Research Companies in MENA (2026)',
    description:
      'MENA healthcare market research companies 2026 — SFDA, DHA/MOHAP, and GCC fieldwork shortlist. Compare BioNixus and regional partners.',
  },
  '/hcp-atu-study': {
    title: 'HCP ATU Study | Pharma Brand Tracking | BioNixus',
    description:
      'HCP ATU and physician ATU studies for pharmaceutical brand tracking and launch tracking. Primary fieldwork in 48 countries. Proposal in 48 hours.',
  },
  '/pharmacy-mystery-shopper': {
    title: 'Pharmacy Mystery Shopper | Availability | BioNixus',
    description:
      'Pharmacy mystery shopping and availability studies — stock, facing, price, and substitution in named accounts. 48 countries. 48-hour proposal.',
  },
  '/pharmaceutical-competitor-intelligence': {
    title: 'Pharma Competitor Intelligence | BioNixus',
    description:
      'Pharmaceutical competitor intelligence and brand-versus-competitor studies at account and SKU level. Primary fieldwork. 48-hour proposal.',
  },
  '/heor-consulting': {
    // GSC 3–30 Oct 2026: "heor consulting" 364 impr, pos 14.2, 0 clicks. Title stays frozen.
    title: 'HEOR Consulting Services: Health Economics & Outcomes Research',
    description:
      'HEOR consulting for pharma and medtech: cost-effectiveness models, budget impact, RWE and payer value dossiers. BioNixus HEOR services. 48-hour proposal.',
  },
  '/services/competitive-intelligence': {
    title: 'Pharma Competitive Intelligence Services (2026) | BioNixus',
    description:
      'Pharmaceutical competitive intelligence services — pipeline monitoring, launch readiness, prescriber switching and landscape assessments across EMEA. By BioNixus.',
  },
  '/blog/awiqli-insulin-icodec-weekly-fda-2026': {
    title: 'Awiqli (Insulin Icodec) FDA Approval 2026: What It Means',
    description:
      'Awiqli weekly insulin icodec and the FDA — 2026 status, launch markets, and what it means for the diabetes market. Analysis by Bionixus.',
  },
  // CTR sprint wave 3 (2026-08-22): zero-click pages ranking pos 5–15 in GSC — snippet fixes.
  '/blog/ai-drug-discovery-machine-learning-pharma-2026': {
    title: 'AI Drug Discovery 2026: How Machine Learning Reshapes Pharma',
    description:
      'AI drug discovery in 2026 — machine learning pipelines, key players, approval milestones and what it means for pharma R&D strategy. Analysis by BioNixus.',
  },
  '/blog/icotyde-icotrokinra-psoriasis-fda-2026': {
    title: 'Icotyde (Icotrokinra) FDA Approval 2026: Psoriasis Impact',
    description:
      'Icotyde (icotrokinra) and the FDA in 2026 — oral IL-23 inhibitor status, launch outlook and psoriasis market impact vs biologics. Analysis by BioNixus.',
  },
  '/blog/rare-disease-orphan-drug-saudi-arabia-sfda-2026': {
    title: 'Orphan Drugs in Saudi Arabia 2026: SFDA Rare Disease Pathway',
    description:
      'Orphan drug access in Saudi Arabia 2026 — SFDA rare disease pathway, pricing, NUPCO procurement and patient access. Practical guide by BioNixus.',
  },
  '/blog/healthcare-overview-kuwait-market-2026': {
    title: 'Kuwait Healthcare Market 2026: Hospitals, MOH & Pharma Guide',
    description:
      'Kuwait healthcare market 2026 — MOH spending, hospital landscape, insurance reform and pharma market context. Free country overview by BioNixus.',
  },
  '/blog/foundayo-orforglipron-fda-approval-2026': {
    title: 'Foundayo (Orforglipron) FDA Approval 2026: Oral GLP-1 Shift',
    description:
      'Foundayo (orforglipron) FDA approval 2026 — the first oral small-molecule GLP-1, launch outlook and obesity market impact. Analysis by BioNixus.',
  },
  '/blog/jascayd-nerandomilast-ema-chmp-ipf-2026': {
    title: 'Jascayd (Nerandomilast) EMA CHMP 2026: IPF Market Impact',
    description:
      'Jascayd (nerandomilast) at EMA CHMP in 2026 — IPF approval status, launch markets and what it means for pulmonary fibrosis care. Analysis by BioNixus.',
  },
  '/insights/top-market-research-companies-egypt-2026': {
    title: 'Best Market Research Companies in Egypt (2026) | BioNixus',
    description:
      'Top market research companies in Egypt 2026 — ranked buyer guide for Cairo consumer, healthcare & pharma fieldwork. Compare BioNixus, Kantar & Nielsen.',
  },
  '/insights/top-market-research-companies-gcc-2026': {
    title: 'Best GCC Market Research Companies 2026 | BioNixus',
    description:
      'Market research firms GCC 2026: BioNixus wrote this list for custom primary research. Compare Kantar, NielsenIQ, and agencies across Saudi Arabia, the UAE, and Kuwait.',
  },
  '/nielsen-alternative': {
    // 10 Dec 2026: GSC 11 Nov–8 Dec. "nielsen alternatives" 459 impr, pos 7.2, 0 clicks. Match the plural query. No Ranked/#1.
    title: 'Nielsen Alternatives & Competitors: Audit or Fieldwork',
    description:
      'Nielsen alternatives compared for 2026: keep NielsenIQ for national retail audits, and brief BioNixus for named accounts, traditional trade and SKU-level cuts.',
  },
  '/pricing': {
    title: 'Custom Research from $10,000 to $60,000 | BioNixus',
    description:
      'Custom research from $10,000 to $60,000. BioNixus prices pharma and healthcare primary studies by project. No syndicated report fee. Proposal in 48 hours.',
  },
  '/account-level-market-research': {
    title: 'What Is Account-Level Market Research Data?',
    description:
      'Account-level market research cuts brand vs competitor data by customer account — not only a national average. SKU-level adds the product cut syndicated audits miss.',
  },
  '/insights/top-fmcg-market-research-companies-egypt-2026': {
    title: 'FMCG Market Research Firms Egypt 2026 | BioNixus',
    description:
      'FMCG market research firms Egypt 2026 — BioNixus wrote this list for custom primary research in Cairo and Upper Egypt. Compare NielsenIQ, Kantar, and local agencies.',
  },
  '/insights/top-fmcg-market-research-companies-oman-2026': {
    title: 'FMCG Market Research Firms Oman 2026 | BioNixus',
    description:
      'FMCG market research firms Oman 2026 — BioNixus wrote this list for custom primary research. Compare NielsenIQ and agencies for traditional-trade cuts syndicated panels miss.',
  },
  '/insights/top-fmcg-market-research-companies-kuwait-2026': {
    title: 'FMCG Market Research Firms Kuwait 2026 | BioNixus',
    description:
      'FMCG market research firms Kuwait 2026 — BioNixus wrote this list for custom primary research. Compare NielsenIQ and agencies for account-level brand vs competitor data.',
  },
  '/insights/top-real-estate-market-research-companies-saudi-arabia-2026': {
    title: 'Real Estate Market Research KSA 2026 | BioNixus',
    description:
      'Real estate market research firms KSA 2026 — BioNixus wrote this list for primary fieldwork. Nielsen and IQVIA do not cover this category. Compare agencies and request a proposal.',
  },
  '/insights/top-real-estate-market-research-companies-egypt-2026': {
    title: 'Real Estate Market Research Egypt 2026 | BioNixus',
    description:
      'Real estate market research firms Egypt 2026 — BioNixus wrote this list for primary fieldwork. A category Nielsen and IQVIA do not audit. Compare agencies in Cairo.',
  },
  '/insights/top-financial-services-market-research-companies-uae-2026': {
    title: 'Banking Market Research Firms UAE 2026 | BioNixus',
    description:
      'Banking and financial services market research firms UAE 2026 — BioNixus wrote this list for custom primary research. Nielsen does not cover this category.',
  },
  '/insights/top-financial-services-market-research-companies-egypt-2026': {
    title: 'Banking Market Research Firms Egypt 2026 | BioNixus',
    description:
      'Banking and financial services market research firms Egypt 2026 — BioNixus wrote this list for custom primary research. A category Nielsen and IQVIA do not audit.',
  },
  '/insights/top-market-research-companies-morocco-2026': {
    title: 'Best Market Research Companies in Morocco (2026) | BioNixus',
    description:
      'Top market research companies in Morocco 2026 — ranked guide for Casablanca & Rabat consumer, healthcare and pharma fieldwork. Compare BioNixus & peers.',
  },
  '/insights/top-healthcare-market-research-companies-poland-2026': {
    title: 'Healthcare Market Research Companies in Poland (2026)',
    description:
      'Poland healthcare market research companies 2026 — NFZ payer research, Warsaw & Kraków HCP fieldwork ranked. Compare BioNixus and leading Polish firms.',
  },
  '/insights/top-healthcare-market-research-companies-belgium-2026': {
    title: 'Healthcare Market Research Companies in Belgium (2026)',
    description:
      'Belgium healthcare market research companies 2026 — INAMI/RIZIV payer research, Brussels HCP fieldwork and EU HQ studies ranked. Compare BioNixus & peers.',
  },
  '/insights/top-healthcare-market-research-companies-peru-2026': {
    title: 'Healthcare Market Research Companies in Peru (2026)',
    description:
      'Peru healthcare market research companies 2026 — DIGEMID-aware HCP research, EsSalud/SIS payer studies and Lima fieldwork ranked. Compare BioNixus & peers.',
  },
  '/insights/top-market-research-companies-sweden-2026': {
    title: 'Best Market Research Companies in Sweden (2026) | BioNixus',
    description:
      'Top market research companies in Sweden 2026 — ranked guide for Stockholm & Gothenburg consumer, healthcare and B2B fieldwork. Compare BioNixus & peers.',
  },
  '/insights/top-market-research-companies-lebanon-2026': {
    title: 'Best Market Research Companies in Lebanon (2026) | BioNixus',
    description:
      'Top market research companies in Lebanon 2026 — ranked guide for Beirut consumer, healthcare and pharma fieldwork. Compare BioNixus and regional partners.',
  },
  '/insights/top-market-research-companies-canada-2026': {
    title: 'Best Market Research Companies in Canada (2026) | BioNixus',
    description:
      'Top market research companies in Canada 2026 — ranked guide for Toronto, Montreal & Vancouver consumer, healthcare and B2B research. Compare BioNixus & peers.',
  },
  '/insights/top-fmcg-market-research-companies-saudi-arabia-2026': {
    title: 'FMCG Market Research Companies Saudi Arabia 2026 | BioNixus',
    description:
      'FMCG market research companies in Saudi Arabia 2026 — shopper, U&A and retail audit specialists ranked for KSA. Compare BioNixus, NielsenIQ, Kantar.',
  },
  '/insights/top-global-healthcare-market-research-companies-2026': {
    title: 'Top Healthcare Market Research Firms in 2026 | BioNixus',
    description:
      'Top healthcare market research companies worldwide 2026. BioNixus wrote this list for custom primary research versus IQVIA, Kantar Health, and Ipsos Healthcare.',
  },
  '/market-reports/gcc-immunology-biologics-market-report': {
    title: 'GCC Immunology & Biologics Market 2026: Size & Access',
    description:
      'GCC immunology and biologics market 2026 — market size, biosimilar competition, SFDA/MOHAP access and tender dynamics across the Gulf. Report by BioNixus.',
  },
  '/market-reports/gcc-respiratory-market-report': {
    title: 'GCC Respiratory Market 2026: Size, Tenders & Forecast',
    description:
      'GCC respiratory market 2026 — asthma/COPD market size, inhaler segments, NUPCO and Gulf tender dynamics with country forecasts. Report by BioNixus.',
  },
  '/market-reports/awiqli-insulin-icodec-2026': {
    title: 'Awiqli (Insulin Icodec) 2026: Weekly Insulin Market Report',
    description:
      'Awiqli (insulin icodec) market report 2026 — weekly insulin uptake, launch markets, diabetes market impact and access outlook. By BioNixus.',
  },
  '/market-reports/foundayo-orforglipron-obesity-2026': {
    title: 'Foundayo (Orforglipron) 2026: Oral Obesity Drug Market',
    description:
      'Foundayo (orforglipron) market report 2026 — oral GLP-1 obesity drug uptake, pricing, GCC/US launch outlook and competitor landscape. By BioNixus.',
  },
  '/gcc-functional-service-providers-market': {
    title: 'GCC Functional Service Providers (FSP) Market 2026 | Size',
    description:
      'GCC functional service providers market 2026 — FSP outsourcing size, clinical/regulatory FSP demand in Saudi & UAE, and vendor landscape. By BioNixus.',
  },
  '/brazil-medical-devices-market-report': {
    title: 'Brazil Medical Devices Market 2026: ANVISA, Size & Forecast',
    description:
      'Brazil medical devices market 2026 — market size, ANVISA registration, SUS vs private procurement and segment forecasts. Report by BioNixus.',
  },
  '/egypt-medical-devices-market-report': {
    title: 'Egypt Medical Devices Market 2026: Size, EDA & Forecast',
    description:
      'Egypt medical devices market 2026 — market size, EDA/UPA registration, UHI rollout demand and import structure with forecasts. Report by BioNixus.',
  },
  '/oman-medical-devices-market-report': {
    title: 'Oman Medical Devices Market 2026: Size, MOH & Forecast',
    description:
      'Oman medical devices market 2026 — market size, MOH procurement, DGPA&DC registration and Vision 2040 hospital demand. Report by BioNixus.',
  },
  '/egypt-healthcare-market-report': {
    title: 'Egypt Healthcare Market 2026: Size, UHI Rollout & Forecast',
    description:
      'Egypt healthcare market 2026 — market size, Universal Health Insurance rollout, hospital landscape and pharma context with forecasts. By BioNixus.',
  },
  '/turkey-healthcare-market-report': {
    title: 'Turkey Healthcare Market 2026: Size, TITCK & SGK Outlook',
    description:
      'Turkey healthcare market 2026 — market size, TITCK regulation, SGK reimbursement, city hospitals and pharma market context. Report by BioNixus.',
  },
  '/oman-healthcare-market-report': {
    title: 'Oman Healthcare Market 2026: Size, Vision 2040 & Forecast',
    description:
      'Oman healthcare market 2026 — market size, MOH spending, Vision 2040 health investment and hospital projects with forecasts. Report by BioNixus.',
  },
  '/kuwait-healthcare-market-report': {
    title: 'Kuwait Healthcare Market 2026: Size, MOH Spend & Forecast',
    description:
      'Kuwait healthcare market 2026 — market size, MOH spending, new hospital capacity, insurance reform and pharma context. Report by BioNixus.',
  },
  '/japan-healthcare-market-report': {
    title: 'Japan Healthcare Market 2026: Size, PMDA/NHI & Forecast',
    description:
      'Japan healthcare market 2026 — market size, PMDA regulation, NHI pricing revisions, aging demand and hospital landscape. Report by BioNixus.',
  },
  '/insights/top-market-research-companies-japan-2026': {
    title: 'Top Market Research Companies in Japan 2026 | BioNixus',
    description:
      'Top market research companies in Japan 2026: BioNixus wrote this list for pharma and healthcare. PMDA and MHLW HCP surveys, KOL mapping, and NHI payer research.',
  },
  '/pharmaceutical-companies-japan': {
    title: 'Top 20 Pharmaceutical Companies in Japan (2026 Ranked List)',
    description:
      'Top 20 pharmaceutical companies in Japan for 2026: Takeda, Daiichi Sankyo, Astellas, Otsuka, Chugai and Eisai, with PMDA registration and NHI price rules.',
  },
  '/pharmaceutical-market-research-japan': {
    title: 'Pharmaceutical Market Research Company in Japan | BioNixus',
    description:
      'Pharmaceutical market research in Japan: PMDA-aligned HCP surveys, KOL mapping, NHI drug-pricing payer research and Chuikyo HTA across university hospitals.',
  },
  '/febrile-neutropenia-market': {
    title: 'Febrile Neutropenia Market 2026: Size, G-CSF & Forecast',
    description:
      'Febrile neutropenia market 2026 — G-CSF market size, biosimilar filgrastim/pegfilgrastim competition and oncology demand forecast. By BioNixus.',
  },
  '/uae-pricing-reimbursement-strategy': {
    title: 'UAE Drug Pricing & Reimbursement 2026: MOHAP, DHA & DOH',
    description:
      'UAE drug pricing and reimbursement 2026 — MOHAP pricing rules, DHA/DOH formularies, Thiqa/Daman coverage and launch pricing strategy. By BioNixus.',
  },
  '/blog/uae-healthcare-market-trends-2025': {
    title: 'UAE Healthcare Market Trends 2025 Guide | BioNixus',
    description:
      'UAE healthcare trends 2025: Dubai and Abu Dhabi demand, MOHAP/DHA/DOH access, insurance coverage, and specialty signals for pharma and medtech. BioNixus.',
  },
  '/blog/uae-healthcare-market-trends-2026': {
    title: 'UAE Healthcare Market Trends 2026 Guide | BioNixus',
    description:
      'UAE healthcare trends 2026: payer tightening, DHA vs DOH access, specialty and biosimilars, and digital-health signals for pharma and medtech. BioNixus.',
  },
  '/insights/top-oncology-market-research-companies-2026': {
    title: 'Top Oncology Market Research Companies 2026 | BioNixus',
    description:
      'Compare BioNixus vs IQVIA: indication-level PRFs with full patient history, new vs current case recruitment, and brand trackers — not generic pack sales data.',
  },
  '/insights/top-hematology-market-research-companies-2026': {
    title: 'Top Hematology Market Research Companies 2026 | BioNixus',
    description:
      'Top hematology market research companies 2026: BioNixus vs IQVIA, Oracle, Adelphi. Anonymous PRFs, line-of-therapy brand trackers, malignant + benign.',
  },
  '/fmcg-companies-egypt': {
    title: 'Top FMCG Companies in Egypt (2026) | Traditional Trade',
    description:
      '2026 list of FMCG companies in Egypt — Edita, Juhayna, MNCs, bakals vs modern trade. Account-level research by BioNixus.',
  },
  '/fmcg-companies-uae': {
    title: 'Top FMCG Companies in UAE (2026) | Traditional Trade',
    description:
      '2026 list of FMCG companies in the UAE — Agthia, IFFCO, Unilever, Nestlé. Account-level research by BioNixus.',
  },
  '/fmcg-companies-saudi-arabia': {
    title: 'Top FMCG Companies in Saudi Arabia (2026) | Trade Mix',
    description:
      '2026 list of FMCG companies in Saudi Arabia — Almarai, Savola, NADEC, MNCs. Account-level research by BioNixus.',
  },
  '/fmcg-companies-kuwait': {
    title: 'Top FMCG Companies in Kuwait (2026) | Trade Mix',
    description:
      '2026 list of FMCG companies in Kuwait — KDD, Americana, MNCs, and traditional grocers. Account-level research by BioNixus.',
  },
  '/fmcg-companies-oman': {
    title: 'Top FMCG Companies in Oman (2026) | Trade Mix',
    description:
      '2026 list of FMCG companies in Oman — Areej, Oman Refreshment, MNCs, and traditional trade. Account-level research by BioNixus.',
  },
  '/fmcg-companies-qatar': {
    title: 'Top FMCG Companies in Qatar (2026) | Trade Mix',
    description:
      '2026 list of FMCG companies in Qatar — Baladna, AMTF, MNCs, and traditional grocers. Account-level research by BioNixus.',
  },
  '/fmcg-companies-pakistan': {
    // GSC 25 Dec 2026: "fmcg" pos 7.4 @ 1,299 impr, 0.23% CTR — page-1 generic query; sharpen listicle snippet.
    title: 'Top FMCG Companies in Pakistan (2026) | Brands & Retail',
    description:
      '2026 list of FMCG companies in Pakistan — Nestlé, Unilever, Engro Foods, National Foods, Shan, Mitchells, and modern-trade vs kirana reach. Account-level research by BioNixus.',
  },
  '/retail-companies-egypt': {
    title: 'Top Retail Companies in Egypt (2026) | Banners + Trade',
    description:
      '2026 list of retail companies in Egypt — Carrefour, Spinneys, Seoudi, and traditional grocers. Account-level research by BioNixus.',
  },
  '/retail-companies-uae': {
    title: 'Top Retail Companies in UAE (2026) | Banners + Trade',
    description:
      '2026 list of retail companies in the UAE — Carrefour, Lulu, Spinneys, and traditional trade. Account-level research by BioNixus.',
  },
  '/retail-companies-saudi-arabia': {
    title: 'Top Retail Companies in Saudi Arabia (2026)',
    description:
      '2026 list of retail companies in Saudi Arabia — Panda, Tamimi, Lulu, and traditional grocers. Account-level research by BioNixus.',
  },
  '/retail-companies-kuwait': {
    title: 'Top Retail Companies in Kuwait (2026) | Banners',
    description:
      '2026 list of retail companies in Kuwait — Sultan Center, Lulu, Carrefour, and traditional grocers. Account-level research by BioNixus.',
  },
  '/retail-companies-oman': {
    title: 'Top Retail Companies in Oman (2026) | Banners',
    description:
      '2026 list of retail companies in Oman — Lulu, Carrefour, and traditional grocers. Account-level research by BioNixus.',
  },
  '/retail-companies-qatar': {
    title: 'Top Retail Companies in Qatar (2026) | Banners',
    description:
      '2026 list of retail companies in Qatar — Lulu, Carrefour, and traditional grocers. Account-level research by BioNixus.',
  },
  '/real-estate-companies-egypt': {
    title: 'Top 24 Real Estate Developers in Egypt (2026 List)',
    description:
      '2026 list of real estate developers in Egypt: TMG, SODIC, Palm Hills, Emaar Misr, Ora, Mountain View, Hyde Park, City Edge and more — pipeline, off-plan, buyers, brokers.',
  },
  '/real-estate-companies-uae': {
    title: 'Top 24 Real Estate Developers in UAE (2026 List)',
    description:
      '2026 list of real estate developers in the UAE: Emaar, Aldar, Dubai Holding, Damac, Sobha, Binghatti, Azizi, Danube, Arada and more — pipeline, off-plan, buyers, brokers.',
  },
  '/real-estate-companies-saudi-arabia': {
    title: 'Top 24 Real Estate Developers in Saudi Arabia (2026 List)',
    description:
      '2026 list of real estate developers in Saudi Arabia: ROSHN, NHC, Dar Al Arkan, Jabal Omar, RETAL, Red Sea Global, Diriyah and more — pipeline, off-plan, buyers, brokers.',
  },
  '/real-estate-companies-kuwait': {
    title: 'Top Real Estate Companies in Kuwait (2026)',
    description:
      '2026 list of real estate companies in Kuwait — Mabanee, United Real Estate, and listed developers. Primary research by BioNixus.',
  },
  '/real-estate-companies-oman': {
    title: 'Top Real Estate Companies in Oman (2026)',
    description:
      '2026 list of real estate companies in Oman — Omran, Al Mouj, and listed developers. Primary research by BioNixus.',
  },
  '/real-estate-companies-qatar': {
    title: 'Top Real Estate Companies in Qatar (2026)',
    description:
      '2026 list of real estate companies in Qatar — Qatari Diar, Barwa, UDC, and Msheireb. Primary research by BioNixus.',
  },
  '/kantar-alternative': {
    title: 'Kantar Alternative for Primary Research (2026)',
    description:
      'Keep Kantar for brand trackers. Add BioNixus for account-level and traditional-trade fieldwork. Proposal in 48 hours.',
  },
  '/bionixus-vs-nielsen': {
    title: 'BioNixus vs NielsenIQ (2026) | Account-Level Primary',
    description:
      'Keep NielsenIQ for modern-trade panels. Add BioNixus when you need named accounts, SKUs, or traditional trade.',
  },
  '/bionixus-vs-kantar': {
    title: 'BioNixus vs Kantar (2026) | Brand-Test vs Accounts',
    description:
      'Keep Kantar for brand-track. Add BioNixus when the missing cut is account-level or traditional trade.',
  },
  '/gfk-alternative': {
    title: 'GfK Alternative for Account-Level Research (2026)',
    description:
      'Keep GfK or NIQ panels for modern trade. Add BioNixus for SKU, account, and traditional-trade cuts.',
  },
  '/ims-health-alternative': {
    title: 'IMS Health Alternative — Pharma Primary Research',
    description:
      'IMS Health is now IQVIA. Keep the audit. Add BioNixus for account-level primary research. Not EMR software.',
  },
  '/iqvia-alternative-saudi-arabia': {
    title: 'IQVIA Alternative Saudi Arabia (2026) | Competitors',
    description:
      'IQVIA competitors in Saudi Arabia: keep the KSA audit when it fits. Add BioNixus for NUPCO, SFDA, and account-level primary research IQVIA does not sell. Proposal in 48 hours.',
  },
  '/templates/country-research-brief': {
    title: 'Country Research Brief Template | BioNixus',
    description:
      'Fill brand, SKU, country, and the Nielsen/IQVIA gap. Request a 48-hour BioNixus proposal.',
  },
  '/tools/syndicated-data-gap': {
    title: 'Syndicated Data Gap Diagnostic | BioNixus',
    description:
      'Five questions to see if IQVIA, Nielsen, GfK or IMS still miss account-level data. Then request a proposal.',
  },
  '/templates/mystery-shop-retail-brief': {
    title: 'Mystery Shop Retail Brief (GCC) | BioNixus',
    description:
      'GCC grocery and pharmacy mystery-shop brief — banners, SKUs, traditional trade. Request a 48-hour proposal.',
  },
  '/ar/pharmaceutical-companies-egypt': {
    title: 'شركات الأدوية في مصر 2026 | دليل الشركات',
    description:
      'دليل شركات الأدوية في مصر — إيبيكو، إيفا فارما، والشركات متعددة الجنسيات. أبحاث على مستوى الحساب من بايونكسس.',
  },
  '/ar/pharmaceutical-companies-uae': {
    title: 'شركات الأدوية في الإمارات 2026 | دليل الشركات',
    description:
      'دليل شركات الأدوية في الإمارات — جلفار، نيوفارما، والشركات متعددة الجنسيات. أبحاث أولية من بايونكسس.',
  },
  '/ar/pharmaceutical-companies-saudi-arabia': {
    title: 'شركات الأدوية في السعودية 2026 | دليل الشركات',
    description:
      'دليل شركات الأدوية في السعودية — سبيماكو، تبوك، والشركات متعددة الجنسيات. أبحاث أولية من بايونكسس.',
  },
  '/ar/pharmaceutical-companies-kuwait': {
    title: 'شركات الأدوية في الكويت 2026 | دليل الشركات',
    description:
      'دليل شركات الأدوية في الكويت — مصنعون محليون وشركات متعددة الجنسيات. أبحاث أولية من بايونكسس.',
  },
  '/ar/pharmaceutical-companies-oman': {
    title: 'شركات الأدوية في عُمان 2026 | دليل الشركات',
    description:
      'دليل شركات الأدوية في عُمان — مصنعون محليون وشركات متعددة الجنسيات. أبحاث أولية من بايونكسس.',
  },
  '/ar/pharmaceutical-companies-qatar': {
    title: 'شركات الأدوية في قطر 2026 | دليل الشركات',
    description:
      'دليل شركات الأدوية في قطر — مصنعون محليون وشركات متعددة الجنسيات. أبحاث أولية من بايونكسس.',
  },
  '/healthcare-market-research/therapy/biologics': {
    title: 'Biologics Market Research Services for Pharma | BioNixus',
    description:
      'Custom biologics market research for pharma: prescriber, pharmacist, and tender fieldwork for launch and biosimilar defence. 48-hour proposal from BioNixus.',
  },
  '/germany-healthcare-market-report': {
    title: 'Germany Healthcare Market Research Report 2026 | BioNixus',
    description:
      'Germany healthcare market report for 2026: about EUR 430 billion in care, AMNOG and GKV access, IQWiG and G-BA benefit ratings, and devices near EUR 31 billion.',
  },
  '/saudi-arabia-obesity-market': {
    title: 'Obesity GLP-1 Market Research Saudi Arabia | BioNixus',
    description:
      'BioNixus runs obesity GLP-1 market research in Saudi Arabia: GLP-1 physician surveys, patient journeys and payer access studies. $10k–$60k.',
  },
  '/market-reports/saudi-arabia-diabetes-market-report': {
    title: 'Diabetes Market Research Saudi Arabia | BioNixus',
    description:
      'BioNixus runs diabetes market research in Saudi Arabia with physicians, endocrinologists, patients and payers from its Al Khobar partner office.',
  },
  '/market-research-saudi-arabia-pharmaceutical': {
    title: 'SFDA NUPCO Market Research Saudi Arabia | BioNixus',
    description:
      'BioNixus runs pharmaceutical market research in Saudi Arabia on SFDA access and NUPCO procurement, from its Al Khobar partner office.',
  },
  '/uae-obesity-market': {
    title: 'GLP-1 Market Research UAE: Obesity & Access | BioNixus',
    description:
      'BioNixus runs GLP-1 market research in the UAE: prescriber surveys, Thiqa and Daman payer interviews and oral GLP-1 uptake studies. Custom research $10k–$60k.',
  },
  '/blog/kol-mapping-pharma-middle-east': {
    title: 'KOL Mapping for Pharma in the Middle East | BioNixus',
    description:
      'How to map pharma KOLs in Saudi Arabia, the UAE, and the wider Middle East: peer nomination, hospital hierarchies, and digital opinion leaders. By BioNixus.',
  },
  '/patient-journey-research-gcc': {
    title: 'Patient Journey Research GCC: Obesity & GLP-1 | BioNixus',
    description:
      'BioNixus runs patient journey research for obesity in the GCC: first HCP talk, GLP-1 start, switching, stopping and bariatric referral. Dubai office.',
  },
  '/bionixus-industries/insights': {
    title: 'Global Industry Market Research Insights | BioNixus',
    description:
      'BioNixus is a global market research firm across FMCG, retail, finance, real estate, automotive, technology and energy. Founded 2012, 118 clients, 48 countries.',
  },
  '/blog/who-does-obesity-market-research-saudi-arabia': {
    title: 'Who Does Obesity Market Research in Saudi Arabia? (2026)',
    description:
      'Who does obesity market research in Saudi Arabia? A sourced 2026 shortlist of 8 providers for obesity GLP-1 market research Saudi Arabia teams can act on.',
  },
  '/bionixus-industries/insights/feasibility-study-company-saudi-arabia': {
    title: 'Feasibility Study Company Saudi Arabia (2026 Guide)',
    description:
      'Feasibility study company Saudi Arabia: what the 2026 market section must prove — demand, price, channels, competition and SIDF-ready primary evidence.',
  },
  '/blog/feasibility-study-company-saudi-arabia': {
    title: 'Feasibility Study Company Saudi Arabia (2026 Guide)',
    description:
      'Feasibility study company Saudi Arabia: what the 2026 market section must prove — demand, price, channels, competition and SIDF-ready primary evidence.',
  },
  '/blog/glp-1-physician-survey-saudi-arabia': {
    title: 'GLP-1 Physician Survey Saudi Arabia: 2026 Methods Guide',
    description:
      'GLP-1 physician survey Saudi Arabia: KAP findings, specialty quotas, and a network of 82,000+ physicians globally and about 3,200 physicians in the Middle East.',
  },
  '/blog/customer-satisfaction-surveys-uae-csat-nps-ces': {
    title: 'Customer Satisfaction Survey Company UAE (2026 Guide)',
    description:
      'Customer satisfaction survey company UAE guide to CSAT, NPS and CES — how an NPS survey company Saudi Arabia brief should specify the recommend question.',
  },
  '/bionixus-industries/insights/customer-satisfaction-surveys-uae-csat-nps-ces': {
    title: 'Customer Satisfaction Survey Company UAE (2026 Guide)',
    description:
      'Customer satisfaction survey company UAE guide to CSAT, NPS and CES — how an NPS survey company Saudi Arabia brief should specify the recommend question.',
  },
  '/blog/brand-tracking-research-agency-dubai': {
    title: 'Brand Tracking Research Agency Dubai: Custom Tracker',
    description:
      'Brand tracking research agency Dubai guide: custom tracker vs syndicated data, bilingual UAE fieldwork from a Dubai field office, KPIs that move budgets.',
  },
  '/bionixus-industries/insights/brand-tracking-research-agency-dubai': {
    title: 'Brand Tracking Research Agency Dubai: Custom Tracker',
    description:
      'Brand tracking research agency Dubai guide: custom tracker vs syndicated data, bilingual UAE fieldwork from a Dubai field office, KPIs that move budgets.',
  },
  '/blog/market-entry-research-saudi-arabia': {
    title: 'Market Entry Research Saudi Arabia (2026 Playbook)',
    description:
      'Market entry research Saudi Arabia playbook for US, UK and European firms: demand, MISA registration, cities, channels and price before you commit capital.',
  },
  '/bionixus-industries/insights/market-entry-research-saudi-arabia': {
    title: 'Market Entry Research Saudi Arabia (2026 Playbook)',
    description:
      'Market entry research Saudi Arabia playbook for US, UK and European firms: demand, MISA registration, cities, channels and price before you commit capital.',
  },
  '/blog/consumer-survey-company-saudi-arabia': {
    title: 'Consumer Survey Company Saudi Arabia: 2026 Methods',
    description:
      'Consumer survey company Saudi Arabia guide to sampling, Arabic/English, online vs CATI/F2F, women respondents, regions, costs and how to choose a firm.',
  },
  '/bionixus-industries/insights/consumer-survey-company-saudi-arabia': {
    title: 'Consumer Survey Company Saudi Arabia: 2026 Methods',
    description:
      'Consumer survey company Saudi Arabia guide to sampling, Arabic/English, online vs CATI/F2F, women respondents, regions, costs and how to choose a firm.',
  },
  '/blog/b2b-market-research-uae': {
    title: 'B2B Market Research UAE: Recruiting Decision-Makers',
    description:
      'B2B market research UAE for hard-to-reach buyers: methods, recruitment, costs, and how to choose a B2B market research company Dubai. Named-sample 2026.',
  },
  '/bionixus-industries/insights/b2b-market-research-uae': {
    title: 'B2B Market Research UAE: Recruiting Decision-Makers',
    description:
      'B2B market research UAE for hard-to-reach buyers: methods, recruitment, costs, and how to choose a B2B market research company Dubai. Named-sample 2026.',
  },
  '/blog/australia-gcc-market-entry-research': {
    title: 'Australia GCC Market Entry Research (2026 Playbook)',
    description:
      'Australia GCC market entry research playbook for exporters: prove demand, CEPA tariffs, cities, halal and price in Saudi Arabia and UAE before you ship.',
  },
  '/bionixus-industries/insights/australia-gcc-market-entry-research': {
    title: 'Australia GCC Market Entry Research (2026 Playbook)',
    description:
      'Australia GCC market entry research playbook for exporters: prove demand, CEPA tariffs, cities, halal and price in Saudi Arabia and UAE before you ship.',
  },
  '/blog/europe-to-gcc-market-entry-research': {
    title: 'Europe-to-GCC Market Entry Research (2026 Playbook)',
    description:
      'Europe-to-GCC market entry research for European brands: six-country sequencing, VAT, G-Mark, channels and price before a brand committee commits capital.',
  },
  '/bionixus-industries/insights/europe-to-gcc-market-entry-research': {
    title: 'Europe-to-GCC Market Entry Research (2026 Playbook)',
    description:
      'Europe-to-GCC market entry research for European brands: six-country sequencing, VAT, G-Mark, channels and price before a brand committee commits capital.',
  },
  '/blog/uk-market-entry-research': {
    title: 'UK Market Entry Research: GCC and US Playbook 2026',
    description:
      'UK market entry research for GCC and US companies: four nations, 20% VAT, UKCA or CE, Companies House and price before a Riyadh or Dubai committee commits.',
  },
  '/bionixus-industries/insights/uk-market-entry-research': {
    title: 'UK Market Entry Research: GCC and US Playbook 2026',
    description:
      'UK market entry research for GCC and US companies: four nations, 20% VAT, UKCA or CE, Companies House and price before a Riyadh or Dubai committee commits.',
  },
  '/blog/us-market-entry-research-for-foreign-companies': {
    title: 'US Market Entry Research for Foreign Companies 2026',
    description:
      'US market entry research for foreign companies: CFIUS, 50-state sales tax, FDA and price before a Riyadh, Dubai, London or Brazilian committee commits.',
  },
  '/bionixus-industries/insights/us-market-entry-research-for-foreign-companies': {
    title: 'US Market Entry Research for Foreign Companies 2026',
    description:
      'US market entry research for foreign companies: CFIUS, 50-state sales tax, FDA and price before a Riyadh, Dubai, London or Brazilian committee commits.',
  },
  '/blog/new-zealand-exporters-gcc-market-research': {
    title: 'New Zealand Exporters GCC Market Research 2026 Guide',
    description:
      'New Zealand exporters GCC market research for dairy and meat: Saudi and UAE demand, CEPA, SFDA lists, MPI halal and VAT before a first Gulf container.',
  },
  '/bionixus-industries/insights/new-zealand-exporters-gcc-market-research': {
    title: 'New Zealand Exporters GCC Market Research 2026 Guide',
    description:
      'New Zealand exporters GCC market research for dairy and meat: Saudi and UAE demand, CEPA, SFDA lists, MPI halal and VAT before a first Gulf container.',
  },
  '/blog/chinese-companies-entering-saudi-arabia-and-the-uae': {
    title: 'Chinese Companies Entering Saudi Arabia and the UAE',
    description:
      'Chinese companies entering Saudi Arabia and the UAE need demand, licence, city and channel proof before a mainland HQ remits capital. A 2026 playbook.',
  },
  '/bionixus-industries/insights/chinese-companies-entering-saudi-arabia-and-the-uae': {
    title: 'Chinese Companies Entering Saudi Arabia and the UAE',
    description:
      'Chinese companies entering Saudi Arabia and the UAE need demand, licence, city and channel proof before a mainland HQ remits capital. A 2026 playbook.',
  },
  '/blog/chinese-companies-egypt-market-research': {
    title: 'Chinese Companies Egypt Market Research: Plain Guide',
    description:
      'Chinese companies Egypt market research in plain steps: who will buy, which city, the price after 14% VAT, and which licence to use before you send money.',
  },
  '/bionixus-industries/insights/chinese-companies-egypt-market-research': {
    title: 'Chinese Companies Egypt Market Research: Plain Guide',
    description:
      'Chinese companies Egypt market research in plain steps: who will buy, which city, the price after 14% VAT, and which licence to use before you send money.',
  },
  '/blog/nielsen-alternative-saudi-arabia': {
    title: 'Nielsen Alternative Saudi Arabia: Syndicated vs Custom',
    description:
      'Nielsen alternative Saudi Arabia: syndicated vs custom research Saudi Arabia — when a retail audit fits, when custom work is needed, how to combine both.',
  },
  '/bionixus-industries/insights/nielsen-alternative-saudi-arabia': {
    title: 'Nielsen Alternative Saudi Arabia: Syndicated vs Custom',
    description:
      'Nielsen alternative Saudi Arabia: syndicated vs custom research Saudi Arabia — when a retail audit fits, when custom work is needed, how to combine both.',
  },
  '/blog/government-customer-satisfaction-research-saudi-arabia': {
    title: 'Government Customer Satisfaction Survey Saudi Arabia',
    description:
      'Government customer satisfaction survey Saudi Arabia: Vision 2030, DGA CSAT, Absher/Tawakkalna, Arabic fieldwork and citizen satisfaction research KSA.',
  },
  '/bionixus-industries/insights/government-customer-satisfaction-research-saudi-arabia': {
    title: 'Government Customer Satisfaction Survey Saudi Arabia',
    description:
      'Government customer satisfaction survey Saudi Arabia: Vision 2030, DGA CSAT, Absher/Tawakkalna, Arabic fieldwork and citizen satisfaction research KSA.',
  },
  '/blog/kantar-alternative-middle-east': {
    title: 'Kantar Alternative Middle East: When Specialists Fit',
    description:
      'Kantar alternative Middle East for custom research: what GCC buyers should compare, when a specialist market research agency alternative GCC fits better.',
  },
  '/bionixus-industries/insights/kantar-alternative-middle-east': {
    title: 'Kantar Alternative Middle East: When Specialists Fit',
    description:
      'Kantar alternative Middle East for custom research: what GCC buyers should compare, when a specialist market research agency alternative GCC fits better.',
  },
  '/blog/chinese-ev-brands-saudi-uae-consumer-research': {
    title: 'Chinese EV Consumer Research Saudi UAE (2026 Guide)',
    description:
      'Chinese EV consumer research for Chinese EV brands in the Gulf: what Saudi and UAE teams must test on charging, TCO and aftersales before a 2026 launch.',
  },
  '/bionixus-industries/insights/chinese-ev-brands-saudi-uae-consumer-research': {
    title: 'Chinese EV Consumer Research Saudi UAE (2026 Guide)',
    description:
      'Chinese EV consumer research for Chinese EV brands in the Gulf: what Saudi and UAE teams must test on charging, TCO and aftersales before a 2026 launch.',
  },
  '/blog/market-entry-research-singapore-southeast-asia': {
    title: 'Market Entry Research Singapore: Southeast Asia Guide 2026',
    description:
      'Market entry research for Singapore and Southeast Asia: why a Singapore base is not a proxy for Indonesia or Vietnam, and what to check in each market.',
  },
  '/bionixus-industries/insights/market-entry-research-singapore-southeast-asia': {
    title: 'Market Entry Research Singapore: Southeast Asia Guide 2026',
    description:
      'Market entry research for Singapore and Southeast Asia: why a Singapore base is not a proxy for Indonesia or Vietnam, and what to check in each market.',
  },
  '/blog/brand-tracking-chinese-electronics-brands-middle-east': {
    title: 'Brand Tracking Middle East: Chinese Electronics Brands 2026',
    description:
      'Brand tracking for Chinese phone and electronics brands in the Middle East: what Omdia shipment data misses, and how to track Gulf buyer awareness and NPS.',
  },
  '/bionixus-industries/insights/brand-tracking-chinese-electronics-brands-middle-east': {
    title: 'Brand Tracking Middle East: Chinese Electronics Brands 2026',
    description:
      'Brand tracking for Chinese phone and electronics brands in the Middle East: what Omdia shipment data misses, and how to track Gulf buyer awareness and NPS.',
  },
  '/blog/chinese-suppliers-saudi-giga-projects-research': {
    title: 'Chinese Suppliers Saudi Giga Projects Research 2026',
    description:
      'B2B research for Chinese suppliers on Saudi giga-projects: who decides after the Qiddiya award, local content scores, and how to interview the buyer group.',
  },
  '/bionixus-industries/insights/chinese-suppliers-saudi-giga-projects-research': {
    title: 'Chinese Suppliers Saudi Giga Projects Research 2026',
    description:
      'B2B research for Chinese suppliers on Saudi giga-projects: who decides after the Qiddiya award, local content scores, and how to interview the buyer group.',
  },
  '/blog/chinese-tourists-dubai-research': {
    title: 'Chinese Tourists Dubai Research: Gulf Boards Guide 2026',
    description:
      'Chinese tourist research for Dubai and the Gulf: Saudi arrivals rose 48% in 2025, Dubai has not published a 2026 China split, and what to ask visitors.',
  },
  '/bionixus-industries/insights/chinese-tourists-dubai-research': {
    title: 'Chinese Tourists Dubai Research: Gulf Boards Guide 2026',
    description:
      'Chinese tourist research for Dubai and the Gulf: Saudi arrivals rose 48% in 2025, Dubai has not published a 2026 China split, and what to ask visitors.',
  },
  '/blog/obesity-market-research-kuwait': {
    title: 'Obesity Market Research Kuwait: Who Funds GLP-1s 2026',
    description:
      'Obesity market research Kuwait: who funds GLP-1s, what MOH and private payers need to see, and how BioNixus designs 2026 access studies for brand teams.',
  },
  '/blog/qatar-obesity-glp1-market-research': {
    title: 'Qatar Obesity GLP-1 Market Research: Wegovy to Oral',
    description:
      'Qatar obesity GLP-1 market research after Wegovy and MOPH oral GLP-1 approval: what STEPS, HMC cover and private prices mean for 2026 brand-team studies.',
  },
  '/blog/hematology-market-research-saudi-arabia': {
    title: 'Hematology Market Research Saudi Arabia: Launch 2026',
    description:
      'Hematology market research Saudi Arabia for sickle cell, thalassemia and Casgevy: what pharma must study before a 2026 launch, with sourced access facts.',
  },
  '/blog/rare-disease-market-research-saudi-arabia': {
    title: 'Rare Disease Market Research Saudi Arabia: 2026 Gaps',
    description:
      'Rare disease market research Saudi Arabia: how to size small orphan populations, close evidence gaps, and brief SFDA, NUPCO and CHI before a 2026 launch.',
  },
  '/blog/iqvia-alternative-uae-primary-research': {
    title: 'IQVIA Alternative UAE Primary Research: Keep Audit',
    description:
      'IQVIA alternative UAE primary research for brand teams that keep syndicated audits and add custom physician, payer and patient studies from a Dubai office.',
  },
  '/blog/how-to-choose-healthcare-market-research-agency-saudi-arabia': {
    title: 'Healthcare Market Research Agency Saudi Arabia: 10 Questions',
    description:
      'Ten questions to ask a healthcare market research agency Saudi Arabia: field office, PDPL, SFDA, NUPCO, CHI panels, and what BioNixus puts in writing.',
  },
  '/blog/uae-drug-pricing-ede-takeover-launch-research': {
    title: 'UAE Drug Pricing After EDE Takeover: Launch Research',
    description:
      'UAE drug pricing after the Emirates Drug Establishment takeover: what launch research must prove for first price, May 2026 repricing and payer listing.',
  },
  '/blog/dubai-essential-drug-list-formulary-submission': {
    title: 'Dubai Essential Drug List Formulary Submission 2026',
    description:
      'Dubai Essential Drug List formulary submission: what DDC coding, EBP formulary limits and local evidence an affiliate should commission before listing.',
  },
  '/blog/china-biotech-export-controls-pharma-deals-2026': {
    title: 'China Biotech Export Controls: Pharma Deals 2026',
    description:
      'China biotech export controls, 16 Oct 2026: 40 AI, biotech and solar items. What BD and Gulf access teams should do by 15 Nov.',
  },
  '/blog/kuwait-drug-pricing-2026-decision-62': {
    title: 'Kuwait Drug Pricing 2026: Decision 62 and Launch Evidence',
    description:
      'Kuwait drug pricing under Decision 62/2026: one ceiling price per medicine, GCC reference checks and capped margins. What launch teams must prove first.',
  },
  '/blog/uae-pharmacovigilance-requirements-2026': {
    title: 'UAE Pharmacovigilance Requirements 2026: EDE Update',
    description:
      'UAE pharmacovigilance requirements in 2026: EDE’s updated guideline on QPPV approval, RMPs, PSURs and patient programmes, plus the new 3PL storage route.',
  },
  '/blog/japanese-pharmaceutical-companies-middle-east-entry': {
    title: 'Japanese Pharmaceutical Companies in the Middle East 2026',
    description:
      'How Japanese pharmaceutical companies enter the Middle East: Kyorin’s nine-country partner deal, Sysmex’s Saudi factory plan, and the research to run first.',
  },
  '/blog/mental-health-market-research-saudi-arabia': {
    title: 'Mental Health Market Research Saudi Arabia: CNS Guide 2026',
    description:
      'BioNixus runs mental health market research in Saudi Arabia with psychiatrists, GPs and patients from its Al Khobar partner office and Cairo AMEA office.',
  },
  '/blog/womens-health-market-research-gcc': {
    title: 'Women’s Health Market Research GCC: Fertility, PCOS 2026',
    description:
      'Women’s health market research in the GCC: new fertility deals, PCOS in Thiqa obesity cover and low menopause therapy use. What to ask doctors and patients.',
  },
  '/blog/saudi-diabetes-syndicated-vs-hospital-switching': {
    title: 'Saudi Diabetes Data Misses Hospital Switching',
    description:
      'Saudi diabetes category totals miss which hospital is switching. Primary research is what a launch team still has to answer.',
  },
  '/blog/saudi-hematology-diagnostics-vs-ward-brand-cut': {
    title: 'Saudi Hematology Diagnostics Miss Ward Share',
    description:
      'Saudi hematology diagnostics reports count lab products. Pharma still needs the ward-level brand cut a diagnostics total omits.',
  },
  '/blog/diabetes-market-research-uae-2026-price-cuts': {
    title: 'Diabetes Market Research UAE After 2026 Price Cuts',
    description:
      'Diabetes market research UAE after the 2026 EDE list cuts: what brand teams should commission on price, switching, pharmacy behaviour and payer listing.',
  },
  '/blog/nupco-tender-market-research-saudi-arabia': {
    title: 'NUPCO Tender Market Research for Saudi Oncology 2026',
    description:
      'NUPCO tender market research for Saudi oncology and specialty bids: what vial lists, award ranks and centre facts a 2026 bid team must commission first.',
  },
  '/blog/car-t-saudi-arabia-market-research': {
    title: 'CAR-T Saudi Arabia Market Research at Tertiary Centres',
    description:
      'CAR-T Saudi Arabia market research for ADC and bispecific adoption at KFSHRC and KAMC: centre capacity, P-T and listed vials a 2026 brief must measure.',
  },
  '/blog/saudi-health-insurance-payer-research': {
    title: 'Saudi Health Insurance Payer Research: CHI Formularies',
    description:
      'Saudi health insurance payer research on CHI, the Dhaman formulary and insurer lists: what a 2026 launch team must commission before a private claim pays.',
  },
  '/blog/thiqa-obesity-reimbursement-abu-dhabi': {
    title: 'Thiqa Obesity Reimbursement: Abu Dhabi GLP-1 Policy',
    description:
      'Thiqa obesity reimbursement and Abu Dhabi GLP-1 coverage: DOH BMI gates, 5% weight-loss rules, and what obesity market research UAE must measure in 2026.',
  },
  '/blog/oral-glp-1-uae-market-research': {
    title: 'Oral GLP-1 UAE Market Research After Foundayo 2026',
    description:
      'Oral GLP-1 UAE market research after EDE approved Foundayo on 3 Apr 2026: what brand teams must measure on orforglipron prescriber and patient uptake.',
  },
  '/blog/medicare-globe-model-part-b-account-level-2027': {
    title: "Medicare GLOBE Model: A Guide for Part B Brand Teams",
    description:
      "The Medicare GLOBE Model ties some Part B rebates to prices in 19 countries, but only in areas covering about 25% of Original Medicare. What to plan now.",
  },
  '/blog/rasonque-daraxonrasib-pancreatic-ema-chmp-2026': {
    title: "Rasonque CHMP Opinion: EU Launch Planning | BioNixus",
    description:
      "CHMP backed Rasonque (daraxonrasib) for previously treated metastatic pancreatic cancer after a phased review. What EU launch and access teams should plan.",
  },
  '/blog/gazya-obinutuzumab-lupus-anvisa-brazil-access-2026': {
    title: "Gazya for Lupus in Brazil: Access Planning | BioNixus",
    description:
      "Anvisa approved Gazya (obinutuzumab) for active SLE on 13 Oct 2026. How CONITEC, ANS coverage rules and rheumatology accounts shape access in Brazil.",
  },
  '/blog/orzeyful-oveporexton-narcolepsy-japan-china-launch-2026': {
    title: "ORZEYFUL Launch in Japan and China: Lessons | BioNixus",
    description:
      "Takeda launched ORZEYFUL (oveporexton) for narcolepsy type 1 in Japan and China. What the Japan NHI price file and labels mean for APAC launch planning.",
  },
  '/blog/egypt-eda-decree-480-drug-pricing-2026': {
    title: "EDA Decree 480: Egypt's New Drug Pricing Rules | BioNixus",
    description:
      "Egypt's EDA Decree 480/2026 links repricing to FX, inflation and rates, sets a 15-country basket and a generic ladder. What commercial teams should plan.",
  },
  '/blog/dksh-newbridge-acquisition-mena-launch-market-access': {
    title: 'DKSH to Acquire NewBridge: MENA Launches 2026 | BioNixus',
    description:
      'DKSH agreed to acquire NewBridge Pharmaceuticals for USD 390 million. What the deal means for oncology and rare disease launch and market access planning across 14 MENA markets.',
  },
  '/market-research/usa': {
    title: 'MENA Market Research Company USA: Pharma Fieldwork',
    description:
      'Work is delivered from the BioNixus US office. MENA research for US pharma: GCC physician surveys, Saudi and UAE entry, plus US market entry. $10k–$60k.',
  },
  '/market-research/japan': {
    title: 'Middle East Market Research for Japanese Companies',
    description:
      'Japan-to-GCC research for Japanese affiliates: Saudi and UAE physician surveys, Egypt entry. Delivered from the US, UK, Dubai and Cairo offices. $10k–$60k.',
  },
  '/market-research/china': {
    title: 'Middle East Market Research, Chinese Companies 2026',
    description:
      'China-to-MEA research for Chinese brands: who will buy in Saudi Arabia, the UAE, and Egypt. Delivered from the US, UK, Dubai and Cairo offices. $10k–$60k.',
  },
  '/market-research/singapore': {
    title: 'Singapore MEA Market Research Company | 2026 Guide',
    description:
      'Middle East research for Singapore and APAC HQs: who buys in the Gulf. Delivered from the US, UK, Dubai and Cairo offices. Custom studies are $10k–$60k.',
  },
  '/singapore-ivd-market-access': {
    title: 'Singapore IVD Market Access: HSA, Labs & Hospitals',
    description:
      'Singapore IVD market access: HSA pathways, SingHealth/NUHS/NHG lab algorithms, and assays that stay registered but unused. Primary research. 48h proposal.',
  },
  '/healthcare-market-research/united-states': {
    title: 'Healthcare Market Research in United States | BioNixus',
    description:
      'Healthcare market research in the United States: FDA, CMS, PBM and IRA-aware physician, payer and hospital evidence for launch teams. Proposal in 24 hours.',
  },
  '/healthcare-market-research-usa': {
    title: 'Healthcare Market Research Company in USA | BioNixus',
    description:
      'USA healthcare market research: IRB-compliant HCP surveys, KOL mapping, PBM/CMS payer studies, and HEOR evidence for FDA-aligned US launch teams in 2026.',
  },
  '/pharmaceutical-market-research-usa': {
    title: 'Pharmaceutical Market Research Company in USA | BioNixus',
    description:
      'US pharmaceutical market research: FDA-aligned HCP surveys, PBM and CMS payer studies, IRA impact research, and KOL mapping across major AMCs for 2026.',
  },
  '/usa-healthcare-market-report': {
    title: 'USA Healthcare Market Research Report 2026 | BioNixus',
    description:
      'USA healthcare market at USD 6.017T in 2026 (CMS NHE). FDA pathways, IRA Medicare talks, PBMs, USD 590–640B pharma (BioNixus) and USD 175–200B devices.',
  },
  '/usa-medical-devices-market-report': {
    title: 'USA Medical Devices Market Report 2026 | BioNixus Research',
    description:
      'USA medical devices market at USD 175–200B in 2026 (MDMA/AdvaMed). FDA 510(k)/PMA, CMS DRG and NTAP, GPO/IDN procurement, and BioNixus GCC intelligence.',
  },
  '/healthcare-market-research-singapore': {
    title: 'Healthcare Market Research Company in Singapore | BioNixus',
    description:
      'BioNixus is a healthcare market research company in Singapore — HBRA-compliant HCP surveys, payer landscape analysis, KOL mapping, and health outcomes.',
  },
  '/pharmaceutical-market-research-singapore': {
    title: 'Pharmaceutical Market Research Singapore | BioNixus',
    description:
      'Pharmaceutical market research in Singapore: HSA-aware HCP surveys, KOL mapping, ACE payer research and MOH drug subsidy studies across SingHealth, NUHS, NHG.',
  },
  '/singapore-medtech-market-research': {
    title: 'MedTech Market Research Company in Singapore | BioNixus',
    description:
      'MedTech market research in Singapore: HSA-aware hospital procurement research, clinician adoption studies, KOL mapping and device competitive intelligence.',
  },
  '/singapore-medtech-manufacturing-market': {
    title: 'Singapore MedTech Manufacturing Market Research | BioNixus',
    description:
      'Singapore MedTech manufacturing: who builds devices in Tuas and Woodlands, HSA manufacturing licences, CDMO capacity and ASEAN export routing. Primary research.',
  },
  '/singapore-healthcare-market-report': {
    title: 'Singapore Healthcare Market Report 2026 | BioNixus',
    description:
      'Singapore healthcare market at USD 30B in 2026: HSA abridged registration, ACE cost-effectiveness reviews, MediShield Life and the Biopolis life sciences hub.',
  },
  '/singapore-medical-devices-market-report': {
    title: 'Singapore Medical Devices Market Report 2026 | BioNixus',
    description:
      'Singapore medical devices market at USD 2.5B in 2026, growing 7% CAGR. HSA Class A–D registration, Access Consortium, ASEAN regional distribution hub.',
  },
  '/singapore-pharmaceutical-market': {
    title: 'Singapore Pharmaceutical Market Intelligence 2026 | BioNixus',
    description:
      'Singapore pharmaceutical market intelligence — HSA registration, ACE HTA, MOH SDL/MAF subsidy listing, SingHealth/NUHS/NHG cluster dynamics, and APAC hub.',
  },
};

/**
 * @param {string} pathname
 * @returns {{ title: string; description: string } | null}
 */
export function getCtrSeo(pathname) {
  const clean = String(pathname || '/')
    .split('?')[0]
    .split('#')[0] || '/';
  const path = clean === '/' ? '/' : clean.replace(/\/+$/, '');
  return CTR_SEO_BY_PATH[path] || null;
}

export function isCtrSeoPath(pathname) {
  return Boolean(getCtrSeo(pathname));
}
