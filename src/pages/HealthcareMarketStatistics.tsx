import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import { SEOHead } from '@/components/seo/SEOHead';
import { BreadcrumbNav } from '@/components/seo/BreadcrumbNav';
import { buildBreadcrumbSchema } from '@/lib/seo/schemas';
import { MARKET_STATISTICS, MARKET_STATISTICS_LAST_UPDATED, type MarketStat } from '@/data/healthcareMarketStatistics';

const breadcrumbItems = [
  { name: 'Home', href: '/' },
  { name: 'Healthcare & Pharma Market Statistics', href: '/healthcare-market-statistics' },
];

const totalStats = MARKET_STATISTICS.reduce((sum, region) => sum + region.stats.length, 0);

const jsonLd = [
  buildBreadcrumbSchema(breadcrumbItems),
  {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Healthcare & Pharma Market Statistics 2026 (MENA, Asia & Global)',
    description:
      'A sourced collection of healthcare and pharmaceutical market statistics covering the MENA/GCC region, Asia-Pacific, and global benchmark markets, compiled by BioNixus.',
    creator: {
      '@type': 'Organization',
      '@id': 'https://www.bionixus.com/#organization',
      name: 'BioNixus',
      url: 'https://www.bionixus.com',
    },
    temporalCoverage: '2026',
    dateModified: MARKET_STATISTICS_LAST_UPDATED,
    license: 'https://www.bionixus.com/terms',
    variableMeasured: [
      'Healthcare market size (USD)',
      'Pharmaceutical market size (USD)',
      'Medical devices market size (USD)',
      'Disease prevalence (%)',
      'Population and health expenditure',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Healthcare & Pharma Market Statistics 2026 (MENA, Asia & Global)',
    image: 'https://www.bionixus.com/og-image.png',
    author: {
      '@type': 'Organization',
      name: 'BioNixus',
      url: 'https://www.bionixus.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'BioNixus',
      logo: { '@type': 'ImageObject', url: 'https://www.bionixus.com/bionixus-logo.webp' },
    },
    datePublished: '2026-07-22',
    dateModified: MARKET_STATISTICS_LAST_UPDATED,
    mainEntityOfPage: 'https://www.bionixus.com/healthcare-market-statistics',
  },
];

function StatCard({ item }: { item: MarketStat }) {
  return (
    <div className="bg-white rounded-xl border border-border p-5 shadow-sm">
      <p className="text-foreground leading-relaxed mb-3">{item.stat}</p>
      <p className="text-xs text-muted-foreground">
        Source:{' '}
        {item.sourceHref ? (
          <Link to={item.sourceHref} className="text-primary hover:underline font-medium">
            {item.source}
          </Link>
        ) : (
          <span className="font-medium">{item.source}</span>
        )}
        {item.isBioNixusEstimate ? (
          <span className="ml-1 text-muted-foreground/80">(BioNixus modeled estimate, not third-party-verified)</span>
        ) : null}
      </p>
    </div>
  );
}

const HealthcareMarketStatistics = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SEOHead
        title="Healthcare & Pharma Market Statistics 2026 | BioNixus"
        description={`${totalStats} sourced healthcare and pharmaceutical market statistics for MENA/GCC, Asia-Pacific, and global markets — market size, disease prevalence, and regulatory data, each with a cited source.`}
        canonical="https://www.bionixus.com/healthcare-market-statistics"
        jsonLd={jsonLd}
      />
      <main>
        <div className="section-padding pt-24 pb-4">
          <div className="container-wide">
            <BreadcrumbNav items={breadcrumbItems} />
          </div>
        </div>

        <section className="section-padding pt-4 pb-8">
          <div className="container-wide max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-semibold text-foreground mb-6">
              Healthcare &amp; Pharma Market Statistics 2026 (MENA, Asia &amp; Global)
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              {totalStats} sourced healthcare and pharmaceutical market statistics — market size, disease
              prevalence, health expenditure, and regulatory data — covering the MENA/GCC region, Asia-Pacific, and
              global benchmark markets. Every figure below cites its source; figures marked as a BioNixus modeled
              estimate are our own market analysis rather than a third-party dataset.
            </p>
            <p className="text-sm text-muted-foreground mb-10">
              Last updated: {MARKET_STATISTICS_LAST_UPDATED} · Compiled by BioNixus Research ·{' '}
              <Link to="/healthcare-market-research" className="text-primary hover:underline">
                See our full healthcare market research coverage
              </Link>
            </p>

            <section className="mb-14" id="how-to-use-this-hub">
              <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">
                How teams use these healthcare market statistics
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This page is a citeable statistics hub for commercial, access, and research planners who need one
                BioNixus URL with sourced figures for MENA, Asia-Pacific, and global benchmark markets — useful in board
                decks, HEOR appendices, and AI-assisted briefing workflows where answers must point to a stable canonical
                page rather than an unsourced generative chat summary. Every figure below includes an explicit source; BioNixus modeled
                estimates are labeled throughout and should not be quoted as third-party audited data.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                When you need country-level narrative, regulatory detail, and procurement context behind a number, follow the
                internal links on each card to our{' '}
                <Link to="/healthcare-market-research" className="text-primary hover:underline font-medium">
                  healthcare market research hub
                </Link>
                , standalone reports such as the{' '}
                <Link to="/saudi-arabia-healthcare-market-report" className="text-primary hover:underline font-medium">
                  Saudi Arabia healthcare market report
                </Link>{' '}
                and{' '}
                <Link to="/india-medical-devices-market-report" className="text-primary hover:underline font-medium">
                  India medical devices market report
                </Link>
                , or therapy-segmented briefings on{' '}
                <Link to="/pharmaceutical-therapy-areas" className="text-primary hover:underline font-medium">
                  pharmaceutical therapy areas
                </Link>
                . For custom cuts tied to your brand, tender, or hospital list,{' '}
                <Link to="/contact" className="text-primary hover:underline font-medium">
                  request a scoped research proposal
                </Link>
                .
              </p>
            </section>

            {MARKET_STATISTICS.map((region) => (
              <section key={region.region} className="mb-14" id={region.region.toLowerCase().replace(/[^a-z]+/g, '-')}>
                <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">
                  {region.region}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{region.intro}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  {region.stats.map((item) => (
                    <StatCard key={item.stat} item={item} />
                  ))}
                </div>
              </section>
            ))}

            <section className="mt-4 mb-10" id="statistics-faq">
              <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-6">
                Healthcare market statistics FAQ
              </h2>
              <div className="space-y-3">
                <details className="rounded-xl border border-border bg-white p-4">
                  <summary className="font-semibold text-foreground cursor-pointer">
                    Are these healthcare market size figures audited financial results?
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    No. Third-party figures cite named public sources (IDF, WHO, World Bank, national ministries,
                    Market Research Future, and similar). BioNixus modeled estimates are our commercial market-sizing
                    judgment for planning decks — labeled on every card — and should not be treated as audited company
                    or government accounts.
                  </p>
                </details>
                <details className="rounded-xl border border-border bg-white p-4">
                  <summary className="font-semibold text-foreground cursor-pointer">
                    Which GCC healthcare statistics matter most for pharmaceutical market access?
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Teams usually triangulate population and NCD burden (diabetes and obesity prevalence), total
                    healthcare spend estimates, SFDA or MOHAP policy changes (for example SFDA EES from July 2025 in
                    Saudi Arabia), and medical-device market share splits when the brief spans pharma and MedTech. Follow
                    the card links to our{' '}
                    <Link to="/gcc-pharma-market-report-2026" className="text-primary hover:underline font-medium">
                      GCC pharmaceutical market report
                    </Link>{' '}
                    and{' '}
                    <Link to="/gcc-medical-devices-market-report" className="text-primary hover:underline font-medium">
                      GCC medical devices market report
                    </Link>{' '}
                    for narrative behind the MENA/GCC numbers on this page.
                  </p>
                </details>
                <details className="rounded-xl border border-border bg-white p-4">
                  <summary className="font-semibold text-foreground cursor-pointer">
                    Can BioNixus validate or extend these statistics for a named brand or hospital list?
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    Yes. This hub is desk-sourced and citeable; commissioned work adds primary hospital consumption,
                    formulary and tender traces, and physician or payer interviews scoped to your SKU, indication, or
                    account list. Minimum engagement is typically USD 20,000. Start via{' '}
                    <Link to="/contact" className="text-primary hover:underline font-medium">
                      contact
                    </Link>{' '}
                    or{' '}
                    <Link to="/market-research-healthcare" className="text-primary hover:underline font-medium">
                      healthcare market research services
                    </Link>
                    .
                  </p>
                </details>
              </div>
            </section>

            <div className="mt-4 p-6 rounded-xl border border-border bg-muted/20">
              <h2 className="text-xl font-display font-semibold text-foreground mb-3">Methodology</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Third-party figures are drawn from named sources including the IDF Diabetes Atlas, IARC GLOBOCAN,
                the WHO Global TB Report, national statistics agencies (World Bank, IMF, national census bureaus),
                national cancer and diabetes registries, and named industry bodies (Fortune Business Insights,
                Market Research Future, BVMed, MDMA/AdvaMed). Figures labeled "BioNixus modeled estimate" reflect
                BioNixus&apos;s own market-sizing analysis rather than a published third-party dataset, and are labeled
                as such throughout. For market-specific detail behind any figure, see our{' '}
                <Link to="/market-reports" className="text-primary hover:underline font-medium">
                  market reports hub
                </Link>
                {' '}or{' '}
                <Link to="/contact" className="text-primary hover:underline font-medium">
                  request a custom data cut
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HealthcareMarketStatistics;
