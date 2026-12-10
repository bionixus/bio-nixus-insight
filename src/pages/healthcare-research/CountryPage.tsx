import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useInitialData } from '@/contexts/InitialDataContext';
import { SEOHead } from '@/components/seo/SEOHead';
import { RelatedPages } from '@/components/healthcare-research/RelatedPages';
import { HealthcareResearchPageShell } from '@/components/healthcare-research/HealthcareResearchPageShell';
import { HealthcareNavCard, HealthcareStatPanel } from '@/components/healthcare-research/healthcareResearchUi';
import { CountryMarketReferenceGuide } from '@/components/seo/CountryMarketReferenceGuide';
import { GeoMarketClusterCallout } from '@/components/seo/GeoMarketClusterCallout';
import { GeoLLMAnswerBlock } from '@/components/seo/GeoLLMAnswerBlock';
import { getGeoMarketClusterForSlug } from '@/data/geo-market-page-clusters';
import { COUNTRY_CONFIGS, resolveCountryConfig, type CountryConfig } from '@/lib/constants/countries';
import { getHealthcareMarketResearchCountryConfig } from '@/data/reportConversionConfig';
import { ReportMidPageCta } from '@/components/report-conversion';
import { ReportPremiumSection } from '@/components/report-premium';
import { buildCountryPageSchemas } from '@/lib/seo/schemas';
import {
  isPharmaInsightsRweCountry,
  pharmaInsightsPath,
  rweCountryPath,
} from '@/data/countryKeywordPages';
import { SAUDI_ARABIA_COUNTRY_HUB_ENRICHMENT } from '@/data/saudiArabiaCountryHubEnrichment';
import { getEditorialAuthorForCountrySlug } from '@/data/editorialAuthors';
import { GERMANY_HUB_PROOF_STRIP, GERMANY_MARKET_REPORT_FAQ_LINKS } from '@/data/germanyHubCopy';
import { UK_HUB_PROOF_STRIP, UK_MARKET_REPORT_FAQ_LINKS } from '@/data/ukHubCopy';
import { getHealthcareHubCompaniesCopy } from '@/data/healthcareHubCompaniesCopy';
import { therapyDisplayLabel } from '@/data/therapyDisplayLabels';
import { getCtrSeo } from '@/data/ctr-seo-overrides';
import {
  GermanyHubOpener,
  GermanyHubReportLinks,
  GermanyHubServices,
} from '@/pages/healthcare-research/GermanyHubSections';
import {
  UkHubOpener,
  UkHubReportLinks,
  UkHubServices,
} from '@/pages/healthcare-research/UkHubSections';

/**
 * Hub-and-spoke triad: /healthcare-market-research/{slug} ↔ /pharmaceutical-companies-{slug} ↔
 * the country's market report pages. Only the seven GCC/MENA countries below currently have
 * all three legs live — this table is the single source of truth for that cross-link, so a
 * new country only needs one row here rather than a bespoke block per page.
 */
const COUNTRY_TRIAD_LINKS: Record<
  string,
  { pharmaCompanies?: string; healthcareReport?: string; devicesReport?: string }
> = {
  'saudi-arabia': {
    pharmaCompanies: '/pharmaceutical-companies-saudi-arabia',
    healthcareReport: '/saudi-arabia-healthcare-market-report',
    devicesReport: '/saudi-arabia-medical-devices-market-report',
  },
  uae: {
    pharmaCompanies: '/pharmaceutical-companies-uae',
    healthcareReport: '/uae-healthcare-market-report',
    devicesReport: '/uae-medical-devices-market-report',
  },
  kuwait: {
    pharmaCompanies: '/pharmaceutical-companies-kuwait',
    healthcareReport: '/kuwait-healthcare-market-report',
    devicesReport: '/kuwait-medical-devices-market-report',
  },
  qatar: {
    pharmaCompanies: '/pharmaceutical-companies-qatar',
    healthcareReport: '/qatar-healthcare-market-report',
    devicesReport: '/qatar-medical-devices-market-report',
  },
  oman: {
    pharmaCompanies: '/pharmaceutical-companies-oman',
    healthcareReport: '/oman-healthcare-market-report',
    devicesReport: '/oman-medical-devices-market-report',
  },
  bahrain: {
    pharmaCompanies: '/pharmaceutical-companies-bahrain',
    healthcareReport: '/bahrain-healthcare-market-report',
    devicesReport: '/bahrain-medical-devices-market-report',
  },
  egypt: {
    pharmaCompanies: '/pharmaceutical-companies-egypt',
    healthcareReport: '/egypt-healthcare-market-report',
    devicesReport: '/egypt-medical-devices-market-report',
  },
  'united-states': {
    pharmaCompanies: '/pharmaceutical-companies-usa',
    healthcareReport: '/usa-healthcare-market-report',
    devicesReport: '/usa-medical-devices-market-report',
  },
};

function CountryTriadLinks({ slug, countryName }: { slug: string; countryName: string }) {
  const triad = COUNTRY_TRIAD_LINKS[slug];
  if (!triad) return null;
  const items: { to: string; label: string }[] = [
    ...(triad.pharmaCompanies
      ? [{ to: triad.pharmaCompanies, label: `Pharmaceutical companies in ${countryName}` }]
      : []),
    ...(triad.healthcareReport
      ? [{ to: triad.healthcareReport, label: `${countryName} Healthcare Market Report` }]
      : []),
    ...(triad.devicesReport
      ? [{ to: triad.devicesReport, label: `${countryName} Medical Devices Market Report` }]
      : []),
  ];
  if (items.length === 0) return null;
  return (
    <ReportPremiumSection
      id="country-triad-links"
      title={`${countryName} research directory & reports`}
      variant="muted"
    >
      <div className="flex flex-wrap gap-3">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="inline-flex items-center rounded-lg border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </ReportPremiumSection>
  );
}

function portableTextToParagraphs(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((block) => {
      if (!block || typeof block !== 'object') return '';
      const children = (block as { children?: unknown[] }).children;
      if (!Array.isArray(children)) return '';
      return children
        .map((child) => (child && typeof child === 'object' ? (child as { text?: string }).text || '' : ''))
        .join('')
        .trim();
    })
    .filter(Boolean);
}

const COUNTRY_NAME_OVERRIDES: Record<string, string> = {
  'united-states': 'United States',
  'united-kingdom': 'United Kingdom',
  'united-arab-emirates': 'United Arab Emirates',
};

function buildCountryFaqFallback(config: CountryConfig): { question: string; answer: string }[] {
  const regionLabel =
    config.region === 'uk' ? 'the United Kingdom' : config.region === 'europe' ? 'European markets' : 'MENA markets';
  return [
    {
      question: `How does BioNixus approach healthcare market research in ${config.name}?`,
      answer: `Programs in ${config.name} are designed around decision-critical questions first, then matched to the right qualitative and quantitative methods so recommendations are practical for commercial, medical, and market-access teams.`,
    },
    {
      question: `Which stakeholders are usually prioritized in ${config.name} studies?`,
      answer: `Sampling typically includes prescribing specialists, institutional decision influencers, and access-relevant stakeholders based on therapy objectives and care-setting dynamics in ${config.name}.`,
    },
    {
      question: `How is ${config.name} research aligned with cross-country strategy?`,
      answer: `Each ${config.name} study is built with comparable core metrics and localized modules so leadership can benchmark against ${regionLabel} without losing local execution realism.`,
    },
    {
      question: `What outputs are delivered from ${config.name} market research engagements?`,
      answer: `Deliverables usually include stakeholder maps, adoption barriers and accelerators, segment-level opportunity framing, and action-oriented recommendations tied to launch or lifecycle decisions.`,
    },
  ];
}

function buildEvidenceSafeStats(config: CountryConfig): { label: string; value: string }[] {
  return [
    { label: 'Market Focus', value: `${config.name} healthcare and pharmaceutical decision environment` },
    { label: 'Stakeholder Scope', value: 'Physician, institutional, and access-relevant audiences' },
    {
      label: 'Execution Model',
      value:
        config.region === 'mena'
          ? 'Localized MENA fieldwork and interpretation'
          : config.region === 'uk'
            ? 'UK-context qualitative and quantitative delivery'
            : config.region === 'americas'
              ? 'FDA, CMS, and PBM-aware US fieldwork and interpretation'
              : 'Multi-country European coordination with local adaptation',
    },
    { label: 'Primary Output', value: 'Decision-ready evidence for strategy and execution planning' },
  ];
}

// Non-country method/topic slugs that must never fall through to the generic
// fallback-country template (they collide with dedicated guide pages and would
// otherwise create thin duplicate content competing with the real page).
const NON_COUNTRY_SLUG_REDIRECTS: Record<string, string> = {
  quantitative: '/quantitative-healthcare-market-research',
  qualitative: '/qualitative-market-research',
};

export default function CountryPage() {
  const { country } = useParams<{ country: string }>();
  const location = useLocation();
  const { data } = useInitialData();
  const aliasSlug = location.pathname.match(/^\/(saudi-arabia|uae|kuwait|uk|europe|egypt|riyadh|jeddah|dubai|abu-dhabi)$/)?.[1];
  // Route params/alias must win over SSR initial data: after a client-side
  // navigation, data.slug still holds the previously SSR-rendered country and
  // would otherwise keep rendering the old page while the URL changes.
  const resolvedSlug =
    country ||
    aliasSlug ||
    (typeof data.slug === 'string' ? data.slug : undefined);

  if (resolvedSlug && NON_COUNTRY_SLUG_REDIRECTS[resolvedSlug]) {
    return <Navigate to={NON_COUNTRY_SLUG_REDIRECTS[resolvedSlug]} replace />;
  }

  const config = resolvedSlug ? resolveCountryConfig(resolvedSlug) : undefined;

  if (!config) {
    return <Navigate to="/healthcare-market-research" replace />;
  }

  const countryContent =
    data.pageType === 'country' &&
      data.slug === config.slug &&
      data.countryContent &&
      typeof data.countryContent === 'object'
      ? (data.countryContent as Record<string, unknown>)
      : null;

  const isGermany = config.slug === 'germany';
  const isUk = config.slug === 'uk';
  const hubCompaniesCopy = getHealthcareHubCompaniesCopy(config.slug);
  const baseFaqItems = isGermany || isUk
    ? config.faqQuestions
    : Array.isArray(countryContent?.faq) && countryContent.faq.length > 0
      ? (countryContent.faq as { question: string; answer: string }[])
      : config.faqQuestions.length > 0
        ? config.faqQuestions
        : buildCountryFaqFallback(config);
  const faqItems = isGermany
    ? config.faqQuestions.map((item) =>
        item.question === 'Do you sell Germany market size reports?'
          ? { ...item, answerLinks: GERMANY_MARKET_REPORT_FAQ_LINKS }
          : item,
      )
    : isUk
      ? config.faqQuestions.map((item) =>
          item.question === 'Do you sell UK market size reports?'
            ? { ...item, answerLinks: UK_MARKET_REPORT_FAQ_LINKS }
            : item,
        )
    : hubCompaniesCopy
      ? [
          { question: hubCompaniesCopy.faqQuestion, answer: hubCompaniesCopy.faqAnswer },
          ...baseFaqItems.filter((item) => item.question !== hubCompaniesCopy.faqQuestion),
        ]
      : baseFaqItems;
  const evidenceSafeStats = buildEvidenceSafeStats(config);
  const heroHeading = isGermany || isUk
    ? config.h1
    : hubCompaniesCopy
      ? hubCompaniesCopy.h1
      : typeof countryContent?.title === 'string' && countryContent.title.length > 0
        ? countryContent.title
        : config.h1;
  const marketOverview =
    countryContent?.marketOverview && typeof countryContent.marketOverview === 'object'
      ? (countryContent.marketOverview as Record<string, unknown>)
      : null;
  const capabilities =
    countryContent?.capabilities && typeof countryContent.capabilities === 'object'
      ? (countryContent.capabilities as Record<string, unknown>)
      : null;
  const regulatoryContext =
    countryContent?.regulatoryContext && typeof countryContent.regulatoryContext === 'object'
      ? (countryContent.regulatoryContext as Record<string, unknown>)
      : null;
  const caseStudies = Array.isArray(countryContent?.caseStudies)
    ? (countryContent.caseStudies as { title?: string; challenge?: string; solution?: string; result?: string }[])
    : [];
  const overviewParagraphs = portableTextToParagraphs(marketOverview?.content);
  const capabilityParagraphs = portableTextToParagraphs(capabilities?.content);
  const regulatoryParagraphs = portableTextToParagraphs(regulatoryContext?.content);
  const capabilityBullets = Array.isArray(capabilities?.bulletPoints)
    ? (capabilities.bulletPoints as string[]).filter(Boolean)
    : [];

  const conversionConfig = getHealthcareMarketResearchCountryConfig(config.name, config.slug);
  const geoCluster = getGeoMarketClusterForSlug(config.slug);
  const geoClusterVariant =
    config.slug === 'united-arab-emirates' ? ('healthcare-mr-full-name' as const) : ('healthcare-mr' as const);
  const heroStats =
    config.keyStats.length >= 3
      ? config.keyStats.slice(0, 3).map((stat) => ({ value: stat.value, label: stat.label }))
      : evidenceSafeStats.slice(0, 3).map((stat) => ({ value: stat.value, label: stat.label }));
  const faqSectionId = `healthcare-mr-country-${config.slug}-faq`;
  const countryAuthor = getEditorialAuthorForCountrySlug(config.slug);
  const ctrSeo = getCtrSeo(`/healthcare-market-research/${config.slug}`);

  return (
    <>
      <SEOHead
        title={ctrSeo?.title ?? config.metaTitle ?? `Healthcare Market Research in ${config.name} | BioNixus`}
        description={
          ctrSeo?.description ??
          config.metaDescription ??
          `Healthcare & pharmaceutical market research in ${config.name}: physician, payer & hospital evidence for launch and access. Proposal in 24 hours.`
        }
        canonical={`/healthcare-market-research/${config.slug}`}
        jsonLd={buildCountryPageSchemas(config)}
        exactMeta={Boolean(ctrSeo)}
        ogImageAlt={isGermany || isUk ? 'BioNixus healthcare and pharmaceutical market research' : undefined}
      />

      <HealthcareResearchPageShell
        progressId={`healthcare-mr-country-${config.slug}`}
        config={conversionConfig}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Healthcare Market Research', href: '/healthcare-market-research' },
          { name: config.name, href: `/healthcare-market-research/${config.slug}` },
        ]}
        hero={{
          title: heroHeading,
          countryName: config.name,
          marketSlug: config.slug,
          stats: heroStats,
          statsCaption:
            config.slug === 'germany'
              ? GERMANY_HUB_PROOF_STRIP
              : config.slug === 'uk'
                ? UK_HUB_PROOF_STRIP
                : config.slug === 'united-states'
                  ? 'Healthcare sizing: CMS NHE projections 2025–34 (June 2026).'
                  : '',
          leadSlot: isGermany ? <GermanyHubReportLinks /> : isUk ? <UkHubReportLinks /> : undefined,
          badges:
            config.slug === 'united-states'
              ? ['Published by BioNixus', 'Updated September 2026', 'CMS NHE 2026', countryAuthor ? `By ${countryAuthor.name}` : ''].filter(
                  (badge): badge is string => Boolean(badge),
                )
              : countryAuthor
                ? [`By ${countryAuthor.name}`]
                : undefined,
          description: isGermany ? (
            <GermanyHubOpener />
          ) : isUk ? (
            <UkHubOpener />
          ) : (
            <p>
              {config.slug === 'united-arab-emirates' ? (
                <>
                  BioNixus designs federated United Arab Emirates studies across MOHAP, DHA, and DOH jurisdictions —
                  with UAE-wide stakeholder sampling and emirate-level execution detail. Compare with{' '}
                  <Link to="/healthcare-market-research/uae" className="text-primary font-medium hover:underline">
                    UAE emirate-focused market research
                  </Link>{' '}
                  or the{' '}
                  <Link to="/healthcare-market-research/uae" className="text-primary font-medium hover:underline">
                    UAE go-to-market blueprint
                  </Link>
                  .
                </>
              ) : config.slug === 'saudi-arabia' && hubCompaniesCopy ? (
                <>
                  {hubCompaniesCopy.opening} Start from the{' '}
                  <Link to="/healthcare-market-research" className="text-primary font-medium hover:underline">
                    healthcare market research company
                  </Link>{' '}
                  hub for Saudi Arabia, the UAE and the GCC. See the{' '}
                  <Link to="/iqvia-alternative" className="text-primary font-medium hover:underline">
                    IQVIA alternative
                  </Link>{' '}
                  and the{' '}
                  <Link to="/sfda-market-access-strategy-saudi-arabia" className="text-primary font-medium hover:underline">
                    SFDA market access strategy for Saudi Arabia
                  </Link>
                  .
                </>
              ) : config.slug === 'uae' && hubCompaniesCopy ? (
                <>
                  <span className="block text-sm text-muted-foreground mb-3">Last reviewed 3 November 2026</span>
                  Looking for a healthcare market research company in the UAE? Start on the{' '}
                  <Link to="/uae-pharmaceutical-market-research" className="text-primary font-medium hover:underline">
                    company page
                  </Link>
                  {' '}for Dubai fieldwork and a 48-hour proposal. This hub then covers DHA, DOH, MOHAP and EDE context, therapy priorities and related UAE reports. For the regional index, see the{' '}
                  <Link to="/healthcare-market-research" className="text-primary font-medium hover:underline">
                    healthcare market research hub
                  </Link>
                  , the{' '}
                  <Link to="/insights/top-market-research-companies-uae-2026" className="text-primary font-medium hover:underline">
                    top market research company in UAE (2026 ranking)
                  </Link>
                  ,{' '}
                  <Link to="/blog/market-access-research-uae-2026" className="text-primary font-medium hover:underline">
                    UAE market access research 2026
                  </Link>
                  , and{' '}
                  <Link to="/healthcare-market-research-agency-gcc" className="text-primary font-medium hover:underline">
                    healthcare market research agency GCC
                  </Link>
                  .
                </>
              ) : config.slug === 'united-states' ? (
                <>
                  BioNixus designs United States programmes around FDA authorisation, CMS coverage, PBM formulary
                  placement, and IRA Medicare negotiation — account-level evidence syndicated audits miss. CMS projects
                  national health expenditure at approximately USD 6.0 trillion in 2026. Start from the{' '}
                  <Link to="/healthcare-market-research" className="text-primary font-medium hover:underline">
                    healthcare market research hub
                  </Link>{' '}
                  to align US priorities with therapy and service planning, or open the{' '}
                  <Link to="/usa-healthcare-market-report" className="text-primary font-medium hover:underline">
                    USA healthcare market report
                  </Link>
                  .
                </>
              ) : (
                <>
                  BioNixus supports evidence-led decisions in {config.name} through localized study design, stakeholder
                  mapping, and implementation-focused interpretation. Start from the{' '}
                  <Link to="/healthcare-market-research" className="text-primary font-medium hover:underline">
                    healthcare market research hub
                  </Link>{' '}
                  to align country priorities with therapy and service planning.
                </>
              )}
            </p>
          ),
        }}
        tocItems={[
          ...(config.slug === 'saudi-arabia'
            ? [
                { href: '#who-briefs-ksa-healthcare-mr-company', label: 'Who should brief' },
                { href: '#what-bionixus-fields-ksa', label: 'What we field' },
                { href: '#why-healthcare-mr-saudi-differs', label: 'Why KSA differs' },
              ]
            : []),
          { href: '#key-indicators', label: 'Market indicators' },
          { href: '#market-overview', label: 'Market overview' },
          { href: '#capabilities', label: 'Capabilities' },
          { href: '#therapy-priorities', label: 'Therapy priorities' },
          { href: '#regulatory-context', label: 'Regulatory context' },
          { href: `#${faqSectionId}`, label: 'FAQ' },
        ]}
        faq={{
          sectionId: faqSectionId,
          title: isGermany || isUk
            ? 'Frequently asked questions'
            : hubCompaniesCopy?.faqQuestion ?? `Frequently Asked Questions About Pharmaceutical Research in ${config.name}`,
          items: faqItems,
        }}
      >
        {isGermany ? <GermanyHubServices /> : isUk ? <UkHubServices /> : null}

        {geoCluster ? (
          <div className="mb-8">
            <GeoMarketClusterCallout cluster={geoCluster} variant={geoClusterVariant} />
          </div>
        ) : null}

        {config.slug === 'saudi-arabia' && (
          <section className="mb-8">
            <GeoLLMAnswerBlock
              question="Healthcare market research Saudi Arabia — which segment reports apply?"
              answer="BioNixus healthcare market research in Saudi Arabia covers SFDA-aware physician surveys, NUPCO tender mapping, and hospital stakeholder evidence. Pair country programmes with GCC segment reports for biologics, biosimilars, and precision medicine."
              points={[
                {
                  title: 'GCC biologics & injectables',
                  description:
                    'GCC pharmaceutical market research — biologics ($4.8–5.4B) and generic injectables ($1.6–1.9B) sizing for KSA launch and tender defence.',
                },
                {
                  title: 'GCC pharma market report 2026',
                  description:
                    'Open-access GCC pharma market report with hospital consumption data — Saudi Arabia ~46% of regional spend.',
                },
                {
                  title: 'Saudi rare diseases & precision medicine',
                  description:
                    'Rare diseases and precision medicine report for Saudi Genome Program and SFDA companion-diagnostic launches.',
                },
                {
                  title: 'Saudi immunology & biosimilars',
                  description:
                    'Country-level immunology biologics and biosimilars reports aligned to NUPCO tender calendars.',
                },
              ]}
            />
            <div className="flex flex-wrap gap-3 mt-4">
              <Link to="/gcc-pharmaceutical-market-research" className="text-sm font-semibold text-primary hover:underline">
                GCC biologics &amp; injectables research
              </Link>
              <Link to="/gcc-pharma-market-report-2026" className="text-sm font-semibold text-primary hover:underline">
                GCC pharma market report 2026
              </Link>
              <Link to="/market-reports/saudi-arabia-rare-diseases-market-report" className="text-sm font-semibold text-primary hover:underline">
                Saudi rare diseases report
              </Link>
              <Link to="/market-reports/saudi-arabia-immunology-biologics-market-report" className="text-sm font-semibold text-primary hover:underline">
                Saudi immunology biologics report
              </Link>
            </div>
          </section>
        )}

        {config.slug === 'saudi-arabia'
          ? SAUDI_ARABIA_COUNTRY_HUB_ENRICHMENT.map((section) => (
              <ReportPremiumSection
                key={section.id}
                id={section.id}
                title={section.title}
                countryName={config.name}
                marketSlug={config.slug}
              >
                {section.paragraphs.map((para) => (
                  <p key={para.slice(0, 48)} className="text-muted-foreground leading-relaxed mb-4">
                    {para}
                  </p>
                ))}
                {section.listItems?.length ? (
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed mb-4">
                    {section.listItems.map((item) => (
                      <li key={item.slice(0, 48)}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {section.id === 'why-healthcare-mr-saudi-differs' ? (
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    For the syndicated audit versus primary complement, see the{' '}
                    <Link to="/iqvia-alternative" className="text-primary underline font-medium">
                      IQVIA alternative
                    </Link>
                    . For registration and tender sequencing, see the{' '}
                    <Link
                      to="/sfda-market-access-strategy-saudi-arabia"
                      className="text-primary underline font-medium"
                    >
                      SFDA market access strategy for Saudi Arabia
                    </Link>
                    .
                  </p>
                ) : null}
                {section.id === 'therapy-programmes-saudi-hub' ? (
                  <p className="text-muted-foreground leading-relaxed">
                    Cross-link BioNixus Saudi programmes:{' '}
                    <Link to="/market-reports/saudi-arabia-vaccines-market-report" className="text-primary underline font-medium">
                      vaccines
                    </Link>
                    ,{' '}
                    <Link to="/market-reports/saudi-arabia-biosimilars-market-report" className="text-primary underline font-medium">
                      biosimilars
                    </Link>
                    ,{' '}
                    <Link to="/market-reports/saudi-arabia-oncology-market-report" className="text-primary underline font-medium">
                      oncology
                    </Link>
                    ,{' '}
                    <Link to="/market-reports/saudi-arabia-immunology-biologics-market-report" className="text-primary underline font-medium">
                      immunology &amp; biologics
                    </Link>
                    ,{' '}
                    <Link to="/market-reports/saudi-arabia-rare-diseases-market-report" className="text-primary underline font-medium">
                      rare diseases
                    </Link>
                    , and{' '}
                    <Link to="/saudi-arabia-obesity-market" className="text-primary underline font-medium">
                      Obesity &amp; GLP-1 market research in Saudi Arabia
                    </Link>
                    .
                  </p>
                ) : null}
                {section.id === 'bionixus-vs-syndicated-saudi' ? (
                  <p className="text-muted-foreground leading-relaxed">
                    Related positioning:{' '}
                    <Link to="/iqvia-alternative" className="text-primary underline font-medium">
                      IQVIA alternative
                    </Link>{' '}
                    and{' '}
                    <Link to="/iqvia-alternative" className="text-primary underline font-medium">
                      IQVIA alternative
                    </Link>
                    .
                  </p>
                ) : null}
              </ReportPremiumSection>
            ))
          : null}

        {config.slug === 'uae' && (
          <section className="mb-8">
            <div className="flex flex-wrap gap-3">
              <Link to="/account-level-market-research" className="text-sm font-semibold text-primary hover:underline">
                Account-level data
              </Link>
              <Link to="/iqvia-alternative" className="text-sm font-semibold text-primary hover:underline">
                IQVIA alternative
              </Link>
              <Link to="/gcc-pharma-market-report-2026" className="text-sm font-semibold text-primary hover:underline">
                GCC pharma market report 2026
              </Link>
              <Link to="/gcc-medical-devices-market-report" className="text-sm font-semibold text-primary hover:underline">
                GCC medical devices report
              </Link>
              <Link to="/pharmaceutical-companies-uae" className="text-sm font-semibold text-primary hover:underline">
                Pharmaceutical companies UAE
              </Link>
              <Link to="/pharmaceutical-market-research-dubai" className="text-sm font-semibold text-primary hover:underline">
                Healthcare market research Dubai
              </Link>
            </div>
          </section>
        )}

        <ReportPremiumSection
          id="key-indicators"
          title="Key pharmaceutical market indicators"
          variant="cream"
          countryName={config.name}
          marketSlug={config.slug}
        >
          <HealthcareStatPanel stats={config.keyStats.length > 0 ? config.keyStats : evidenceSafeStats} />
        </ReportPremiumSection>

        <ReportPremiumSection
          id="market-overview"
          title={
            typeof marketOverview?.heading === 'string'
              ? marketOverview.heading
              : `${config.name} pharmaceutical market overview`
          }
          countryName={config.name}
          marketSlug={config.slug}
        >
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            {overviewParagraphs.length > 0 ? (
              overviewParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <>
                <p>
                  BioNixus provides market-level intelligence in {config.name} with a practical focus on adoption
                  behavior, stakeholder influence, and evidence requirements across institutional settings.
                </p>
                <p>
                  Research outputs are structured for commercial, medical, and access teams so strategy decisions can
                  be converted into actionable execution plans with lower uncertainty.
                </p>
              </>
            )}
          </div>
        </ReportPremiumSection>

        <ReportPremiumSection
          id="capabilities"
          title={
            typeof capabilities?.heading === 'string'
              ? capabilities.heading
              : `BioNixus capabilities in ${config.name}`
          }
          variant="muted"
          countryName={config.name}
          marketSlug={config.slug}
        >
          <div className="space-y-4 text-muted-foreground leading-relaxed mb-5">
            {capabilityParagraphs.length > 0 ? (
              capabilityParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <p>
                Our delivery model combines local field execution, decision-focused analysis, and cross-functional
                interpretation support to improve strategy quality in {config.name}.
              </p>
            )}
          </div>
          {capabilityBullets.length > 0 ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {capabilityBullets.map((item) => (
                <li key={item} className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground">
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </ReportPremiumSection>

        <ReportPremiumSection
          id="therapy-priorities"
          title={`Therapy priorities in ${config.name}`}
          countryName={config.name}
          marketSlug={config.slug}
        >
          <div className="flex flex-wrap gap-2">
            {config.relatedTherapies.map((therapy) => (
              <Link
                key={therapy}
                to={`/healthcare-market-research/therapy/${therapy}`}
                className={`px-4 py-2 rounded-full border border-border bg-background text-sm hover:border-primary/40 transition-colors${isGermany ? '' : ' capitalize'}`}
              >
                {isGermany ? therapyDisplayLabel(therapy) : `${therapy} market research`}
              </Link>
            ))}
            {config.slug === 'egypt' && (
              <Link
                to="/egypt-obesity-market"
                className="px-4 py-2 rounded-full border border-border bg-background text-sm hover:border-primary/40 transition-colors"
              >
                Obesity & GLP-1 market research in Egypt
              </Link>
            )}
          </div>
        </ReportPremiumSection>

        <ReportPremiumSection
          id="regulatory-context"
          title={
            typeof regulatoryContext?.heading === 'string'
              ? regulatoryContext.heading
              : `Regulatory and market context in ${config.name}`
          }
          variant="cream"
          countryName={config.name}
          marketSlug={config.slug}
        >
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            {regulatoryParagraphs.length > 0 ? (
              regulatoryParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <p>
                BioNixus aligns research programs with local policy context, stakeholder decision structures, and
                market access considerations to ensure results remain practical and implementation-ready.
              </p>
            )}
          </div>
        </ReportPremiumSection>

      {caseStudies.length > 0 ? (
        <ReportPremiumSection
          id="case-studies"
          title={`Case studies in ${config.name}`}
          variant="muted"
          countryName={config.name}
          marketSlug={config.slug}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {caseStudies.map((study, idx) => (
                <article key={`${study.title || 'case'}-${idx}`} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{study.title || 'Project case study'}</h3>
                  {study.challenge ? <p className="text-sm text-muted-foreground mb-2"><strong>Challenge:</strong> {study.challenge}</p> : null}
                  {study.solution ? <p className="text-sm text-muted-foreground mb-2"><strong>Solution:</strong> {study.solution}</p> : null}
                  {study.result ? <p className="text-sm text-foreground"><strong>Result:</strong> {study.result}</p> : null}
                </article>
              ))}
            </div>
        </ReportPremiumSection>
      ) : null}

      {/* Targeted Intelligence & Insight Guides */}
      {config.slug === 'saudi-arabia' && (
        <ReportPremiumSection
          id="saudi-deep-dive"
          title="Deep dive: the 2026 Saudi pharmaceutical landscape"
          variant="default"
          countryName={config.name}
          marketSlug={config.slug}
        >
          <div className="space-y-8 text-foreground">
            <p className="text-base leading-relaxed text-muted-foreground">
              For BOFU company-intent searches, use our{' '}
              <Link to="/market-research-saudi-arabia-pharmaceutical" className="text-primary underline font-medium">
                pharma market research company Saudi Arabia
              </Link>{' '}
              page; for KSA keyword variants see{' '}
              <Link to="/market-research-ksa" className="text-primary underline font-medium">
                market research KSA
              </Link>{' '}
              and{' '}
              <Link to="/market-research-saudi" className="text-primary underline font-medium">
                market research Saudi
              </Link>
              .
            </p>
            <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                Saudi pharmaceutical market strategy is increasingly shaped by Vision 2030 priorities, including
                localization, health-system transformation, and stronger evidence expectations in institutional decision
                processes. For teams entering or expanding in the Kingdom, planning should align with evolving policy,
                procurement, and access requirements.
              </p>
              <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">Navigating NUPCO and the Shift to Value</h3>
              <p>
                With National Unified Procurement Company (NUPCO) involvement across government channels, institutional
                access planning often requires clear tender mapping, value communication, and account-level execution
                sequencing. BioNixus supports market-access feasibility work to map tender influence, pricing dynamics,
                and evidence expectations.
              </p>
              <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">The Impact of the Health Holding Company (HHC)</h3>
              <p>
                The shift toward regional health-cluster accountability means commercial and medical teams often need
                cluster-specific plans rather than a single centralized approach. Our qualitative work maps decision
                dynamics across major clusters and clarifies who influences protocol adoption, formulary inclusion, and
                therapeutic switching.
              </p>
              <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">SFDA Regulatory Agility and Patient Pathways</h3>
              <p>
                Regulatory approval alone is not sufficient for adoption. BioNixus maps patient pathways from diagnosis
                through specialist treatment and identifies operational bottlenecks such as referral delays, testing
                constraints, and prescribing variability, helping teams shape practical patient-support and medical
                education programs.
              </p>
              <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">Omnichannel Strategy and KOL Engagement</h3>
              <p>
                Omnichannel planning works best when channel assumptions are tested against actual specialist behavior,
                institutional constraints, and peer influence patterns. BioNixus uses structured research to identify where
                in-person, digital, and hybrid engagement can improve consistency without adding communication noise.
              </p>
              <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">Oncology market research in Saudi Arabia</h3>
              <p>
                Oncology market research in Saudi Arabia requires practical evidence on referral flows, treatment sequencing,
                biomarker testing constraints, and institutional adoption criteria. BioNixus combines specialist interviews,
                account-level mapping, and quantitative validation to help teams prioritize oncology launch and access actions
                with stronger confidence.
              </p>
              <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">Saudi Arabia precision medicine &amp; biologics segments</h3>
              <p>
                For segment-specific sizing aligned to high-impression search demand, use the{' '}
                <Link to="/market-reports/saudi-arabia-rare-diseases-market-report" className="text-primary underline font-medium">
                  Saudi Arabia precision medicine &amp; rare diseases market report
                </Link>
                , the{' '}
                <Link to="/market-reports/saudi-arabia-immunology-biologics-market-report" className="text-primary underline font-medium">
                  Saudi immunology &amp; biologics market report
                </Link>
                , the{' '}
                <Link to="/saudi-arabia-biologics-market" className="text-primary underline font-medium">
                  Saudi Arabia biologics market
                </Link>
                , the{' '}
                <Link to="/market-reports/saudi-arabia-biosimilars-market-report" className="text-primary underline font-medium">
                  Saudi Arabia biosimilar market
                </Link>
                , the{' '}
                <Link to="/market-reports/saudi-arabia-cancer-diagnostics-market-report" className="text-primary underline font-medium">
                  Saudi Arabia cancer diagnostics market
                </Link>
                , the{' '}
                <Link to="/market-reports/saudi-arabia-digital-health-market-report" className="text-primary underline font-medium">
                  KSA digital health market
                </Link>
                , and the{' '}
                <Link to="/gcc-pharma-market-report-2026" className="text-primary underline font-medium">
                  GCC pharma market report 2026
                </Link>{' '}
                for Gulf-wide context. For GCC in vitro diagnostic (IVD) and medical device procurement intelligence, see the{' '}
                <Link to="/gcc-medical-devices-market-report" className="text-primary underline font-medium">
                  GCC medical devices market report
                </Link>{' '}
                and{' '}
                <Link to="/gcc-pharmaceutical-market-research" className="text-primary underline font-medium">
                  GCC pharmaceutical market research
                </Link>{' '}
                service overview.
              </p>
              <p>
                For focused Saudi execution planning, visit our{' '}
                <Link to="/market-research-saudi-arabia-pharmaceutical" className="text-primary underline">
                  healthcare market research company in Saudi Arabia
                </Link>{' '}
                and connect country-level oncology evidence to field and access strategy.
              </p>
            </div>
          </div>
        </ReportPremiumSection>
      )}

      {config.slug === 'uae' && (
        <ReportPremiumSection
          id="uae-company-intent"
          title="UAE pharmaceutical market research — company intent"
          countryName={config.name}
          marketSlug={config.slug}
        >
            <p className="text-base leading-relaxed text-muted-foreground mb-4">
              For BOFU company-intent searches, use our{' '}
              <Link to="/uae-pharmaceutical-market-research" className="text-primary underline font-medium">
                healthcare market research company in UAE
              </Link>{' '}
              page; for mid-funnel planning see{' '}
              <Link to="/market-research-uae" className="text-primary underline font-medium">
                market research in the UAE
              </Link>
              .
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Dubai drives much of the UAE&apos;s{' '}
              <strong className="font-semibold text-foreground">healthcare market research</strong> query volume — see{' '}
              <Link to="/pharmaceutical-market-research-dubai" className="text-primary underline font-medium">
                pharmaceutical market research in Dubai
              </Link>
              , our{' '}
              <Link
                to="/insights/top-healthcare-market-research-companies-dubai-2026"
                className="text-primary underline font-medium"
              >
                top healthcare market research companies in Dubai (2026)
              </Link>
              , and the{' '}
              <Link to="/healthcare-market-research/dubai" className="text-primary underline font-medium">
                Dubai country research hub
              </Link>
              .
            </p>
              <p className="text-base leading-relaxed text-muted-foreground mt-4">
              See the{' '}
              <Link to="/insights/top-healthcare-market-research-companies-uae-2026" className="text-primary underline font-medium">
                2026 ranking of healthcare market research companies in the UAE
              </Link>
              .
            </p>
            <p className="text-base leading-relaxed text-muted-foreground mt-4">
              For segment sizing, the{' '}
              <Link to="/market-reports/uae-digital-health-market-report" className="text-primary underline font-medium">
                UAE digital health market 2026
              </Link>{' '}
              report covers Malaffi, Nabidh and Riayati integration, MOHAP/DHA/DOH SaMD rules and telehealth and AI adoption.
            </p>
        </ReportPremiumSection>
      )}

      {config.slug === 'kuwait' && (
        <ReportPremiumSection
          id="kuwait-company-intent"
          title="Kuwait healthcare market research — company intent"
          countryName={config.name}
          marketSlug={config.slug}
        >
          <p className="text-base leading-relaxed text-muted-foreground">
            Kuwait is the site&apos;s #1 pharma BOFU click driver — connect{' '}
            <Link to="/pharmaceutical-companies-kuwait" className="text-primary underline font-medium">
              pharmaceutical companies in Kuwait
            </Link>{' '}
            with{' '}
            <Link to="/market-research-kuwait" className="text-primary underline font-medium">
              market research in Kuwait
            </Link>{' '}
            and{' '}
            <Link to="/healthcare-market-research-agency-gcc" className="text-primary underline font-medium">
              healthcare market research agency GCC
            </Link>{' '}
            for full-funnel coverage.
          </p>
        </ReportPremiumSection>
      )}

      {(config.slug === 'qatar' || config.slug === 'oman' || config.slug === 'bahrain') && (
        <ReportPremiumSection
          id={`${config.slug}-company-intent`}
          title={`${config.name} healthcare market research — company intent`}
          countryName={config.name}
          marketSlug={config.slug}
        >
          <p className="text-base leading-relaxed text-muted-foreground">
            For company-intent traffic, see{' '}
            <Link
              to={`/pharmaceutical-companies-${config.slug}`}
              className="text-primary underline font-medium"
            >
              pharmaceutical companies in {config.name}
            </Link>
            ; for mid-funnel planning see{' '}
            <Link to={`/market-research-${config.slug}`} className="text-primary underline font-medium">
              market research in {config.name}
            </Link>
            .
          </p>
        </ReportPremiumSection>
      )}

      {config.slug === 'united-states' && (
        <ReportPremiumSection
          id="usa-company-intent"
          title="United States healthcare market research — company intent"
          countryName={config.name}
          marketSlug={config.slug}
        >
          <p className="text-base leading-relaxed text-muted-foreground mb-4">
            For BOFU company-intent searches, use our{' '}
            <Link to="/healthcare-market-research-usa" className="text-primary underline font-medium">
              healthcare market research company in the USA
            </Link>{' '}
            page and the{' '}
            <Link to="/usa-healthcare-market-report" className="text-primary underline font-medium">
              USA healthcare market report
            </Link>
            . For manufacturer mapping see{' '}
            <Link to="/pharmaceutical-companies-usa" className="text-primary underline font-medium">
              pharmaceutical companies in the USA
            </Link>{' '}
            and{' '}
            <Link to="/medical-device-companies-usa" className="text-primary underline font-medium">
              medical device companies in the USA
            </Link>
            .
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            Agency shortlists:{' '}
            <Link
              to="/insights/top-healthcare-market-research-companies-usa-2026"
              className="text-primary underline font-medium"
            >
              top healthcare market research companies USA 2026
            </Link>
            . For GCC expansion from a US affiliate, pair this hub with the{' '}
            <Link to="/gcc-pharma-market-report-2026" className="text-primary underline font-medium">
              GCC pharmaceutical market report 2026
            </Link>
            .
          </p>
        </ReportPremiumSection>
      )}

      {config.slug === 'egypt' && (
        <ReportPremiumSection
          id="egypt-company-intent"
          title="Egypt pharmaceutical market research — company intent"
          countryName={config.name}
          marketSlug={config.slug}
        >
            <p className="text-base leading-relaxed text-muted-foreground">
              For BOFU company-intent searches, use our{' '}
              <Link to="/egypt-pharmaceutical-market-research" className="text-primary underline font-medium">
                healthcare market research company in Egypt
              </Link>{' '}
              page. For the data cut syndicated audits miss, see{' '}
              <Link to="/account-level-market-research" className="text-primary underline font-medium">
                account-level and SKU-level data
              </Link>{' '}
              and the{' '}
              <Link to="/iqvia-alternative" className="text-primary underline font-medium">
                IQVIA alternative
              </Link>
              . For mid-funnel planning see{' '}
              <Link to="/market-research-egypt" className="text-primary underline font-medium">
                market research in Egypt
              </Link>
              . For agency listicle intent, see{' '}
              <Link
                to="/insights/top-market-research-companies-egypt-2026"
                className="text-primary underline font-medium"
              >
                top market research companies in Egypt (2026)
              </Link>
              .
            </p>
        </ReportPremiumSection>
      )}

      {(config.slug === 'saudi-arabia' || config.slug === 'uae' || config.slug === 'uk' || config.slug === 'europe' || config.slug === 'egypt') && (
        <ReportPremiumSection
          id="market-intelligence-guides"
          title={`Deep dive: ${config.name} market intelligence`}
          variant="muted"
          countryName={config.name}
          marketSlug={config.slug}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {config.slug === 'saudi-arabia' && (
                <>
                  <HealthcareNavCard
                    to="/insights/top-market-research-companies-saudi-arabia-2026"
                    title="Market research companies in Saudi Arabia"
                    description="Kingdom-wide agency rankings for consumer, FMCG, retail, and multi-industry buyers."
                  />
                  <HealthcareNavCard
                    to="/insights/top-healthcare-market-research-companies-saudi-arabia-2026"
                    title="Healthcare market research companies in Saudi Arabia"
                    description="Healthcare and pharmaceutical firms compared for Kingdom HCP, payer, and hospital studies."
                  />
                  <HealthcareNavCard
                    to="/blog/pharma-market-entry-saudi-arabia-playbook"
                    title="Saudi market entry playbook"
                    description="Master NUPCO, localized manufacturing, and distributor strategy."
                  />
                  <HealthcareNavCard
                    to="/blog/sfda-drug-registration-guide"
                    title="SFDA registration guide"
                    description="Navigating pathways, CTD formatting, and timelines."
                  />
                  <HealthcareNavCard
                    to="/blog/top-therapy-areas-pharma-growth-saudi-arabia"
                    title="Priority therapy area signals"
                    description="Country-specific demand and access signals for portfolio planning."
                  />
                </>
              )}
              {config.slug === 'uae' && (
                <>
                  <HealthcareNavCard
                    to="/uae-pharmaceutical-market-research"
                    title="Healthcare market research company in UAE"
                    description="BOFU page for DHA, DOH, MOHAP, and emirate-aware launch evidence."
                  />
                  <HealthcareNavCard
                    to="/blog/market-access-strategy-uae"
                    title="UAE market access strategy"
                    description="DOH, DHA, and MOHAP formulary inclusion tactics."
                  />
                  <HealthcareNavCard
                    to="/blog/kol-mapping-pharma-middle-east"
                    title="GCC KOL mapping"
                    description="Identifying true clinical influencers across the Emirates."
                  />
                  <HealthcareNavCard
                    to="/services/competitive-intelligence"
                    title="GCC competitive intelligence"
                    description="Tracking rival formularies and medical affairs engagement."
                  />
                </>
              )}
              {config.slug === 'egypt' && (
                <>
                  <HealthcareNavCard
                    to="/egypt-pharmaceutical-market-research"
                    title="Healthcare market research company in Egypt"
                    description="BOFU page for EDA, UHI, bilingual fieldwork, and Egypt launch evidence."
                  />
                  <HealthcareNavCard
                    to="/insights/top-market-research-companies-egypt-2026"
                    title="Top market research companies in Egypt (2026)"
                    description="Independent guide to leading firms for healthcare, pharma, and consumer research. Proposal in 24 hours."
                  />
                  <HealthcareNavCard
                    to="/egypt-obesity-market"
                    title="Obesity & GLP-1 market research in Egypt"
                    description="Semaglutide and tirzepatide physician surveys, EDA registration context, and self-pay demand from Cairo."
                  />
                  <HealthcareNavCard
                    to="/pharmaceutical-companies-egypt"
                    title="Pharmaceutical companies in Egypt"
                    description="Industry landscape, regulatory context, and market structure orientation."
                  />
                  <HealthcareNavCard
                    to="/strategic-portfolio"
                    title="BioNixus strategic portfolio"
                    description="Capability overview and representative project archetypes."
                  />
                </>
              )}
              {(config.slug === 'uk' || config.slug === 'europe') && (
                <HealthcareNavCard
                  to="/blog/nice-hta-evidence-requirements-guide"
                  title="NICE HTA evidence guide"
                  description="Securing NHS commissioning and managing cost-effectiveness."
                />
              )}
              {config.slug === 'europe' && (
                <HealthcareNavCard
                  to="/insights/top-healthcare-market-research-companies-europe-2026"
                  title="Top healthcare market research companies in Europe (2026)"
                  description="EMA/HTA-aware firms ranked for EU5 HCP research, KOL mapping, and MENA↔EU bridge programmes."
                />
              )}
            </div>
        </ReportPremiumSection>
      )}

      <CountryMarketReferenceGuide countryName={config.name} countrySlug={config.slug} region={config.region} />

      <CountryTriadLinks slug={config.slug} countryName={config.name} />

      {isPharmaInsightsRweCountry(config.slug) ? (
        <ReportPremiumSection
          id="pharma-insights-rwe"
          title={isUk ? `Pharma insights and RWE: ${config.name}` : `Pharma insights & RWE — ${config.name}`}
          subtitle="Country spokes for pharmaceutical insight briefs and real-world evidence programmes."
          variant="muted"
        >
          <div className="grid sm:grid-cols-2 gap-3">
            <Link
              to={pharmaInsightsPath(config.slug)}
              className="rounded-lg border border-border bg-card p-4 text-primary hover:underline"
            >
              Pharma insights in {config.name}
            </Link>
            <Link
              to={rweCountryPath(config.slug)}
              className="rounded-lg border border-border bg-card p-4 text-primary hover:underline"
            >
              Real-world evidence in {config.name}
            </Link>
          </div>
        </ReportPremiumSection>
      ) : null}

      <ReportMidPageCta config={conversionConfig} className="my-4" />

      <RelatedPages
        currentSlug={config.slug}
        relatedCountries={config.relatedCountries}
        relatedTherapies={config.relatedTherapies}
        useTherapyDisplayLabels={isGermany}
      />
      </HealthcareResearchPageShell>
    </>
  );
}

