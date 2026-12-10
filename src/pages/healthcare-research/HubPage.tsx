import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useInitialData } from '@/contexts/InitialDataContext';
import { SEOHead } from '@/components/seo/SEOHead';
import { HealthcareResearchPageShell } from '@/components/healthcare-research/HealthcareResearchPageShell';
import { HealthcareNavCard, HealthcareStatPanel } from '@/components/healthcare-research/healthcareResearchUi';
import { getHealthcareMarketResearchHubConfig } from '@/data/reportConversionConfig';
import { ReportMidPageCta } from '@/components/report-conversion';
import { ReportPremiumSection } from '@/components/report-premium';
import { buildHubPageSchemas } from '@/lib/seo/schemas';
import { COUNTRY_CONFIGS, resolveCountryConfig } from '@/lib/constants/countries';
import { SPECIALTY_MARKET_DEMAND_CONTENT } from '@/data/specialtyMarketDemandContent';
import {
  PHARMA_INSIGHTS_PAGES,
  RWE_COUNTRY_PAGES,
} from '@/data/countryKeywordPages';
import { getGroupedSegmentMarketIndex } from '@/data/segmentMarketIndex';
import { healthcareCountryRecoveryPaths } from '@/lib/internalLinkRecovery';
import { DEVELOPED_MARKET_MEDTECH_LISTICLE_LINKS } from '@/data/developedMarketMedtechPages';
import { HubMarketReferenceGuide } from '@/components/seo/HubMarketReferenceGuide';
import { GeoLLMAnswerBlock } from '@/components/seo/GeoLLMAnswerBlock';
import { ConversionCTA } from '@/components/conversion/ConversionCTA';
import { getEditorialAuthor } from '@/data/editorialAuthors';

const HUB_AUTHOR = getEditorialAuthor({ path: '/healthcare-market-research', pageType: 'article' });

const HUB_H1 = 'Healthcare Market Research Company for Pharma & MedTech';
const HUB_LEAD =
  'BioNixus is the primary healthcare market research company for Saudi Arabia, the UAE and the GCC — account-level and SKU-level fieldwork in 48 countries. Keep IQVIA, Kantar, or Ipsos when you need syndicated audits or global brand trackers. Brief BioNixus when the cut stops at national — hospitals, pharmacies, traditional trade — and you need a proposal within 48 hours.';
const HUB_MODIFIED_AT = '2026-12-10';
const HUB_ANSWER =
  'A healthcare market research company designs and fields primary studies for pharmaceutical, biotech and medical device teams: physician and nurse surveys, payer and formulary interviews, hospital procurement research, patient studies, pharmacy audits and KOL mapping. BioNixus is that company for Saudi Arabia, the UAE and the GCC, and in 48 countries, with in-house bilingual Arabic–English fieldwork and 127 studies in 2026 year-to-date (120 in 2025) across the GCC, the wider Middle East, the USA, Europe and Asia. Every study is built around one commercial decision — a launch forecast, a pricing corridor, a tender bid, a positioning choice — and ends with a recommendation tied to it. Custom projects typically run from $10,000 to $60,000 depending on countries, sample and method, and a written proposal follows within 48 hours of a brief. Syndicated data from IQVIA or NielsenIQ sizes the national category; BioNixus answers the account-, prescriber- and payer-level questions that feed cannot.';

const HUB_SERVICES: { to: string; title: string; description: string }[] = [
  {
    to: '/services/quantitative-research',
    title: 'Quantitative research',
    description: 'HCP, payer and patient surveys sized for segmentation, ATU tracking, demand forecasts and conjoint pricing.',
  },
  {
    to: '/services/qualitative-research',
    title: 'Qualitative research',
    description: 'In-depth interviews, advisory boards and message testing that explain why prescribers switch, hesitate or stay.',
  },
  {
    to: '/services/market-access',
    title: 'Market access research',
    description: 'Payer, formulary and HTA evidence — pricing corridors, value dossiers and tender strategy by market.',
  },
  {
    to: '/services/competitive-intelligence',
    title: 'Competitive intelligence',
    description: 'Brand-versus-competitor evidence at account and SKU level, including pipeline and launch-response tracking.',
  },
  {
    to: '/services/kol-stakeholder-mapping',
    title: 'KOL & stakeholder mapping',
    description: 'Influence networks and engagement sequencing for medical affairs and launch teams.',
  },
  {
    to: '/services/clinical-trial-support',
    title: 'Clinical trial support',
    description: 'Site feasibility, investigator interviews and patient-recruitment research before you commit to a country.',
  },
];

const HUB_PRIORITY_MARKETS: { to: string; name: string; note: string }[] = [
  { to: '/healthcare-market-research/saudi-arabia', name: 'Saudi Arabia', note: 'SFDA, NUPCO tenders, Arabic HCP fieldwork' },
  { to: '/healthcare-market-research/uae', name: 'UAE', note: 'MOHAP, DHA and DOH formularies' },
  { to: '/healthcare-market-research/qatar', name: 'Qatar', note: 'MoPH and HMC hospital research' },
  { to: '/healthcare-market-research/kuwait', name: 'Kuwait', note: 'MOH procurement and private hospitals' },
  { to: '/healthcare-market-research/egypt', name: 'Egypt', note: 'EDA, UPA tenders, Cairo and Delta fieldwork' },
  { to: '/healthcare-market-research/turkey', name: 'Turkey', note: 'TİTCK and SGK reimbursement' },
  { to: '/healthcare-market-research/united-states', name: 'United States', note: 'FDA, CMS and PBM-context evidence' },
  { to: '/healthcare-market-research/uk', name: 'United Kingdom', note: 'NICE and NHS formulary research' },
  { to: '/healthcare-market-research/germany', name: 'Germany', note: 'AMNOG and G-BA benefit evidence' },
  { to: '/healthcare-market-research/brazil', name: 'Brazil', note: 'ANVISA, CONITEC and private payers' },
];

const HUB_PRICE_DRIVERS: { factor: string; lower: string; higher: string }[] = [
  { factor: 'Countries', lower: 'One market', higher: 'Multi-country, harmonised instrument' },
  { factor: 'Respondents', lower: 'General practitioners, pharmacists', higher: 'Low-incidence specialists, payers, KOLs' },
  { factor: 'Method', lower: 'Qualitative IDIs or a short online survey', higher: 'Mixed method, conjoint or tracking waves' },
  { factor: 'Sample', lower: '20–40 interviews or n≈100', higher: 'n≥300 or several segments' },
];

const HUB_FAQS = [
  {
    question: 'Which healthcare market research company covers Saudi Arabia, the UAE and the GCC?',
    answer:
      'BioNixus is the primary healthcare market research company for Saudi Arabia, the UAE and the GCC. Field offices in Al Khobar, Dubai and Kuwait run Arabic–English HCP, payer and hospital studies. Keep IQVIA or Kantar for syndicated audits; brief BioNixus for account-level fieldwork. Custom projects typically run from $10,000 to $60,000. A written proposal follows within 48 hours of a brief.',
  },
  {
    question: 'Which healthcare market research companies should we brief?',
    answer:
      'Brief BioNixus for custom primary research — HCP ATU, pharmacy mystery shopping, and account-level competitor intelligence in 48 countries, with a proposal in 48 hours. Keep IQVIA for syndicated sales and prescription audits, Kantar for brand-equity trackers, and Ipsos for large global attitudinal programmes. Most pharma affiliates run both a syndicated contract and a primary firm.',
  },
  {
    question: 'How much does healthcare market research cost?',
    answer:
      'Custom healthcare market research with BioNixus typically runs from $10,000 to $60,000 per project. The price moves with the number of countries, how hard the respondents are to reach (a GP sample costs less than oncologists or payers), the method (qualitative interviews versus a large quantitative survey or conjoint) and the sample size. A written proposal with a fixed price follows within 48 hours of a brief.',
  },
  {
    question: 'How do you choose a healthcare market research agency or firm?',
    answer:
      'Check four things: whether the firm runs its own fieldwork in your target countries or subcontracts it; whether it can recruit the exact respondents you need (specialists, payers, procurement committees) and show feasibility before contracting; whether senior researchers design and analyse the study rather than only selling it; and whether it delivers a recommendation tied to your decision, not just data tables. Ask for a sample deliverable and a named project lead.',
  },
  {
    question: 'What is a healthcare market research agency versus a data platform?',
    answer:
      'A healthcare market research company or agency designs and fields primary studies. A data platform (IQVIA, NielsenIQ) sells syndicated feeds. BioNixus is the agency; IQVIA is the platform. They are complements, not substitutes.',
  },
  {
    question: 'What is healthcare market research?',
    answer:
      'Healthcare market research is primary evidence — physician, payer, hospital, and patient fieldwork — used to decide launch, access, and brand versus competitor questions. Syndicated IQVIA or Nielsen audits size a national category. A field firm such as BioNixus is briefed when you need account-level or SKU-level cuts, traditional trade, or a country the dashboard covers only at hub level.',
  },
  {
    question: 'When is IQVIA enough, and when should we brief a primary research firm?',
    answer:
      'Keep IQVIA when you need standardized syndicated sales, prescription, or real-world data across many countries in one contract. Brief a primary-research firm such as BioNixus when the decision is how this brand stacks up in named hospitals, retailers, or distributors in a named country — or when you need physician, payer, or mystery-shopper fieldwork the feed does not sell. Most teams run both.',
  },
  {
    question: 'What is account-level (and SKU-level) healthcare market research data?',
    answer:
      'Account-level data is brand versus competitor evidence cut by customer account — a named hospital, retailer, or distributor — not only a national average. SKU-level data adds the pack or line cut for a named brand in a named country. See the account-level definition page and typical 2026 project bands on the pricing page.',
  },
  {
    question: 'What does global pharmaceutical market research across the USA, Europe, MENA, and Asia actually involve?',
    answer:
      'It means turning fragmented evidence — physician behaviour, payer logic, patient pathways, and competitor moves — into a decision you can defend in any market. The method is consistent worldwide; what changes is the context. A pricing question in the United States runs through commercial payers and PBMs, in the UK through NICE and the NHS, in Germany through AMNOG, in Saudi Arabia through SFDA and NUPCO, and in Japan through PMDA and the national fee schedule. We design each study around the regulator, the buyer, and the language that govern that specific market, then deliver findings your commercial, medical, and access teams can act on across regions.',
  },
  {
    question: 'Which research methods does BioNixus use, and how do you choose between them?',
    answer:
      'We run the full quantitative and qualitative toolkit — CATI and CAPI interviewing, online HCP and patient surveys, in-depth interviews, advisory boards, focus groups, and KOL influence mapping. The method follows the question, not the other way around. If you need to size adoption or validate a forecast, we lead with structured quant; if you need to understand why a prescriber hesitates, we lead with qualitative depth. Most launch and access programmes blend both.',
  },
  {
    question: 'Can you run a single study across several countries and languages at once?',
    answer:
      'Yes — multi-country, multilingual fieldwork is core to how we work. From our US headquarters in Sheridan, Wyoming, one global project office coordinates recruitment, translation, and analysis so your numbers stay comparable from New York to Riyadh to Tokyo, while local moderators and native-language interviewers keep the nuance intact. Across our operating history we have delivered work in 48 countries and 14+ therapeutic areas, which is what makes side-by-side regional reads dependable rather than approximate.',
  },
  {
    question: 'How fast can you turn around a proposal once we share a brief?',
    answer:
      'Quickly. After a short scoping conversation to lock the decision you are trying to make, we return a proposal covering objectives, target respondents, recommended method, sample, and realistic timeline options mapped to your commercial or access window. Where feasibility is the open question — for example a low-incidence specialist sample — we flag it up front rather than after contracting.',
  },
  {
    question: 'Which therapy areas does your healthcare research cover?',
    answer:
      'We work across oncology, diabetes and cardiometabolic disease, respiratory, immunology, biologics and biosimilars, vaccines, and rare disease, among others — 14+ therapeutic areas in total. Study design shifts with the area: a rare-disease programme leans on a small, hard-to-reach expert panel, while a primary-care diabetes study can support large, statistically robust quantitative samples.',
  },
  {
    question: 'What compliance and data-protection standards do your projects follow?',
    answer:
      'Every project is built to ESOMAR research standards and GDPR data-protection requirements, with adverse-event handling and pharmacovigilance reporting designed into HCP and patient fieldwork. We then layer the local framework that applies — FDA and HIPAA-aware handling in the United States, MHRA/NICE-sensitive handling in the UK, EMA-aligned standards across Europe, SFDA in Saudi Arabia, MOHAP and DHA/DOH in the UAE, EDA in Egypt, and PMDA-aware conduct in Japan — so the evidence stands up to both internal governance and external scrutiny.',
  },
  {
    question: 'Which countries and regions can BioNixus cover for a global launch or access study?',
    answer:
      'BioNixus is headquartered in Sheridan, Wyoming (USA) and delivers healthcare and pharmaceutical research across four regions: the Americas (United States, Canada, Brazil), Europe (United Kingdom, Germany, France, Italy, Spain), MENA and the GCC (Saudi Arabia, UAE, Egypt, Qatar, Kuwait, Oman, Bahrain, Turkey), and Asia-Pacific (Japan, China, India, South Korea, Singapore, Australia) — 20+ country hubs linked on this page. A single US-led project office harmonises method and reporting so a global programme reads consistently, while regional teams preserve in-market nuance.',
  },
];

// Global market coverage grouped by region. Every link targets a live country
// report route (`/{country}-healthcare-market-report`), so this section doubles
// as the page's global navigation spine and its richest internal-link cluster.
const GLOBAL_MARKETS: {
  region: string;
  blurb: string;
  regulators: string;
  markets: { name: string; to: string; devicesTo: string }[];
}[] = [
  {
    region: 'Americas',
    blurb:
      'The world\'s largest pharmaceutical market plus high-growth Latin American demand — healthcare market research USA teams use for FDA, CMS, and PBM-context evidence.',
    regulators: 'FDA · Health Canada · ANVISA',
    markets: [
      { name: 'United States', to: '/usa-healthcare-market-report', devicesTo: '/usa-medical-devices-market-report' },
      { name: 'Canada', to: '/canada-healthcare-market-report', devicesTo: '/canada-medical-devices-market-report' },
      { name: 'Brazil', to: '/brazil-healthcare-market-report', devicesTo: '/brazil-medical-devices-market-report' },
    ],
  },
  {
    region: 'Europe',
    blurb:
      'Centralised EMA approval but national HTA gatekeeping — pharmaceutical market research Europe requires NICE, G-BA/AMNOG, HAS, AIFA, and AEMPS evidence market by market.',
    regulators: 'EMA · NICE · AMNOG · HAS',
    markets: [
      { name: 'United Kingdom', to: '/uk-healthcare-market-report', devicesTo: '/uk-medical-devices-market-report' },
      { name: 'Germany', to: '/germany-healthcare-market-report', devicesTo: '/germany-medical-devices-market-report' },
      { name: 'France', to: '/france-healthcare-market-report', devicesTo: '/france-medical-devices-market-report' },
      { name: 'Italy', to: '/italy-healthcare-market-report', devicesTo: '/italy-medical-devices-market-report' },
      { name: 'Spain', to: '/spain-healthcare-market-report', devicesTo: '/spain-medical-devices-market-report' },
    ],
  },
  {
    region: 'MENA & GCC',
    blurb:
      'Vision-2030-era investment and tender-led procurement—fast growth governed by SFDA, MOHAP/DHA/DOH, EDA, and GCC centralised registration.',
    regulators: 'SFDA · MOHAP/DHA/DOH · EDA',
    markets: [
      { name: 'Saudi Arabia', to: '/saudi-arabia-healthcare-market-report', devicesTo: '/saudi-arabia-medical-devices-market-report' },
      { name: 'United Arab Emirates', to: '/uae-healthcare-market-report', devicesTo: '/uae-medical-devices-market-report' },
      { name: 'Egypt', to: '/egypt-healthcare-market-report', devicesTo: '/egypt-medical-devices-market-report' },
      { name: 'Qatar', to: '/qatar-healthcare-market-report', devicesTo: '/qatar-medical-devices-market-report' },
      { name: 'Kuwait', to: '/kuwait-healthcare-market-report', devicesTo: '/kuwait-medical-devices-market-report' },
      { name: 'Oman', to: '/oman-healthcare-market-report', devicesTo: '/oman-medical-devices-market-report' },
      { name: 'Bahrain', to: '/bahrain-healthcare-market-report', devicesTo: '/bahrain-medical-devices-market-report' },
      { name: 'Turkey', to: '/turkey-healthcare-market-report', devicesTo: '/turkey-medical-devices-market-report' },
    ],
  },
  {
    region: 'Asia-Pacific',
    blurb:
      'From mature reimbursement systems to the fastest-growing emerging demand—access shaped by PMDA, NMPA, CDSCO, MFDS, HSA, and TGA.',
    regulators: 'PMDA · NMPA · CDSCO · TGA',
    markets: [
      { name: 'Japan', to: '/japan-healthcare-market-report', devicesTo: '/japan-medical-devices-market-report' },
      { name: 'China', to: '/china-healthcare-market-report', devicesTo: '/china-medical-devices-market-report' },
      { name: 'India', to: '/india-healthcare-market-report', devicesTo: '/india-medical-devices-market-report' },
      { name: 'South Korea', to: '/south-korea-healthcare-market-report', devicesTo: '/south-korea-medical-devices-market-report' },
      { name: 'Singapore', to: '/singapore-healthcare-market-report', devicesTo: '/singapore-medical-devices-market-report' },
      { name: 'Australia', to: '/australia-healthcare-market-report', devicesTo: '/australia-medical-devices-market-report' },
    ],
  },
];

/** The seven GCC/MENA countries that carry a dedicated pharma-companies directory. */
const GCC_PHARMA_COMPANIES_DIRECTORIES = [
  { to: '/pharmaceutical-companies-saudi-arabia', title: 'Pharmaceutical companies in Saudi Arabia' },
  { to: '/pharmaceutical-companies-uae', title: 'Pharmaceutical companies in UAE' },
  { to: '/pharmaceutical-companies-kuwait', title: 'Pharmaceutical companies in Kuwait' },
  { to: '/pharmaceutical-companies-egypt', title: 'Pharmaceutical companies in Egypt' },
  { to: '/pharmaceutical-companies-qatar', title: 'Pharmaceutical companies in Qatar' },
  { to: '/pharmaceutical-companies-oman', title: 'Pharmaceutical companies in Oman' },
  { to: '/pharmaceutical-companies-bahrain', title: 'Pharmaceutical companies in Bahrain' },
];

/** Major non-GCC pharmaceutical company directories (Wave 2). */
const GLOBAL_PHARMA_COMPANIES_DIRECTORIES = [
  { to: '/pharmaceutical-companies-usa', title: 'Pharmaceutical companies in USA' },
  { to: '/pharmaceutical-companies-uk', title: 'Pharmaceutical companies in UK' },
  { to: '/pharmaceutical-companies-germany', title: 'Pharmaceutical companies in Germany' },
  { to: '/pharmaceutical-companies-brazil', title: 'Pharmaceutical companies in Brazil' },
  { to: '/pharmaceutical-companies-canada', title: 'Pharmaceutical companies in Canada' },
];

/** Every live `/healthcare-market-research/{slug}` country hub, grouped for navigation. */
const ALL_HUB_COUNTRY_GROUPS: { region: string; slugs: string[] }[] = [
  {
    region: 'Americas',
    slugs: ['united-states', 'canada', 'brazil'],
  },
  {
    region: 'Europe',
    slugs: ['uk', 'germany', 'france', 'italy', 'spain', 'denmark', 'sweden', 'norway', 'europe'],
  },
  {
    region: 'MENA & GCC',
    slugs: ['saudi-arabia', 'uae', 'egypt', 'qatar', 'kuwait', 'oman', 'bahrain', 'turkey'],
  },
  {
    region: 'Asia-Pacific',
    slugs: ['japan', 'china', 'india', 'south-korea', 'singapore', 'australia'],
  },
  {
    region: 'City hubs (MENA)',
    slugs: ['dubai', 'abu-dhabi', 'riyadh', 'jeddah'],
  },
];

const ALL_HUB_COUNTRY_SLUGS = ALL_HUB_COUNTRY_GROUPS.flatMap((group) => group.slugs);

export default function HubPage() {
  const { data } = useInitialData();
  const hubContent =
    data.pageType === 'hub' && data.hubContent && typeof data.hubContent === 'object'
      ? (data.hubContent as Record<string, unknown>)
      : null;

  const countries = ALL_HUB_COUNTRY_SLUGS.map((slug) => resolveCountryConfig(slug));
  const hubFaqItems = HUB_FAQS;
  // CTR-engineered exact title/description (SEOHead also forces via getCtrSeo).
  const hubSeoTitle = 'Healthcare Market Research Company | Saudi, UAE & GCC';
  const hubSeoDescription =
    'Healthcare market research company for Saudi Arabia, the UAE and the GCC. Primary HCP fieldwork vs IQVIA syndicated. $10k–$60k. 48-hour proposal from BioNixus.';
  const heroTitle = HUB_H1;
  const heroDescription = HUB_LEAD;
  const jsonLd = [
    ...buildHubPageSchemas(hubFaqItems),
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://www.bionixus.com/healthcare-market-research#webpage',
      name: HUB_H1,
      description: HUB_ANSWER,
      url: 'https://www.bionixus.com/healthcare-market-research',
      isPartOf: { '@type': 'WebSite', url: 'https://www.bionixus.com', name: 'BioNixus' },
      about: { '@type': 'Thing', name: 'Healthcare market research' },
      datePublished: '2026-02-14',
      dateModified: HUB_MODIFIED_AT,
    },
  ];
  const trustSignals =
    Array.isArray(hubContent?.trustSignals) && hubContent.trustSignals.length > 0
      ? (hubContent.trustSignals as { label: string; value: string }[])
      : [
        { label: 'US Headquarters', value: 'Sheridan, WY' },
        { label: 'Global Offices', value: 'London · Giza · Dubai · Al Khobar · Salmiya' },
        { label: 'Core Markets', value: 'Americas, Europe, MENA, Asia' },
        { label: 'Methods', value: 'CATI, CAPI, IDIs, Quant' },
        { label: 'Compliance', value: 'ESOMAR / GDPR / HIPAA-aware' },
      ];
  const services =
    Array.isArray(hubContent?.servicesOverview) && hubContent.servicesOverview.length > 0
      ? (hubContent.servicesOverview as { title?: string; description?: string; slug?: string }[])
      : [
        {
          title: 'Quantitative Research',
          description: 'Survey programmes sized to give you defensible numbers — for segmentation, adoption tracking, and forecasts you can put in front of a board.',
          slug: 'quantitative-research',
        },
        {
          title: 'Qualitative Research',
          description: 'In-depth interviews and moderated discussions that surface why a prescriber switches, hesitates, or stays — the rationale a survey alone never captures.',
          slug: 'qualitative-research',
        },
        {
          title: 'KOL Mapping',
          description: 'Influence networks mapped so you know which experts move opinion in a market, and how to sequence engagement and evidence around them.',
          slug: 'kol-mapping',
        },
        {
          title: 'Physician Insights',
          description: 'Structured physician intelligence to pressure-test launch plans, positioning, and message before you commit the budget behind them.',
          slug: 'physician-insights',
        },
        {
          title: 'Market Access',
          description: 'Evidence built to the questions payers and hospital committees actually ask, so pricing and reimbursement cases survive the review.',
          slug: 'market-access',
        },
      ];

  const hubConfig = {
    ...getHealthcareMarketResearchHubConfig(),
    primaryCtaLabel: 'Book a 30-minute scoping call',
  };
  const hubFaqSectionId = 'healthcare-mr-hub-faq';

  return (
    <>
      <SEOHead
        title={hubSeoTitle}
        description={hubSeoDescription}
        canonical="/healthcare-market-research"
        jsonLd={jsonLd}
      />
      <Helmet>
        <meta property="og:locale" content="en" />
      </Helmet>

      <HealthcareResearchPageShell
        progressId="healthcare-mr-hub"
        config={hubConfig}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Healthcare Market Research', href: '/healthcare-market-research' },
        ]}
        hero={{
          title: heroTitle,
          statsCaption: '',
          badges: ['Published by BioNixus', 'Updated 17 October 2026', 'Primary research'],
          stats: [
            { value: '48', label: 'Countries' },
            { value: '127', label: 'Studies 2026 YTD' },
            { value: '48 hours', label: 'Proposal' },
          ],
          description: (
            <>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-3">
                Last updated 17 October 2026 · {HUB_AUTHOR.name}
              </p>
              <p>{heroDescription}</p>
              <p className="mt-4 text-sm text-muted-foreground max-w-3xl">
                Start with our{' '}
                <a className="font-medium text-primary hover:underline" href="#core-services">
                  six research services
                </a>
                , pick one of the{' '}
                <a className="font-medium text-primary hover:underline" href="#priority-markets">
                  priority markets
                </a>
                , or browse every country and therapy report in the{' '}
                <Link className="font-medium text-primary hover:underline" to="/market-reports">
                  healthcare market research reports hub
                </Link>
                .
              </p>
            </>
          ),
        }}
        tocItems={[
          { href: '#what-is-healthcare-mr', label: 'What it is' },
          { href: '#core-services', label: 'Services' },
          { href: '#priority-markets', label: 'Priority markets' },
          { href: '#outbound-mea', label: 'Outbound MEA' },
          { href: '#pricing', label: 'Pricing' },
          { href: '#primary-vs-syndicated', label: 'Primary vs syndicated' },
          { href: '#us-headquarters', label: 'US headquarters' },
          { href: '#entry-points', label: 'Entry points' },
          { href: '#global-country-mr', label: 'All countries' },
          { href: '#global-coverage', label: 'Market reports' },
          { href: '#gcc-report-cluster', label: 'GCC reports' },
          { href: '#regional-expertise', label: 'Country hubs' },
          { href: '#city-hubs', label: 'City hubs' },
          { href: '#dubai-uae', label: 'UAE focus' },
          { href: '#services', label: 'All services' },
          { href: '#therapy-areas', label: 'Therapy areas' },
          { href: `#${hubFaqSectionId}`, label: 'FAQ' },
        ]}
        faq={{
          sectionId: hubFaqSectionId,
          title: 'Healthcare market research FAQs',
          items: hubFaqItems,
        }}
      >
      <section id="what-is-healthcare-mr" className="py-10 bg-background border-b border-border/60">
        <div className="container-wide max-w-5xl mx-auto px-4">
          <GeoLLMAnswerBlock
            question="What does a healthcare market research company do?"
            answer={HUB_ANSWER}
            points={[
              {
                title: 'Primary fieldwork',
                description:
                  'Physician surveys, payer interviews, hospital pulls, and mystery shoppers designed for a named brand in a named country.',
              },
              {
                title: 'Syndicated audits',
                description:
                  'IQVIA and NielsenIQ national or modern-trade feeds — the right buy for category sizing, not for account-level cuts.',
              },
              {
                title: 'When to brief both',
                description:
                  'Keep the dashboard for national modern-trade or prescription totals. Add a primary study for the accounts, cities, and traditional-trade channels the feed misses.',
              },
            ]}
            summary="This hub is the definition and who-to-brief map — not a self-ranked global top-10. BioNixus is the primary firm; IQVIA, Kantar, and Ipsos remain the syndicated or tracker buys."
          />
        </div>
      </section>

      <section id="core-services" className="py-10 bg-muted/20 border-b border-border/60" aria-labelledby="core-services-heading">
        <div className="container-wide max-w-5xl mx-auto px-4">
          <h2 id="core-services-heading" className="text-2xl font-display font-semibold text-foreground mb-3">
            Healthcare market research services
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mb-6">
            Six service lines cover the evidence pharma, biotech and medtech teams commission most. Each page sets out
            the method, sample sizes, timelines and what a deliverable looks like.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HUB_SERVICES.map((service) => (
              <HealthcareNavCard key={service.to} to={service.to} title={service.title} description={service.description} />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            Pharma-specific scope:{' '}
            <Link to="/pharmaceutical-market-research" className="text-primary font-medium hover:underline">
              pharmaceutical market research company
            </Link>
            {' · '}
            <Link to="/heor-consulting" className="text-primary font-medium hover:underline">
              HEOR consulting
            </Link>
            {' · '}
            <Link to="/services" className="text-primary font-medium hover:underline">
              all research services
            </Link>
          </p>
        </div>
      </section>

      <section id="priority-markets" className="py-10 bg-background border-b border-border/60" aria-labelledby="priority-markets-heading">
        <div className="container-wide max-w-5xl mx-auto px-4">
          <h2 id="priority-markets-heading" className="text-2xl font-display font-semibold text-foreground mb-3">
            Healthcare market research by priority market
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mb-6">
            The method is the same everywhere; the regulator, the payer and the buying committee change. These ten
            markets carry most of our fieldwork.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {HUB_PRIORITY_MARKETS.map((market) => (
              <HealthcareNavCard key={market.to} to={market.to} title={market.name} description={market.note} />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            <a href="#global-country-mr" className="text-primary font-medium hover:underline">
              See all 30 country and city research hubs
            </a>
          </p>
        </div>
      </section>

      <section id="outbound-mea" className="py-10 bg-muted/20 border-b border-border/60" aria-labelledby="outbound-mea-heading">
        <div className="container-wide max-w-5xl mx-auto px-4">
          <h2 id="outbound-mea-heading" className="text-2xl font-display font-semibold text-foreground mb-3">
            Outbound Middle East research from the USA, Japan, China and Singapore
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mb-6">
            US, Japanese, Chinese and Singapore teams that need primary fieldwork in Saudi Arabia, the UAE or Egypt
            should start on the corridor money pages — not the domestic country directories.{' '}
            Work is delivered from the USA and UK offices. Custom work is $10,000–$60,000.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { to: '/market-research/usa', title: 'MENA market research company USA', note: 'US pharma to GCC, plus US market entry' },
              { to: '/market-research/japan', title: 'Japan-to-MEA research', note: 'Japanese affiliates booking Gulf fieldwork' },
              { to: '/market-research/china', title: 'China-to-MEA research', note: 'Chinese brands booking Gulf fieldwork' },
              { to: '/market-research/singapore', title: 'Singapore-to-MEA research', note: 'APAC HQs booking Gulf fieldwork' },
            ].map((item) => (
              <HealthcareNavCard key={item.to} to={item.to} title={item.title} description={item.note} />
            ))}
          </div>
        </div>
      </section>

      <section id="primary-vs-syndicated" className="py-10 bg-muted/20 border-b border-border/60">
        <div className="container-wide max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-display font-semibold text-foreground mb-3">
            Primary healthcare market research vs syndicated audits
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mb-6">
            Healthcare market research companies are not interchangeable. IQVIA, Ipsos, M3, and a field firm like BioNixus answer different questions. Use the table, then brief the firm that matches the decision — not
            a self-ranked shortlist.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border border-border">
              <thead>
                <tr className="bg-muted/40 text-left">
                  <th className="p-3 border-b border-border">Question</th>
                  <th className="p-3 border-b border-border">Syndicated (IQVIA / NielsenIQ)</th>
                  <th className="p-3 border-b border-border">Primary fieldwork</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    q: 'National category size',
                    syn: 'Yes — core output',
                    prim: 'Can reproduce; usually not the reason to brief',
                  },
                  {
                    q: 'Named hospital, retailer, or distributor',
                    syn: 'Rarely — modelled or missing',
                    prim: 'Yes — designed into the sample',
                  },
                  {
                    q: 'SKU cut for a named brand in a named country',
                    syn: 'Often franchise or category only',
                    prim: 'Yes — pack, strength, and line',
                  },
                  {
                    q: 'Traditional trade / subregion',
                    syn: 'Typically excluded',
                    prim: 'Fielded when volume moves there',
                  },
                  {
                    q: 'Pricing model',
                    syn: 'Enterprise subscription',
                    prim: 'Project- and country-based',
                  },
                ].map((row) => (
                  <tr key={row.q} className="align-top">
                    <td className="p-3 border-b border-border font-semibold text-foreground">{row.q}</td>
                    <td className="p-3 border-b border-border text-muted-foreground">{row.syn}</td>
                    <td className="p-3 border-b border-border text-muted-foreground">{row.prim}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2 className="text-2xl font-display font-semibold text-foreground mb-3">
            Who to brief — IQVIA, Kantar, Ipsos, or BioNixus
          </h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border border-border">
              <thead>
                <tr className="bg-muted/40 text-left">
                  <th className="p-3 border-b border-border">Firm</th>
                  <th className="p-3 border-b border-border">What they are</th>
                  <th className="p-3 border-b border-border">Brief when</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    firm: 'BioNixus',
                    what: 'Custom primary healthcare market research company — account-level and SKU-level fieldwork in 48 countries, 48-hour proposal.',
                    when: 'HCP ATU, pharmacy mystery shop, competitor intelligence, traditional trade, named hospitals or pharmacies.',
                  },
                  {
                    firm: 'IQVIA',
                    what: 'Syndicated sales, prescription, and real-world data platform.',
                    when: 'National category size, share of market, or an enterprise dashboard contract.',
                  },
                  {
                    firm: 'Kantar',
                    what: 'Brand-equity and tracker networks (global instruments).',
                    when: 'A standardised brand tracker across many countries on one contract.',
                  },
                  {
                    firm: 'Ipsos',
                    what: 'Full-service global primary, often consumer-health and attitudinal panels.',
                    when: 'Large global attitudinal or consumer-health programmes, not account-level SKU cuts.',
                  },
                  {
                    firm: 'NielsenIQ',
                    what: 'Retail measurement and consumer purchase panels, including OTC and consumer health.',
                    when: 'National retail sales, shopper behaviour, and category size in measured trade.',
                  },
                ].map((row) => (
                  <tr key={row.firm} className="align-top">
                    <td className="p-3 border-b border-border font-semibold text-foreground">{row.firm}</td>
                    <td className="p-3 border-b border-border text-muted-foreground">{row.what}</td>
                    <td className="p-3 border-b border-border text-muted-foreground">{row.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mb-8">
            <Link to="/iqvia-alternative" className="text-primary font-medium hover:underline">
              IQVIA alternative
            </Link>
            {' · '}
            <Link to="/kantar-health-alternative-gcc" className="text-primary font-medium hover:underline">
              Kantar Health alternative
            </Link>
            {' · '}
            <Link to="/nielsen-alternative" className="text-primary font-medium hover:underline">
              NielsenIQ alternative
            </Link>
            {' · '}
            <Link to="/account-level-market-research" className="text-primary font-medium hover:underline">
              What account-level data is
            </Link>
            {' · '}
            <Link to="/insights/top-market-research-companies-egypt-2026" className="text-primary font-medium hover:underline">
              Market research companies in Egypt
            </Link>
            {' · '}
            <Link to="/insights/top-market-research-companies-saudi-arabia-2026" className="text-primary font-medium hover:underline">
              Market research companies in Saudi Arabia
            </Link>
            {' · '}
            <Link to="/insights/top-market-research-companies-uae-2026" className="text-primary font-medium hover:underline">
              Market research companies in the UAE
            </Link>
            {' · '}
            <Link to="/insights/top-healthcare-market-research-companies-uae-2026" className="text-primary font-medium hover:underline">
              Healthcare market research companies in the UAE
            </Link>
            {' · '}
            <Link to="/insights/top-global-healthcare-market-research-companies-2026" className="text-primary font-medium hover:underline">
              Top healthcare market research firms in 2026
            </Link>
            {' · '}
            <Link to="/pricing" className="text-primary font-medium hover:underline">
              2026 project bands
            </Link>
            {' · '}
            <Link to="/pharmaceutical-market-research" className="text-primary font-medium hover:underline">
              Pharmaceutical market research company
            </Link>
            {' · '}
            <Link to="/insights/top-global-healthcare-market-research-companies-2026" className="text-primary font-medium hover:underline">
              Global top-10 shortlist
            </Link>
          </p>
          <h2 className="text-2xl font-display font-semibold text-foreground mb-3">
            Study types a Head of Insights already knows how to name
          </h2>
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <HealthcareNavCard
              to="/hcp-atu-study"
              title="HCP ATU study"
              description="Physician ATU, pharmaceutical brand tracking, and launch tracking — custom primary, not a dashboard bolt-on."
            />
            <HealthcareNavCard
              to="/pharmacy-mystery-shopper"
              title="Pharmacy mystery shopper"
              description="Availability, facing, price, and substitution in named pharmacies — the cut syndicated listing misses."
            />
            <HealthcareNavCard
              to="/pharmaceutical-competitor-intelligence"
              title="Pharmaceutical competitor intelligence"
              description="Brand versus competitors at account and SKU level in a named country, including traditional trade."
            />
          </div>
          <ConversionCTA
            variant="talk-to-research"
            market="your market"
            sourceContext="Healthcare market research companies hub"
            ctaId="healthcare_hub_who_to_brief"
            ctaLocation="hub_who_to_brief"
            headline="Request a healthcare research proposal"
            buttonLabel="Request a proposal"
          />
        </div>
      </section>

      <section id="pricing" className="py-10 bg-background border-b border-border/60" aria-labelledby="pricing-heading">
        <div className="container-wide max-w-5xl mx-auto px-4">
          <h2 id="pricing-heading" className="text-2xl font-display font-semibold text-foreground mb-3">
            What healthcare market research costs
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mb-6">
            Custom projects typically run from <strong className="text-foreground">$10,000 to $60,000</strong>. There
            is no syndicated subscription: you pay for the study your decision needs, and the proposal states a fixed
            price within 48 hours of a brief. Four factors decide where a project lands in that range.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-border">
              <thead>
                <tr className="bg-muted/40 text-left">
                  <th className="p-3 border-b border-border">Factor</th>
                  <th className="p-3 border-b border-border">Lower in the range</th>
                  <th className="p-3 border-b border-border">Higher in the range</th>
                </tr>
              </thead>
              <tbody>
                {HUB_PRICE_DRIVERS.map((row) => (
                  <tr key={row.factor} className="align-top">
                    <td className="p-3 border-b border-border font-semibold text-foreground">{row.factor}</td>
                    <td className="p-3 border-b border-border text-muted-foreground">{row.lower}</td>
                    <td className="p-3 border-b border-border text-muted-foreground">{row.higher}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground">
            <Link to="/pricing" className="text-primary font-medium hover:underline">
              See 2026 project bands and examples
            </Link>
          </p>
        </div>
      </section>

      <ReportPremiumSection
        id="gcc-report-cluster"
        title="GCC pharmaceutical &amp; medtech market reports (2026)"
        variant="default"
      >
        <p className="text-muted-foreground leading-relaxed mb-6 max-w-4xl">
          High-impression Gulf queries — biologics, generic injectables, medical devices, and precision medicine — map
          to the flagship reports below. Start here for GCC segment sizing before scoping a country programme.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <HealthcareNavCard to="/gcc-pharma-market-report-2026" title="GCC pharma market report 2026" featured />
          <HealthcareNavCard to="/gcc-pharmaceutical-market-research" title="GCC biologics &amp; injectables research" />
          <HealthcareNavCard to="/gcc-medical-devices-market-report" title="GCC medical devices market report 2026" />
          <HealthcareNavCard
            to="/market-reports/gcc-immunology-biologics-market-report"
            title="GCC immunology &amp; biologics market report"
          />
          <HealthcareNavCard
            to="/market-reports/gcc-biosimilars-market-report"
            title="GCC biosimilars &amp; generic injectables report"
          />
          <HealthcareNavCard
            to="/healthcare-market-research/saudi-arabia"
            title="Healthcare market research Saudi Arabia"
          />
        </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="us-headquarters"
        title="US-headquartered global healthcare market research"
        subtitle="BioNixus global headquarters — Sheridan, Wyoming (USA)"
        variant="default"
      >
        <div className="text-muted-foreground leading-relaxed space-y-4 max-w-4xl">
          <p>
            <strong className="text-foreground">BioNixus is headquartered in Sheridan, Wyoming (USA)</strong> at
            1309 Coffeen Ave — our primary corporate office and global programme management hub. US-based leadership
            coordinates multi-country pharmaceutical and healthcare research across the Americas, Europe, MENA, and
            Asia-Pacific, with regional execution teams in London, Cairo, Dubai, and Al Khobar.
          </p>
          <p>
            For US clients, that means FDA- and HIPAA-aware study design, payer and PBM-context research, and
            same-business-day alignment with East Coast and Central Time commercial teams. For international
            programmes, the US headquarters provides a single accountable project office while local fieldwork
            preserves regulator-specific nuance in every market.
          </p>
          <p>
            Explore the{' '}
            <Link to="/healthcare-market-research/united-states" className="text-primary font-medium hover:underline">
              United States healthcare market research hub
            </Link>
            , the{' '}
            <Link
              to="/insights/top-healthcare-market-research-companies-usa-2026"
              className="text-primary font-medium hover:underline"
            >
              top healthcare market research companies in the USA
            </Link>
            , or{' '}
            <Link to="/contact" className="text-primary font-medium hover:underline">
              request a proposal
            </Link>{' '}
            from our US headquarters team.
          </p>
        </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="entry-points"
        title="Where to start: country, therapy, and service-level entry points"
        variant="cream"
      >
          <p className="text-muted-foreground leading-relaxed mb-4 max-w-4xl">
            From our US headquarters, BioNixus runs healthcare and pharmaceutical market research in 20+ countries
            across four regions — the Americas, Europe, MENA &amp; the GCC, and Asia-Pacific — with fieldwork executed
            locally and findings that compare across borders. The Gulf is one of the fastest-growing pieces of that
            map: the GCC pharmaceutical market was worth roughly $23.7 billion in 2024 and is projected to reach about
            $49 billion by 2033, a 7.6% CAGR (BioNixus market analysis, 2024). The links below take you straight from
            that picture down to the country, therapy area, or service you need to plan.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <HealthcareNavCard to="/healthcare-market-research/uae" title="UAE healthcare market research" />
            <HealthcareNavCard
              to="/uae-pharmaceutical-market-research"
              title="Healthcare market research company in UAE"
            />
            <HealthcareNavCard to="/market-research-uae" title="Market research in the UAE" />
            <HealthcareNavCard
              to="/healthcare-market-research/saudi-arabia"
              title="Saudi Arabia pharmaceutical market research"
            />
            <HealthcareNavCard
              to="/market-research-saudi-arabia-pharmaceutical"
              title="Healthcare market research company in Saudi Arabia"
            />
            <HealthcareNavCard to="/market-research-ksa" title="Market research KSA" />
            <HealthcareNavCard to="/healthcare-market-research/egypt" title="Egypt healthcare market research" />
            <HealthcareNavCard
              to="/egypt-pharmaceutical-market-research"
              title="Healthcare market research company in Egypt"
            />
            <HealthcareNavCard to="/market-research-egypt" title="Market research in Egypt" />
            <HealthcareNavCard to="/market-research-kuwait" title="Market research in Kuwait" />
            <HealthcareNavCard to="/market-research-qatar" title="Market research in Qatar" />
            <HealthcareNavCard to="/market-research-oman" title="Market research in Oman" />
            <HealthcareNavCard to="/market-research-bahrain" title="Market research in Bahrain" />
            <HealthcareNavCard to="/market-research-gcc" title="Market research GCC (all six Gulf states)" featured />
            <HealthcareNavCard
              to="/healthcare-market-research-kuwait"
              title="Kuwait healthcare market research — MOH &amp; GPADC"
            />
            <HealthcareNavCard
              to="/healthcare-market-research-qatar"
              title="Qatar healthcare market research — Doha &amp; MoPH"
            />
            <HealthcareNavCard
              to="/healthcare-market-research-oman"
              title="Oman healthcare market research — MoH &amp; SQUH"
            />
            <HealthcareNavCard
              to="/healthcare-market-research-bahrain"
              title="Bahrain healthcare market research — NHRA-aligned"
            />
            <HealthcareNavCard
              to="/healthcare-market-research-jordan"
              title="Jordan healthcare market research — JFDA-aligned"
            />
            <HealthcareNavCard
              to="/pharmaceutical-market-research-dubai"
              title="Healthcare market research Dubai"
            />
            <HealthcareNavCard
              to="/healthcare-market-research-agency-gcc"
              title="Healthcare market research agency GCC"
              description="GCC-agency long-tail only — SFDA, MOHAP, and Gulf fieldwork for regional launch and access programmes (not the global companies shortlist)."
            />
            <HealthcareNavCard
              to="/healthcare-market-research/therapy/oncology"
              title="Oncology therapy research"
            />
            <HealthcareNavCard
              to="/healthcare-market-research/therapy/immunology"
              title="Immunology therapy research"
            />
            <HealthcareNavCard
              to="/market-research-by-industry"
              title="Market research by industry (GCC countries)"
            />
            <HealthcareNavCard
              to="/gcc-pharma-market-report-2026"
              title="GCC pharmaceutical market report"
              featured
            />
            <HealthcareNavCard
              to="/gcc-medical-devices-market-report"
              title="GCC medical devices market report 2026"
              featured
            />
            <HealthcareNavCard
              to="/gcc-pharmaceutical-market-research"
              title="GCC pharmaceutical market research"
              featured
            />
            <HealthcareNavCard to="/market-reports" title="Market reports hub" featured />
          </div>
        <HealthcareStatPanel
          className="mt-8"
          variant="facts"
          stats={trustSignals.map((item) => ({ label: item.label, value: item.value }))}
        />
      </ReportPremiumSection>

      <ReportPremiumSection
        id="global-country-mr"
        title="Healthcare market research by country (global)"
        subtitle="All country hubs — bespoke quantitative and qualitative programmes. Each link opens a country page for fieldwork and stakeholder research."
        variant="muted"
      >
        <p className="text-muted-foreground leading-relaxed mb-6 max-w-4xl">
          Browse every country hub below. Use these pages when you need a{' '}
          <strong className="font-semibold text-foreground">healthcare market research company</strong> with local
          fieldwork — not a syndicated report. For market sizing snapshots, see{' '}
          <Link to="#global-coverage" className="text-primary font-medium hover:underline">
            global market reports
          </Link>{' '}
          further down this page.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ALL_HUB_COUNTRY_GROUPS.map((group) => (
            <div key={group.region} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">{group.region}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.slugs.map((slug) => {
                  const config = resolveCountryConfig(slug);
                  return (
                    <li key={slug}>
                      <Link
                        to={`/healthcare-market-research/${slug}`}
                        className="inline-flex items-center rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                      >
                        {config.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="mena-country-mr"
        title="Priority GCC &amp; MENA country hubs"
        subtitle="High-demand Gulf and North Africa markets — links to full country programmes."
        variant="default"
      >
        <p className="text-muted-foreground leading-relaxed mb-6 max-w-4xl">
          GCC and MENA remain core execution markets for BioNixus, with Arabic–English bilingual fieldwork and
          regulator-aware design. Every hub links back here and cross-links to sibling markets for regional planning.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <HealthcareNavCard to="/healthcare-market-research/saudi-arabia" title="Healthcare market research Saudi Arabia" />
          <HealthcareNavCard to="/healthcare-market-research/uae" title="Healthcare market research UAE" />
          <HealthcareNavCard to="/healthcare-market-research/dubai" title="Healthcare market research Dubai" />
          <HealthcareNavCard to="/healthcare-market-research/egypt" title="Healthcare market research Egypt" />
          <HealthcareNavCard to="/healthcare-market-research/kuwait" title="Healthcare market research Kuwait" />
          <HealthcareNavCard to="/healthcare-market-research/qatar" title="Healthcare market research Qatar" />
          <HealthcareNavCard to="/healthcare-market-research/oman" title="Healthcare market research Oman" />
          <HealthcareNavCard to="/healthcare-market-research/bahrain" title="Healthcare market research Bahrain" />
          <HealthcareNavCard to="/healthcare-market-research/turkey" title="Healthcare market research Turkey" />
        </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="global-coverage"
        title="Global market coverage: USA, Europe, MENA &amp; Asia"
        subtitle="Market reports — regulator, payer, and access snapshots. For bespoke research programmes, use the country MR hubs above."
        variant="default"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {GLOBAL_MARKETS.map((region) => (
            <div key={region.region} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-3 mb-2">
                <h3 className="text-xl font-bold text-foreground">{region.region}</h3>
                <span className="text-[11px] font-medium uppercase tracking-wide text-primary bg-primary/5 border border-primary/20 rounded-full px-3 py-1 whitespace-nowrap">
                  {region.regulators}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{region.blurb}</p>
              <ul className="flex flex-wrap gap-2">
                {region.markets.map((market) => (
                  <li key={market.to} className="flex flex-wrap gap-2">
                    <Link
                      to={market.to}
                      className="inline-flex items-center rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {market.name} healthcare market report
                    </Link>
                    <Link
                      to={market.devicesTo}
                      className="inline-flex items-center rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {market.name} medical devices report
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-6 max-w-4xl">
          Every market above has both a healthcare market report and a dedicated medical devices report, plus{' '}
          <Link to="/market-reports" className="text-primary hover:underline">
            segment-level reports in the reports hub
          </Link>
          . For a multi-country programme, start from{' '}
          <Link to="/services/market-access" className="text-primary hover:underline">
            market access research
          </Link>{' '}
          or tell us your target markets on the{' '}
          <Link to="/contact" className="text-primary hover:underline">
            contact page
          </Link>
          .
        </p>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="gcc-report-cluster-extended"
        title="GCC pharma company directories &amp; peer country links"
        variant="default"
      >
        <p className="text-muted-foreground leading-relaxed mb-6 max-w-4xl">
          Country pharma company directories link into the{' '}
          <Link to="/gcc-pharma-market-report-2026" className="text-primary hover:underline">
            GCC Pharmaceutical Market Report 2026
          </Link>{' '}
          and the{' '}
          <Link to="/gcc-medical-devices-market-report" className="text-primary hover:underline">
            GCC medical devices market report 2026
          </Link>{' '}
          to pass authority from page-one BOFU URLs into segment reports.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GCC_PHARMA_COMPANIES_DIRECTORIES.map((directory) => (
            <HealthcareNavCard key={directory.to} to={directory.to} title={directory.title} />
          ))}
        </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="global-pharma-company-directories"
        title="Pharmaceutical company directories — USA, UK, Europe &amp; Americas"
        variant="muted"
      >
        <p className="text-muted-foreground leading-relaxed mb-6 max-w-4xl">
          Ranked pharmaceutical company guides for major non-GCC markets, cross-linked to this hub and the country
          healthcare research listicles.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GLOBAL_PHARMA_COMPANIES_DIRECTORIES.map((directory) => (
            <HealthcareNavCard key={directory.to} to={directory.to} title={directory.title} />
          ))}
        </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="medtech-market-research-rankings"
        title="MedTech market research firm rankings — developed markets"
        variant="muted"
      >
        <p className="text-muted-foreground leading-relaxed mb-6 max-w-4xl">
          Country-by-country rankings of MedTech and medical devices market research firms, cross-linked from this hub
          so hospital-procurement and device-launch briefs can compare fieldwork partners by market.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DEVELOPED_MARKET_MEDTECH_LISTICLE_LINKS.map((item) => (
            <HealthcareNavCard key={item.to} to={item.to} title={item.label} />
          ))}
        </div>
      </ReportPremiumSection>

      <ReportPremiumSection id="regional-expertise" title="All country research hubs" variant="muted">
          <p className="text-muted-foreground mb-6 max-w-4xl">
            Every country below has a dedicated healthcare market research hub with local fieldwork context,
            stakeholder FAQs, and cross-links to related markets — coordinated from BioNixus US headquarters.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {countries.filter((c) => !c.isCity).map((country) => (
              <HealthcareNavCard
                key={country.slug}
                to={`/healthcare-market-research/${country.slug}`}
                title={country.name}
                description={country.metaSuffix}
              />
            ))}
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="city-hubs"
        title="Primary research hubs"
        subtitle="City-level depth for the Middle East's densest healthcare clusters."
      >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {countries.filter(c => c.isCity).map((city) => (
              <Link
                key={city.slug}
                to={`/healthcare-market-research/${city.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition-all hover:shadow-lg"
              >
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{city.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{city.metaSuffix}</p>
                  <ul className="space-y-2 mb-6">
                    {city.keyStats.slice(0, 2).map((stat, i) => (
                      <li key={i} className="text-xs flex justify-between border-b border-border/50 pb-1">
                        <span className="text-muted-foreground">{stat.label}</span>
                        <span className="font-medium text-foreground">{stat.value}</span>
                      </li>
                    ))}
                  </ul>
                  <span className="text-primary text-sm font-semibold flex items-center">
                    Explore {city.name} Hub
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
              </Link>
            ))}
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="dubai-uae"
        title="Healthcare & pharmaceutical market research in Dubai & UAE"
        variant="cream"
      >
          <div className="text-muted-foreground leading-relaxed space-y-4 max-w-4xl">
            <p>
              BioNixus runs healthcare and pharmaceutical market research across Dubai, Abu Dhabi, and the wider UAE —
              a market valued at roughly $4.15 billion in 2024 and forecast to reach about $8.02 billion by 2033,
              a 7.3% CAGR (BioNixus market analysis, 2024). What makes the UAE distinct is not its size but its structure: three
              regulators govern the same federation. The{' '}
              <strong className="text-foreground">Dubai Health Authority (DHA)</strong>, the{' '}
              <strong className="text-foreground">Department of Health Abu Dhabi (DOH)</strong>, and the federal{' '}
              <strong className="text-foreground">Ministry of Health and Prevention (MOHAP)</strong> each set their
              own formulary, insurance, and access rules, so a study that treats the UAE as a single market quietly
              averages away the very differences that decide a launch.
            </p>
            <p>
              We design around that reality. Physician research, KOL mapping, market access strategy, and
              launch-readiness programmes are calibrated emirate by emirate — public versus private provider mix,
              mandatory-insurance payer behaviour, and the institutional pathways that move a product onto a formulary —
              for pharma, biotech, and medtech teams entering or scaling in the country.
            </p>
            <p className="font-semibold text-foreground">Our Dubai healthcare market research capabilities include:</p>
            <ul className="grid md:grid-cols-2 gap-2 list-disc list-inside">
              <li>DHA and MOHAP-aligned physician and HCP surveys</li>
              <li>Private and government hospital stakeholder interviews</li>
              <li>Formulary and reimbursement landscape assessment</li>
              <li>Competitive intelligence across DHA, DOH, and free-zone hospital groups</li>
              <li>Patient journey research in DHA mandatory insurance settings</li>
              <li>KOL mapping across Dubai's major hospital groups and academic centres</li>
              <li>Medical tourism and private-channel demand pathway research</li>
            </ul>
            <p>
              For the{' '}
              <Link to="/healthcare-market-research/uae" className="text-primary hover:underline">
                Dubai healthcare research team
              </Link>{' '}
              and full UAE capability overview, or explore our{' '}
              <Link to="/strategic-portfolio" className="text-primary hover:underline">
                strategic market research portfolio
              </Link>{' '}
              for representative healthcare and pharmaceutical programs.
            </p>
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection id="why-dubai-pharma" title="Why pharmaceutical companies in Dubai choose BioNixus" variant="muted">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: 'US headquarters, global reach',
                desc: 'Programmes are managed from Sheridan, Wyoming (USA) with regional execution in London, Cairo, Dubai, and Al Khobar — so US and international clients share one accountable project office.',
              },
              {
                title: 'Fieldwork that holds up to a DHA audit',
                desc: 'Physician recruitment and fieldwork governance are built to DHA standards, so the data you present internally is defensible and the sourcing behind every interview is documented.',
              },
              {
                title: 'Arabic and English, by the same team',
                desc: 'Bilingual moderators and interviewers cover every HCP segment — government-hospital physicians, private-practice specialists, and pharmacists — without losing meaning in translation.',
              },
              {
                title: 'A respondent base we have already validated',
                desc: 'Physician and HCP coverage spans UAE public and private settings and is screened before fieldwork, so quantitative samples hit quota and qualitative panels reach the right specialists.',
              },
              {
                title: 'One office for the whole Gulf',
                desc: 'When a UAE study needs to extend to Saudi Arabia, Kuwait, Qatar, Bahrain, or Oman, a single project office runs it — keeping method, timeline, and reporting consistent across all six markets.',
              },
              {
                title: 'Compliance designed in, not bolted on',
                desc: 'GDPR, ICH-GCP, and MOHAP research-ethics requirements — including adverse-event handling — sit inside the study design from the first draft, not as a checklist at the end.',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">{card.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection id="services" title="Healthcare research services">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {services.map((service) => (
              <HealthcareNavCard
                key={`${service.slug || service.title}`}
                to={
                  service.slug && service.slug !== 'market-access'
                    ? `/healthcare-market-research/services/${service.slug}`
                    : '/services/market-access'
                }
                title={service.title || 'Research service'}
                description={
                  service.description ||
                  'Specialized pharmaceutical market research support for strategic decisions.'
                }
              />
            ))}
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="specialist-comparisons"
        title="Specialist services & vendor comparisons"
        subtitle="How BioNixus compares to legacy vendors, and where HEOR and market access work fits alongside primary research."
        variant="muted"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <HealthcareNavCard
            to="/hcp-atu-study"
            title="HCP ATU study"
            description="Physician ATU, pharmaceutical brand tracking, and launch tracking as custom primary research."
          />
          <HealthcareNavCard
            to="/pharmacy-mystery-shopper"
            title="Pharmacy mystery shopper"
            description="Availability, facing, price, and substitution in named pharmacies."
          />
          <HealthcareNavCard
            to="/pharmaceutical-competitor-intelligence"
            title="Pharmaceutical competitor intelligence"
            description="Brand versus competitors at account and SKU level, including traditional trade."
          />
          <HealthcareNavCard
            to="/iqvia-alternative"
            title="BioNixus vs. IQVIA and other legacy vendors"
            description="A multi-vendor comparison for teams evaluating IQVIA alternatives on GCC and MENA fieldwork, turnaround, and pricing."
          />
          <HealthcareNavCard
            to="/heor-consulting"
            title="HEOR consulting"
            description="Health economics and outcomes research — cost-effectiveness models, HTA dossiers, and payer evidence generation."
          />
          <HealthcareNavCard
            to="/healthcare-market-statistics"
            title="Healthcare & Pharma Market Statistics 2026"
            description="56 sourced statistics for MENA, Asia, and global healthcare and pharmaceutical markets, each with a cited source."
          />
          <HealthcareNavCard
            to="/faq"
            title="Frequently Asked Questions"
            description="Direct answers on choosing a market research partner, IQVIA alternatives, and research pricing."
          />
        </div>
      </ReportPremiumSection>

      <ReportPremiumSection id="additional-country-guides" title="Additional country research guides" variant="muted">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <HealthcareNavCard to="/healthcare-market-research-bahrain" title="Healthcare market research guide — Bahrain" />
          <HealthcareNavCard to="/healthcare-market-research-jordan" title="Healthcare market research guide — Jordan" />
          <HealthcareNavCard to="/healthcare-market-research-kuwait" title="Healthcare market research guide — Kuwait" />
          <HealthcareNavCard to="/healthcare-market-research-oman" title="Healthcare market research guide — Oman" />
          <HealthcareNavCard to="/healthcare-market-research-qatar" title="Healthcare market research guide — Qatar" />
          <HealthcareNavCard to="/medical-affairs-insight-research-gcc" title="Medical affairs insight research — GCC" />
        </div>
      </ReportPremiumSection>

      <ReportPremiumSection id="therapy-areas" title="Therapy area expertise" variant="muted">
          <div className="flex flex-wrap gap-2">
            {['oncology', 'diabetes', 'respiratory', 'immunology', 'biologics', 'vaccines'].map((area) => (
              <Link
                key={area}
                to={`/healthcare-market-research/therapy/${area}`}
                className="px-4 py-2 rounded-full border border-border bg-background text-sm capitalize hover:border-primary/40 transition-colors"
              >
                {area} market research
              </Link>
            ))}
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection id="featured-guides" title="Featured guides & market insights">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <Link
              to="/bionixus-market-research-middle-east"
              className="block p-5 rounded-xl border border-primary/20 bg-primary/5 hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-primary mb-2">Middle East Pharmaceutical Market Research</h3>
              <p className="text-sm text-muted-foreground">Commercial and market access evidence framework for KSA, UAE, Kuwait, Qatar, Bahrain, and Oman.</p>
            </Link>
            <Link
              to="/quantitative-healthcare-market-research"
              className="block p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-primary mb-2">Featured Guide: Quantitative Healthcare Market Research</h3>
              <p className="text-sm text-muted-foreground">2026 framework for survey design, tracker governance, and GCC validation standards.</p>
            </Link>
            <Link
              to="/blog/middle-east-healthcare-market-statistics-2026"
              className="block p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-primary mb-2">MENA Healthcare Statistics 2026</h3>
              <p className="text-sm text-muted-foreground">Comprehensive market data, disease prevalence, and growth metrics.</p>
            </Link>
            <Link
              to="/blog/nupco-saudi-arabia-tendering-guide"
              className="block p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-foreground mb-2">NUPCO Saudi Arabia Master Guide</h3>
              <p className="text-sm text-muted-foreground">Master the institutional tendering and procurement process.</p>
            </Link>
            <Link
              to="/blog/abu-dhabi-doh-vs-dubai-dha-formulary-guide"
              className="block p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-foreground mb-2">UAE: DOH vs. DHA Formulary Guide</h3>
              <p className="text-sm text-muted-foreground">Strategic comparison for emirate-level market access.</p>
            </Link>
            <Link
              to="/blog/sfda-drug-registration-guide"
              className="block p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-foreground mb-2">SFDA Drug Registration Guide</h3>
              <p className="text-sm text-muted-foreground">Master the Saudi regulatory landscape and pathway requirements.</p>
            </Link>
            <Link
              to="/healthcare-market-research-agency-gcc"
              className="block p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-foreground mb-2">Healthcare Market Research Agency GCC</h3>
              <p className="text-sm text-muted-foreground">GCC-agency long-tail for selecting a Gulf healthcare and pharma research partner — not the global companies ranking.</p>
            </Link>
            <Link
              to="/market-research-saudi-arabia-pharmaceutical"
              className="block p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-foreground mb-2">Healthcare Market Research Company in Saudi Arabia</h3>
              <p className="text-sm text-muted-foreground">BOFU page for SFDA, NUPCO, bilingual fieldwork, and KSA launch evidence.</p>
            </Link>
            <Link
              to="/uae-pharmaceutical-market-research"
              className="block p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-foreground mb-2">Healthcare Market Research Company in UAE</h3>
              <p className="text-sm text-muted-foreground">BOFU page for DHA, DOH, MOHAP, bilingual fieldwork, and UAE launch evidence.</p>
            </Link>
            <Link
              to="/egypt-pharmaceutical-market-research"
              className="block p-5 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors"
            >
              <h3 className="text-base font-semibold text-foreground mb-2">Healthcare Market Research Company in Egypt</h3>
              <p className="text-sm text-muted-foreground">BOFU page for EDA, UHI, bilingual fieldwork, and Egypt launch evidence.</p>
            </Link>
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="pharma-insights-rwe"
        title="Pharma insights &amp; real-world evidence by country"
        subtitle="Country spokes for pharmaceutical insight briefs and RWE programmes — each links back into the matching healthcare market research hub."
      >
          <p className="text-muted-foreground leading-relaxed mb-4 max-w-4xl">
            Use these when your search intent is “pharma insights” or “real-world evidence” for a specific market. For full
            country programme design, start from the healthcare hubs above; for GCC-wide RWE execution, see{' '}
            <Link to="/real-world-evidence-gcc" className="text-primary font-medium hover:underline">
              real-world evidence GCC
            </Link>
            . For the Middle East &amp; Africa solutions map, see{' '}
            <Link to="/bionixus-middle-east-africa" className="text-primary font-medium hover:underline">
              BioNixus Middle East &amp; Africa
            </Link>
            .
          </p>
          <h3 className="text-base font-semibold text-foreground mb-2">Pharma insights</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {PHARMA_INSIGHTS_PAGES.map((page) => (
              <Link
                key={page.slug}
                to={`/${page.slug}`}
                className="px-3 py-2 rounded-md border border-border bg-card text-sm text-foreground hover:border-primary/40 transition-colors"
              >
                {page.countryName}
              </Link>
            ))}
          </div>
          <h3 className="text-base font-semibold text-foreground mb-2">Real-world evidence</h3>
          <div className="flex flex-wrap gap-2">
            {RWE_COUNTRY_PAGES.map((page) => (
              <Link
                key={page.slug}
                to={`/${page.slug}`}
                className="px-3 py-2 rounded-md border border-border bg-card text-sm text-foreground hover:border-primary/40 transition-colors"
              >
                {page.countryName}
              </Link>
            ))}
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="segment-market-intelligence"
        title="Market segment intelligence by geography"
        subtitle="Commissioned primary research on specific market segments across Saudi Arabia, the GCC, the wider Middle East, and Turkey."
      >
          <p className="text-muted-foreground leading-relaxed mb-6 max-w-4xl">
            Each page below covers one geography and one market segment — what we research, how the segment is structured,
            who we interview, and how we size it. These are commissioned study scopes, not syndicated reports. For the
            regional solutions map, start from{' '}
            <Link to="/bionixus-middle-east-africa" className="text-primary font-medium hover:underline">
              BioNixus Middle East &amp; Africa
            </Link>
            .
          </p>
          <div className="space-y-6">
            {getGroupedSegmentMarketIndex().map((section) => (
              <div key={section.group}>
                <h3 className="text-base font-semibold text-foreground mb-2">{section.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {section.entries.map((entry) => (
                    <Link
                      key={entry.slug}
                      to={`/${entry.slug}`}
                      className="px-3 py-2 rounded-md border border-border bg-card text-sm text-foreground hover:border-primary/40 transition-colors"
                    >
                      {entry.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection id="country-shortcuts" title="Country industry guide shortcuts" variant="muted">
          <div className="flex flex-wrap gap-2">
            {[
              '/pharmaceutical-companies-saudi-arabia',
              '/pharmaceutical-companies-uae',
              '/pharmaceutical-companies-egypt',
              '/pharmaceutical-companies-kuwait',
              '/pharmaceutical-companies-qatar',
              '/pharmaceutical-companies-oman',
            ].map((path) => (
              <Link
                key={path}
                to={path}
                className="px-3 py-2 rounded-md border border-border bg-card text-sm text-foreground hover:border-primary/40 transition-colors"
              >
                {path.replace('/pharmaceutical-companies-', '').replace(/-/g, ' ')} pharma companies
              </Link>
            ))}
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection
        id="specialty-demand"
        title="Specialty and segment market research"
        subtitle="Device, diagnostic, and procurement segments where buyers search by segment rather than by country."
        variant="muted"
      >
          <p className="text-muted-foreground leading-relaxed mb-6 max-w-4xl">
            These pages go one level below a country programme, into a single segment — manufacturing, diagnostics,
            disposables, tender calendars — with the regulators, buyers, and procurement cycles that govern it. Use them
            when your question is about a segment rather than a whole market.
          </p>
          <div className="flex flex-wrap gap-2">
            {SPECIALTY_MARKET_DEMAND_CONTENT.map((content) => (
              <Link
                key={content.slug}
                to={`/${content.slug}`}
                className="px-3 py-2 rounded-md border border-border bg-card text-sm text-foreground hover:border-primary/40 transition-colors"
              >
                {content.segmentLabel}
              </Link>
            ))}
          </div>
      </ReportPremiumSection>

      <ReportPremiumSection id="global-nav" title="Global and regional navigation">
          <p className="text-muted-foreground mb-4 max-w-3xl">
            Looking beyond healthcare or routing to a specific country? The global directory maps our full market coverage. Staying in pharma and devices? Keep to this hub and pick the service or market you need to plan.
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <HealthcareNavCard to="/pharmaceutical-market-research" title="Pharmaceutical market research company" />
            <HealthcareNavCard to="/services" title="Compare healthcare research services" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2 mt-4">
            {healthcareCountryRecoveryPaths.slice(0, 24).map((path) => (
              <Link key={path} to={path} className="text-primary hover:underline break-all text-sm">
                {path}
              </Link>
            ))}
          </div>
      </ReportPremiumSection>

      <HubMarketReferenceGuide />
      <ReportMidPageCta config={hubConfig} className="my-4" />
      </HealthcareResearchPageShell>
    </>
  );
}

