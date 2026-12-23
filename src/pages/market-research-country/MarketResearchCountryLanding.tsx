import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SEOHead } from '@/components/seo/SEOHead';
import { CTASection } from '@/components/shared/CTASection';
import {
  DirectoryDriverCard,
  DirectoryFaqList,
  DirectoryGoldLink,
  DirectoryHero,
  DirectoryJumpNav,
  DirectoryLinkTile,
  DirectoryOutlineLink,
  DirectorySection,
} from '@/components/seo/DirectoryPremium';
import { GeoLLMAnswerBlock } from '@/components/seo/GeoLLMAnswerBlock';
import { buildBreadcrumbSchema, buildFAQSchema } from '@/lib/seo/schemas';
import {
  getMarketResearchCountryContent,
  type MarketResearchContentKey,
  type MarketResearchCountryContent,
} from '@/data/marketResearchCountryContent';

const SAUDI_BOFU_PATH = '/market-research-saudi-arabia-pharmaceutical';
const UAE_BOFU_PATH = '/uae-pharmaceutical-market-research';
const EGYPT_BOFU_PATH = '/egypt-pharmaceutical-market-research';

type MarketResearchCountryLandingProps = {
  contentKey: MarketResearchContentKey;
  /** Override content file (optional). */
  content?: MarketResearchCountryContent;
};

export default function MarketResearchCountryLanding({
  contentKey,
  content: contentOverride,
}: MarketResearchCountryLandingProps) {
  const content = contentOverride ?? getMarketResearchCountryContent(contentKey);
  if (!content) {
    return null;
  }

  const {
    title,
    description,
    canonical,
    h1,
    intro,
    countryLabel,
    primaryKeyword,
    faqItems,
    relatedLinks,
    regulatory,
    marketStructure,
    services,
    methodology,
    therapyFocus,
    process,
    deliverables,
    decisionBlueprint,
    hubLinkLabel,
    areaServedType,
  } = content;

  const isRtl = canonical.startsWith('/ar/');
  const hubLabel = hubLinkLabel ?? 'healthcare market research hub';
  const showSaudiBofuCta =
    contentKey === 'ksa' || contentKey === 'saudi' || contentKey === 'ar-ksa' || contentKey === 'ar-saudi';
  const showUaeBofuCta = contentKey === 'uae' || contentKey === 'ar-uae';
  const showEgyptBofuCta = contentKey === 'egypt' || contentKey === 'ar-egypt';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: h1,
      serviceType: primaryKeyword,
      areaServed: {
        '@type': areaServedType ?? 'Country',
        name: countryLabel,
      },
      provider: {
        '@type': 'Organization',
        name: 'BioNixus',
        url: 'https://www.bionixus.com',
      },
    },
    buildBreadcrumbSchema([
      { name: 'Home', href: '/' },
      { name: 'Market Research', href: '/market-research' },
      { name: h1, href: canonical },
    ]),
    buildFAQSchema(faqItems),
  ];

  return (
    <div className="directory-page min-h-screen">
      <SEOHead title={title} description={description} canonical={canonical} jsonLd={jsonLd} />
      <Navbar />
      <main dir={isRtl ? 'rtl' : 'ltr'} lang={isRtl ? 'ar' : 'en'}>
        <DirectoryHero
          breadcrumbs={[
            { name: isRtl ? 'الرئيسية' : 'Home', href: isRtl ? '/ar' : '/' },
            { name: isRtl ? 'أبحاث السوق' : 'Market Research', href: '/market-research' },
            { name: h1, href: canonical },
          ]}
          kicker={isRtl ? 'أبحاث السوق' : 'Market research'}
          h1={h1}
          lead={intro}
          rest={
            <>
            {(contentKey === 'ksa' || contentKey === 'saudi') && (
              <p className="text-muted-foreground leading-relaxed mb-4">
                For an independent ranking of{' '}
                <Link
                  to="/insights/top-market-research-companies-saudi-arabia-2026"
                  className="text-primary underline font-medium"
                >
                  market research firms KSA
                </Link>
                {' '}
                — BioNixus, IQVIA, Kantar, Ipsos, and local agencies — see the 2026 comparison, then return here to
                scope a BioNixus programme.
              </p>
            )}
            {(contentKey === 'ar-ksa' || contentKey === 'ar-saudi') && (
              <p className="text-muted-foreground leading-relaxed mb-4">
                لمقارنة{' '}
                <Link
                  to="/ar/insights/top-sharaket-abhath-alsuq-alsaudia-2026"
                  className="text-primary underline font-medium"
                >
                  شركات أبحاث السوق في السعودية
                </Link>
                {' '}
                لعام 2026، راجع دليل التصنيف ثم عد إلى هذه الصفحة لتحديد نطاق برنامج BioNixus.
              </p>
            )}
            {contentKey === 'egypt' && (
              <p className="text-muted-foreground leading-relaxed mb-4">
                For the 2026 comparison of{' '}
                <Link
                  to="/insights/top-market-research-companies-egypt-2026"
                  className="text-primary underline font-medium"
                >
                  market research companies in Egypt
                </Link>
                , see the country guide, then return here to scope a BioNixus programme.
              </p>
            )}
            {contentKey === 'uae' && (
              <p className="text-muted-foreground leading-relaxed mb-4">
                For our 2026 comparison of{' '}
                <Link
                  to="/insights/top-market-research-companies-uae-2026"
                  className="text-primary underline font-medium"
                >
                  market research firms in the UAE
                </Link>
                {' '}
                (BioNixus wrote this list), see the guide, then return here to scope a BioNixus programme.
              </p>
            )}
            {contentKey === 'ar-uae' && (
              <p className="text-muted-foreground leading-relaxed mb-4">
                لمقارنة{' '}
                <Link
                  to="/ar/insights/top-sharaket-abhath-alsuq-alimarat-2026"
                  className="text-primary underline font-medium"
                >
                  شركات أبحاث السوق في الإمارات
                </Link>
                {' '}
                لعام 2026، راجع دليل التصنيف ثم عد إلى هذه الصفحة لتحديد نطاق برنامج BioNixus.
              </p>
            )}
            <p className="text-muted-foreground leading-relaxed">
              {isRtl ? 'للمسارات التنفيذية حسب الدولة، ابدأ من ' : 'For country-by-country execution pathways, start from the '}
              <Link to="/healthcare-market-research" className="text-primary underline font-medium">
                {hubLabel}
              </Link>
              {isRtl ? '.' : '.'}
            </p>
            {showSaudiBofuCta ? (
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {isRtl ? (
                  <>
                    لبرامج الشركات الدوائية في المملكة، راجع{' '}
                    <Link to={SAUDI_BOFU_PATH} className="text-primary underline font-medium">
                      شركة أبحاث السوق الدوائية في السعودية
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    For company-level Saudi pharma programs, see our{' '}
                    <Link to={SAUDI_BOFU_PATH} className="text-primary underline font-medium">
                      pharmaceutical market research company in Saudi Arabia
                    </Link>
                    .
                  </>
                )}
              </p>
            ) : null}
            {showUaeBofuCta ? (
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {isRtl ? (
                  <>
                    لبرامج الشركات الدوائية في الإمارات، راجع{' '}
                    <Link to={UAE_BOFU_PATH} className="text-primary underline font-medium">
                      شركة أبحاث السوق الدوائية في الإمارات
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    For company-level UAE pharma programs, see our{' '}
                    <Link to={UAE_BOFU_PATH} className="text-primary underline font-medium">
                      pharmaceutical market research company in UAE
                    </Link>
                    .
                  </>
                )}
              </p>
            ) : null}
            {contentKey === 'gcc' && (
              <p className="text-muted-foreground leading-relaxed mb-4">
                Compare syndicated auditors with our{' '}
                <Link to="/iqvia-alternative" className="text-primary underline font-medium">
                  IQVIA alternatives guide
                </Link>{' '}
                and the{' '}
                <Link to="/insights/top-market-research-companies-gcc-2026" className="text-primary underline font-medium">
                  top market research companies in the GCC (2026)
                </Link>{' '}
                — then return here to scope a six-country BioNixus programme.
              </p>
            )}
            {showEgyptBofuCta ? (
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {isRtl ? (
                  <>
                    لبرامج الشركات الدوائية في مصر، راجع{' '}
                    <Link to={EGYPT_BOFU_PATH} className="text-primary underline font-medium">
                      شركة أبحاث السوق الدوائية في مصر
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    For company-level Egypt pharma programs, see our{' '}
                    <Link to={EGYPT_BOFU_PATH} className="text-primary underline font-medium">
                      pharmaceutical market research company in Egypt
                    </Link>
                    .
                  </>
                )}
              </p>
            ) : null}
            </>
          }
          stats={[
            { value: countryLabel, label: isRtl ? 'السوق' : 'Market' },
            { value: 'AR + EN', label: isRtl ? 'عمل ميداني' : 'Fieldwork' },
            { value: '48h', label: isRtl ? 'للعرض' : 'to a proposal' },
            { value: '48', label: isRtl ? 'دولة' : 'countries' },
          ]}
          actions={
            <>
              <DirectoryGoldLink to="/contact">{isRtl ? 'اطلب عرضاً' : 'Request a proposal'}</DirectoryGoldLink>
              <DirectoryOutlineLink href="#regulatory">{isRtl ? 'اقرأ السياق' : 'Read the context'}</DirectoryOutlineLink>
            </>
          }
        />

        {contentKey === 'gcc' ? (
          <section className="section-padding pt-0">
            <div className="container-wide max-w-4xl mx-auto">
              <GeoLLMAnswerBlock
                question="What is market research in the GCC for pharma and healthcare?"
                answer="Market research in the GCC is primary evidence work across Saudi Arabia, the UAE, Qatar, Kuwait, Oman, and Bahrain — sizing, physician and payer interviews, hospital procurement intelligence, and pricing research aligned to SFDA, NUPCO, MOHAP, and emirate insurers."
                points={[
                  {
                    title: 'Six markets, one reference-price chain',
                    description:
                      'Saudi SFDA pricing typically anchors later Gulf listings; studies model the cascade before launch sequence is fixed.',
                  },
                  {
                    title: 'Bilingual field teams',
                    description:
                      'BioNixus fields Arabic–English programmes from Al Khobar, Dubai, and Cairo with verified hospital rosters instead of generic panels.',
                  },
                  {
                    title: 'IQVIA-alternative positioning',
                    description:
                      'Syndicated audits size the market; BioNixus delivers named-specialist primary research when access and tender decisions matter.',
                  },
                ]}
                summary="Use the country pages below for regulator detail, or request a scoped GCC proposal from BioNixus."
              />
            </div>
          </section>
        ) : null}

        <DirectoryJumpNav
          items={[
            { href: '#regulatory', label: isRtl ? 'التنظيم' : 'Regulator' },
            { href: '#structure', label: isRtl ? 'الهيكل' : 'Structure' },
            { href: '#services', label: isRtl ? 'الخدمات' : 'Services' },
            { href: '#related', label: isRtl ? 'روابط' : 'Related' },
            { href: '#faq', label: isRtl ? 'أسئلة' : 'FAQ' },
          ]}
        />

        <DirectorySection id="regulatory" eyebrow={isRtl ? 'السياق' : 'Context'} title={regulatory.heading}>
          <div className="space-y-4 max-w-3xl">
            {regulatory.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </DirectorySection>

        <section className="section-padding py-10 bg-muted/20" id="structure">
          <div className="container-wide max-w-5xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground">
              {marketStructure.heading}
            </h2>
            {marketStructure.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="section-padding py-10" id="services">
          <div className="container-wide max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-6">
              {services.heading}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {services.items.map((item) => (
                <DirectoryDriverCard key={item.title} title={item.title} desc={item.description} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding py-10 bg-muted/20">
          <div className="container-wide max-w-5xl mx-auto space-y-4">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground">
              {methodology.heading}
            </h2>
            {methodology.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="section-padding py-10">
          <div className="container-wide max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">
              {therapyFocus.heading}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">{therapyFocus.paragraph}</p>
            <ul className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground list-disc pl-5">
              {therapyFocus.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-padding py-10 bg-muted/20">
          <div className="container-wide max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-6">
              {process.heading}
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {process.steps.map((step) => (
                <DirectoryDriverCard key={step.title} title={step.title} desc={step.body} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding py-10">
          <div className="container-wide max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-4">
              {deliverables.heading}
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
              {deliverables.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-padding py-8">
          <div className="container-wide max-w-5xl mx-auto">
            <h2 className="text-xl font-semibold text-foreground mb-3">
              {isRtl ? 'إطار القرار للإدارة' : 'Decision blueprint for leadership teams'}
            </h2>
            <div className="grid md:grid-cols-3 gap-3">
              <article className="rounded-xl border border-border bg-card p-4">
                <h3 className="font-semibold text-foreground mb-2">
                  {isRtl ? 'لماذا يهم' : 'Why it matters'}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{decisionBlueprint.why}</p>
              </article>
              <article className="rounded-xl border border-border bg-card p-4">
                <h3 className="font-semibold text-foreground mb-2">
                  {isRtl ? 'ماذا تقول الأدلة' : 'What the evidence says'}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{decisionBlueprint.evidence}</p>
              </article>
              <article className="rounded-xl border border-border bg-card p-4">
                <h3 className="font-semibold text-foreground mb-2">
                  {isRtl ? 'الخطوة التالية' : 'What to do next'}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{decisionBlueprint.next}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section-padding py-8 bg-muted/20" id="related">
          <div className="container-wide max-w-5xl mx-auto">
            <h2 className="text-xl font-semibold text-foreground mb-3">
              {isRtl ? 'صفحات ذات صلة' : 'Related country and intent pages'}
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {relatedLinks.map((link) => (
                <DirectoryLinkTile key={`${link.to}-${link.label}`} to={link.to} title={link.label} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding py-8" id="faq">
          <div className="container-wide max-w-5xl mx-auto">
            <h2 className="text-2xl font-semibold text-foreground mb-3">
              {isRtl ? 'الأسئلة الشائعة' : 'FAQs'}
            </h2>
            <DirectoryFaqList items={faqItems.map((item) => ({ q: item.question, a: item.answer }))} />
          </div>
        </section>

        <CTASection variant="country" countryName={countryLabel} />
      </main>
      <Footer />
    </div>
  );
}
