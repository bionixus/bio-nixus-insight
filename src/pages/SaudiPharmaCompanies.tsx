import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import { BookOpen, Building2, Globe, ShieldCheck, Pill, TrendingUp, Truck, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { languagePaths } from '@/lib/seo';
import { Helmet } from 'react-helmet-async';
import OpenGraphMeta from '@/components/OpenGraphMeta';
import { ConversionCTA } from '@/components/conversion/ConversionCTA';
import { PharmaDirectoryBridge } from '@/components/seo/PharmaDirectoryBridge';
import { useScrollThreshold } from '@/hooks/useScrollThreshold';
import { getPharmaGuideConfig } from '@/data/reportConversionConfig';
import { PharmaCompaniesGccHubLinks } from '@/components/seo/PharmaCompaniesGccHubLinks';
import { PharmaCompaniesQuickAnswer } from '@/components/seo/PharmaCompaniesQuickAnswer';
import { buildPharmaCompaniesFaqLd, buildPharmaCompaniesItemListLd } from '@/components/seo/pharmaCompaniesSeo';
import { PharmaCompaniesFaqSection } from '@/components/seo/PharmaCompaniesFaqSection';
import { CountryDirectoryLinks } from '@/components/seo/CountryDirectoryLinks';
import { LegacyDirectoryChrome } from '@/components/seo/DirectoryPremium';
import {
  ReportConsultationBand,
  ReportContentWithAside,
  ReportEarlyCtaBar,
  ReportMidPageCta,
  ReportReadingProgress,
} from '@/components/report-conversion';
import { PharmaCompaniesResearchLinks } from '@/components/seo/PharmaCompaniesResearchLinks';

const PHARMA_CONVERSION = getPharmaGuideConfig('saudi-arabia');

interface PharmaCompany {
  name: string;
  hq: string;
  type: 'Local Manufacturer' | 'MNC Office' | 'Distributor' | 'Regional';
  therapeuticAreas: string;
  notes: string;
}

const pharmaCompanies: PharmaCompany[] = [
  { name: 'SPIMACO (Saudi Pharmaceutical Industries & Medical Appliances)', hq: 'Saudi Arabia', type: 'Local Manufacturer', therapeuticAreas: 'Multi-therapeutic, generics, OTC, biosimilars', notes: 'Largest local pharma; 6.4% KSA market share; SAR 1.68B revenue (2024); 2.3B units produced' },
  { name: 'Jamjoom Pharma', hq: 'Saudi Arabia', type: 'Local Manufacturer', therapeuticAreas: 'Ophthalmology, dermatology, consumer health', notes: 'SAR 1.3B revenue; 175M units; dominant in ophthalmology; operates in 36 countries' },
  { name: 'Tabuk Pharmaceutical', hq: 'Saudi Arabia', type: 'Local Manufacturer', therapeuticAreas: 'Generics, anti-infectives, gastroenterology', notes: '2nd largest domestic producer; Astellas partnership; growing GCC exports' },
  { name: 'SAJA Pharmaceutical', hq: 'Saudi Arabia', type: 'Local Manufacturer', therapeuticAreas: 'Generics, cardiovascular, anti-diabetics', notes: 'Jeddah-based manufacturer; Vision 2030 beneficiary' },
  { name: 'Riyadh Pharma', hq: 'Saudi Arabia', type: 'Local Manufacturer', therapeuticAreas: 'Generics, oral solids, liquids, semi-solids', notes: 'Riyadh-based GMP manufacturer; growing product portfolio' },
  { name: 'Dallah Pharma', hq: 'Saudi Arabia', type: 'Local Manufacturer', therapeuticAreas: 'Generics, OTC, consumer health', notes: 'Part of Dallah Healthcare Group; integrated hospital-pharma model' },
  { name: 'Pfizer', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Oncology, vaccines, inflammation, rare diseases', notes: 'Major SFDA-registered portfolio; significant MOH tender presence' },
  { name: 'Novartis', hq: 'Switzerland', type: 'MNC Office', therapeuticAreas: 'Oncology, immunology, ophthalmology, cardiovascular', notes: '#1 MNC by value sales in MEA; strong KSA hospital formulary presence' },
  { name: 'Roche', hq: 'Switzerland', type: 'MNC Office', therapeuticAreas: 'Oncology, haematology, neuroscience, diagnostics', notes: 'Leading oncology portfolio; diagnostics division also major in KSA' },
  { name: 'Sanofi', hq: 'France', type: 'MNC Office', therapeuticAreas: 'Diabetes, vaccines, rare diseases, consumer health', notes: '#2 MNC globally in MEA; strong insulin and vaccine franchise' },
  { name: 'AstraZeneca', hq: 'UK / Sweden', type: 'MNC Office', therapeuticAreas: 'Oncology, respiratory, cardiovascular, rare diseases', notes: 'Growing rapidly in KSA; active in SFDA priority review programmes' },
  { name: 'GSK (GlaxoSmithKline)', hq: 'UK', type: 'MNC Office', therapeuticAreas: 'Vaccines, respiratory, HIV, consumer health', notes: 'Largest vaccine supplier in KSA; strong respiratory franchise' },
  { name: 'MSD (Merck & Co.)', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Oncology, vaccines, infectious disease, diabetes', notes: 'Keytruda market leader in immuno-oncology; HPV vaccine programme' },
  { name: 'AbbVie', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Immunology, oncology, neuroscience, aesthetics', notes: 'Humira & Rinvoq franchise; growing dermatology presence' },
  { name: 'Eli Lilly', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Diabetes, oncology, immunology, neuroscience', notes: 'Fastest-growing MNC in MEA (100%+ YoY); GLP-1 demand surge' },
  { name: 'Novo Nordisk', hq: 'Denmark', type: 'MNC Office', therapeuticAreas: 'Diabetes, obesity, rare diseases, haemophilia', notes: 'Insulin market leader; Ozempic/Wegovy driving explosive growth' },
  { name: 'Boehringer Ingelheim', hq: 'Germany', type: 'MNC Office', therapeuticAreas: 'Respiratory, cardiovascular, metabolism, oncology', notes: 'Jardiance diabetes franchise; growing respiratory portfolio' },
  { name: 'Hikma Pharmaceuticals', hq: 'Jordan / UK', type: 'Regional', therapeuticAreas: 'Injectables, generics, branded generics', notes: 'MENA-headquartered MNC; strong injectable portfolio in KSA hospitals' },
  { name: 'NAHDI Medical Company', hq: 'Saudi Arabia', type: 'Distributor', therapeuticAreas: 'Retail pharmacy, OTC, consumer health', notes: 'Largest pharmacy chain in KSA (1,100+ stores); major OTC distributor' },
  { name: 'Al Dawaa Pharmacies', hq: 'Saudi Arabia', type: 'Distributor', therapeuticAreas: 'Retail pharmacy, OTC, consumer health', notes: '2nd largest pharmacy chain; 900+ stores nationwide' },
  { name: 'Avalon Pharma', hq: 'Riyadh', type: 'Local Manufacturer', therapeuticAreas: 'Dermatology, respiratory, consumer health', notes: 'SFDA-licensed manufacturer listed in Riyadh' },
  { name: 'Jazeera Pharmaceutical Industries', hq: 'Riyadh', type: 'Local Manufacturer', therapeuticAreas: 'Generics', notes: 'SFDA-licensed manufacturer' },
  { name: 'Batterjee Pharma', hq: 'Jeddah', type: 'Local Manufacturer', therapeuticAreas: 'Generics, contract manufacturing', notes: 'SFDA-licensed manufacturer' },
  { name: 'Tamer Group', hq: 'Jeddah', type: 'Distributor', therapeuticAreas: 'Hospital and retail distribution', notes: 'National distributor' },
  { name: 'Bayer', hq: 'Germany', type: 'MNC Office', therapeuticAreas: 'Cardiovascular, consumer health, oncology', notes: 'SFDA-registered portfolio' },
  { name: 'Abbott', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Diagnostics, nutrition, established pharmaceuticals', notes: 'SFDA-registered portfolio' },
  { name: 'Johnson & Johnson', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Immunology, oncology, neuroscience', notes: 'SFDA-registered innovative portfolio' },
  { name: 'Servier', hq: 'France', type: 'MNC Office', therapeuticAreas: 'Cardiology, oncology', notes: 'SFDA-registered portfolio' },
  { name: 'Organon', hq: 'USA', type: 'MNC Office', therapeuticAreas: "Women's health, biosimilars", notes: 'SFDA-registered portfolio' },
  { name: 'Sandoz', hq: 'Switzerland', type: 'MNC Office', therapeuticAreas: 'Generics, biosimilars', notes: 'SFDA-registered generics and biosimilars' },
  { name: 'Merck Group', hq: 'Germany', type: 'MNC Office', therapeuticAreas: 'Oncology, fertility, neurology', notes: 'SFDA-registered. Distinct from MSD' },
  { name: 'Takeda', hq: 'Japan', type: 'MNC Office', therapeuticAreas: 'Gastroenterology, oncology, rare diseases', notes: 'SFDA-registered portfolio' },
  { name: 'Amgen', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Oncology, inflammation, bone health', notes: 'SFDA-registered biologic portfolio' },
  { name: 'Gilead', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Virology, oncology', notes: 'SFDA-registered portfolio' },
  { name: 'Viatris', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Generics, established brands', notes: 'SFDA-registered portfolio' },
  { name: 'Astellas', hq: 'Japan', type: 'MNC Office', therapeuticAreas: 'Oncology, urology, immunology', notes: 'SFDA-registered portfolio; local manufacturing partnership with Tabuk' },
  { name: 'Daiichi Sankyo', hq: 'Japan', type: 'MNC Office', therapeuticAreas: 'Cardiovascular, oncology', notes: 'SFDA-registered portfolio' },
  { name: 'Bristol-Myers Squibb', hq: 'USA', type: 'MNC Office', therapeuticAreas: 'Oncology, haematology, immunology', notes: 'SFDA-registered portfolio' },
  { name: 'Teva', hq: 'Israel', type: 'MNC Office', therapeuticAreas: 'Generics, specialty, respiratory', notes: 'SFDA-registered generics and specialty portfolio' },
  { name: 'Menarini', hq: 'Italy', type: 'MNC Office', therapeuticAreas: 'Cardiology, pain, respiratory', notes: 'SFDA-registered portfolio' },
];

const faqItems = [
  { q: 'How many pharmaceutical companies operate in Saudi Arabia?', a: 'Saudi Arabia has approximately 19 licensed pharmaceutical manufacturers and hundreds of registered pharmaceutical companies including multinational offices and distributors. The market is the largest in the GCC, valued at $12.4 billion, with local companies like SPIMACO holding 6.4% market share and growing under Vision 2030 localisation incentives.' },
  { q: 'What is the size of Saudi Arabia\'s pharmaceutical market?', a: 'Saudi Arabia\'s pharmaceutical market is valued at approximately US$12.4 billion (SAR 46.5B), representing 46.5% of the total GCC pharmaceutical market. The market is growing at 11.1% year-over-year, driven by chronic disease burden, Vision 2030 healthcare investment, and mandatory insurance expansion.' },
  { q: 'How do you register a pharmaceutical product with SFDA?', a: 'Drug registration with the Saudi Food and Drug Authority (SFDA) requires submission of a Common Technical Document (CTD) in electronic format (eCTD). The process typically takes 8-18 months and requires a local scientific office (authorised representative), GMP certificates, stability data for Zone IVB climate, Arabic labelling, and clinical trial data.' },
  { q: 'How does pharmaceutical pricing work in Saudi Arabia?', a: 'Saudi Arabia uses External Reference Pricing (ERP) benchmarked against 14 reference countries. The SFDA evaluates proposed prices against this basket. Government procurement through MOH and military hospitals covers ~60% of the market through competitive tenders, while the private sector (~40%) operates under regulated maximum retail prices.' },
  { q: 'Is local pharmaceutical manufacturing required in Saudi Arabia?', a: 'Local manufacturing is not legally required but is strongly incentivised under Vision 2030, which targets 40% local pharmaceutical production. Benefits include priority SFDA regulatory review, preferential government procurement (60%+ of government contracts), tax incentives, and extended market exclusivity periods.' },
  { q: 'Do I need a local partner to sell pharmaceuticals in Saudi Arabia?', a: 'Yes, foreign pharmaceutical companies must appoint a local scientific office (authorised representative) to handle SFDA regulatory submissions, in-country logistics, and pharmacovigilance obligations. This is a legal requirement for all foreign manufacturers.' },
];

const SaudiPharmaCompanies = () => {
  const past70Percent = useScrollThreshold(70);
  const { language } = useLanguage();
  const basePath = languagePaths[language] || '/';
  const citationUrl = 'https://www.bionixus.com/pharmaceutical-companies-saudi-arabia';

  const ogTitle = "Top 20 Pharmaceutical Companies in Saudi Arabia (2026 List)";
  const ogDescription = "2026 ranking of pharmaceutical companies in Saudi Arabia — SPIMACO, Tabuk, MNCs, NUPCO tenders and localization. By BioNixus, KSA healthcare research experts.";
  return (
    <div className="directory-page min-h-screen">
      <Helmet>
        <title>Top 20 Pharmaceutical Companies in Saudi Arabia (2026 List)</title>
        <meta name="description" content="2026 ranking of pharmaceutical companies in Saudi Arabia — SPIMACO, Tabuk, MNCs, NUPCO tenders and localization. By BioNixus, KSA healthcare research experts." />        <link rel="canonical" href={citationUrl} />
        <script type="application/ld+json">{JSON.stringify(buildPharmaCompaniesItemListLd(citationUrl, pharmaCompanies.map((c) => c.name)))}</script>
        <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', image: 'https://www.bionixus.com/og-image.png', headline: 'Pharmaceutical Companies in Saudi Arabia: Complete Industry Guide 2026', description: 'Comprehensive guide to pharmaceutical companies operating in Saudi Arabia — local manufacturers, MNC offices, distributors, $12.4B market data, SFDA regulatory landscape, and Vision 2030 outlook.', url: citationUrl, datePublished: '2026-02-15', dateModified: '2026-12-12', author: { '@type': 'Organization', '@id': 'https://www.bionixus.com/#organization', name: 'BioNixus' }, publisher: { '@type': 'Organization', '@id': 'https://www.bionixus.com/#organization', name: 'BioNixus', logo: { '@type': 'ImageObject', url: 'https://www.bionixus.com/bionixus-logo.webp', width: 512, height: 512 } } })}</script>
        <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bionixus.com/' }, { '@type': 'ListItem', position: 2, name: 'Resources', item: 'https://www.bionixus.com/resources' }, { '@type': 'ListItem', position: 3, name: 'Pharmaceutical Companies in Saudi Arabia', item: citationUrl }] })}</script>
        <script type="application/ld+json">{JSON.stringify(buildPharmaCompaniesFaqLd(citationUrl, faqItems))}</script>
      </Helmet>
      <OpenGraphMeta
        title={ogTitle}
        description={ogDescription}
        image="https://www.bionixus.com/og-image.png"
        url={citationUrl}
        type="article"
        locale={language === 'ar' ? 'ar_SA' : 'en_US'}
        alternateLocales={language === 'ar' ? ['en_US'] : ['ar_SA']}
      />
      <Navbar />
      <ReportReadingProgress progressId="pharma-guide-rp-saudi-arabia" />
      <main>
        <LegacyDirectoryChrome
          breadcrumbs={[
            { name: 'Home', href: basePath },
            { name: 'Resources', href: '/resources' },
            { name: 'Pharmaceutical Companies in Saudi Arabia', href: '/pharmaceutical-companies-saudi-arabia' },
          ]}
          h1="Pharmaceutical Companies in Saudi Arabia"
          lead={
            <>
              Saudi Arabia&apos;s pharmaceutical market is valued at approximately USD 12.4 billion in 2026, the largest in the GCC, with around 19 licensed local manufacturers alongside multinational offices and major distributors. Pharmaceutical companies in Saudi Arabia lead GCC and MENA spend — use <Link to="/healthcare-market-research">healthcare market research</Link> for Kingdom and Gulf programmes. For market research firms in KSA supporting these manufacturers, see our <Link to="/insights/top-market-research-companies-saudi-arabia-2026">2026 ranking of market research firms KSA</Link>. This guide covers major pharma companies, SFDA regulatory framework, Vision 2030 manufacturing targets, market data, distribution channels, and strategic opportunities.
            </>
          }
          metaLine="Last updated: February 2026 · Sources: SFDA, BioNixus MEA, SPIMACO, Jamjoom Pharma, Al Jazira Capital, company filings"
          stats={[
            { value: '$12.4B', label: 'Pharmaceutical market value' },
            { value: '11.1%', label: 'Year-over-year growth' },
            { value: '36.9M', label: 'Population' },
            { value: '$336', label: 'Pharma spending per capita' },
          ]}
          jumpItems={[
            { href: '#pharma-companies-quick-answer', label: 'Answer' },
            { href: '#market-overview', label: 'Overview' },
            { href: '#top-companies', label: 'Companies' },
            { href: '#companies-by-category', label: 'Categories' },
            { href: '#regulatory-landscape', label: 'Regulator' },
            { href: '#distribution-channels', label: 'Channels' },
            { href: '#growth-drivers', label: 'Drivers' },
            { href: '#faq', label: 'FAQ' },
          ]}
          proposalLabel="Request a Saudi Arabia proposal"
          citationUrl={citationUrl}
          citeHeadline="Pharmaceutical Companies in Saudi Arabia: Complete Industry Guide 2026"
          citeMonthYear="Dec. 2026"
        />
        <ReportEarlyCtaBar config={PHARMA_CONVERSION} />

        <PharmaCompaniesQuickAnswer
          country="saudi-arabia"
          marketSize="approximately USD 12.4 billion"
          growthRate="largest GCC pharmaceutical market"
          regulatorLabel="Saudi Food and Drug Authority (SFDA) and NUPCO procurement"
          topCompanyNames={pharmaCompanies.map((c) => c.name)}
          extraSentence="Updated December 2026."
        />

        <ReportContentWithAside config={PHARMA_CONVERSION}>

        <section className="section-padding py-16" id="market-overview"><div className="container-wide max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">Saudi Arabia Pharmaceutical Market Overview</h2>
          <div className="prose-body text-muted-foreground leading-relaxed space-y-4 max-w-4xl">
            <p>Saudi Arabia&apos;s pharmaceutical market is the <strong className="text-foreground">largest in the GCC and wider MENA region</strong>, valued at approximately <strong className="text-foreground">US$12.4 billion (SAR 46.5 billion)</strong>. The Kingdom accounts for roughly 46.5% of total GCC pharmaceutical sales and 36.7% of the broader Middle East &amp; Africa market. With a population of 36.9 million and per-capita pharmaceutical spending of <strong className="text-foreground">$336</strong>, Saudi Arabia represents the single most important market for any pharmaceutical company targeting the Middle East.</p>
            <p>The market is growing at <strong className="text-foreground">11.1% year-over-year</strong>, driven by Vision 2030 healthcare transformation, mandatory insurance expansion, rising chronic disease burden, and one of the youngest populations in the Gulf region. Vision 2030 has set an ambitious target of achieving <strong className="text-foreground">40% local pharmaceutical manufacturing</strong> (up from approximately 20%), creating massive opportunities for companies willing to invest in local production infrastructure.</p>
            <p>Currently, approximately 80% of pharmaceuticals consumed in Saudi Arabia are imported, though this dependency is decreasing as local manufacturing capacity expands. Oncology drugs represent the largest therapeutic segment, followed by diabetes medications — Saudi Arabia has one of the highest diabetes prevalence rates globally at over 15% of the adult population.</p>
            <p>For a broader regional comparison, see our <Link to="/mena-pharma-market-data" className="text-primary hover:underline">MENA Pharmaceutical Market Data 2026</Link> and <Link to="/gcc-market-access-guide" className="text-primary hover:underline">GCC Pharmaceutical Market Access Guide</Link>. For pharmacy-specific retail research, see <Link to="/pharmacies-saudi-arabia-marketing" className="text-primary hover:underline">pharmacy market research and marketing automation in Saudi Arabia</Link>.</p>
          </div>
        </div></section>

        <section className="section-padding py-16 bg-muted/30" id="top-companies"><div className="container-wide max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">Top Pharmaceutical Companies in Saudi Arabia</h2>
          <p className="text-muted-foreground mb-8 max-w-3xl">The following table lists the major pharmaceutical companies operating in Saudi Arabia — including local manufacturers, multinational corporation offices, regional players, and leading pharmacy chains.</p>
          <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full text-sm"><thead><tr className="bg-primary/5 border-b border-border"><th className="text-left px-4 py-3 font-semibold text-foreground">Company</th><th className="text-left px-4 py-3 font-semibold text-foreground">HQ</th><th className="text-left px-4 py-3 font-semibold text-foreground hidden md:table-cell">Type</th><th className="text-left px-4 py-3 font-semibold text-foreground hidden lg:table-cell">Therapeutic Areas</th><th className="text-left px-4 py-3 font-semibold text-foreground hidden xl:table-cell">Notes</th></tr></thead><tbody>
            {pharmaCompanies.map((c, i) => (<tr key={c.name} className={`border-b border-border ${i % 2 === 0 ? 'bg-card' : 'bg-muted/20'}`}><td className="px-4 py-3 font-medium text-foreground">{c.name}</td><td className="px-4 py-3 text-muted-foreground">{c.hq}</td><td className="px-4 py-3 hidden md:table-cell"><span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${c.type === 'Local Manufacturer' ? 'bg-green-50 text-green-700' : c.type === 'MNC Office' ? 'bg-blue-50 text-blue-700' : c.type === 'Regional' ? 'bg-amber-50 text-amber-700' : 'bg-purple-50 text-purple-700'}`}>{c.type}</span></td><td className="px-4 py-3 text-muted-foreground hidden lg:table-cell">{c.therapeuticAreas}</td><td className="px-4 py-3 text-muted-foreground text-xs hidden xl:table-cell">{c.notes}</td></tr>))}
          </tbody></table></div>
          <PharmaDirectoryBridge
            countryName="Saudi Arabia"
            directorySlug="saudi-arabia"
            ctaId="pharma_companies_saudi-arabia_after_table"
          />

        </div></section>

        <ReportMidPageCta config={PHARMA_CONVERSION} />

        <section className="section-padding py-16" id="companies-by-category"><div className="container-wide max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">List of Pharmaceutical Companies in Saudi Arabia by Category</h2>
          <p className="text-muted-foreground mb-10 max-w-3xl">Saudi Arabia pharmaceutical companies span local manufacturers benefiting from Vision 2030 incentives, multinational corporations with regional offices, and major pharmacy chains dominating retail distribution.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-xl p-6"><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center"><Pill className="w-5 h-5 text-green-700" /></div><h3 className="text-lg font-display font-semibold text-foreground">Local Manufacturers</h3></div><p className="text-sm text-muted-foreground mb-4">Saudi Arabia has approximately 19 licensed pharmaceutical manufacturers, led by SPIMACO with 6.4% market share. Vision 2030 targets 40% local production, creating incentives including priority SFDA review, preferential procurement, and tax benefits for domestic manufacturers.</p><ul className="space-y-1.5 text-sm text-foreground">{pharmaCompanies.filter(c => c.type === 'Local Manufacturer').map(c => (<li key={c.name} className="flex items-start gap-2"><span className="text-green-600 mt-1 shrink-0">&#x2713;</span> {c.name}</li>))}</ul></div>
            <div className="bg-card border border-border rounded-xl p-6"><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center"><Globe className="w-5 h-5 text-blue-700" /></div><h3 className="text-lg font-display font-semibold text-foreground">Multinational Pharma Offices</h3></div><p className="text-sm text-muted-foreground mb-4">Major global pharmaceutical companies maintain regional offices or scientific offices in Saudi Arabia. MNCs collectively dominate the innovator drug segment and drive the adoption of advanced therapies. The Kingdom is typically the first or second GCC market entry priority for most MNCs.</p><ul className="space-y-1.5 text-sm text-foreground">{pharmaCompanies.filter(c => c.type === 'MNC Office').map(c => (<li key={c.name} className="flex items-start gap-2"><span className="text-blue-600 mt-1 shrink-0">&#x2713;</span> {c.name}</li>))}</ul></div>
            <div className="bg-card border border-border rounded-xl p-6"><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center"><Building2 className="w-5 h-5 text-amber-700" /></div><h3 className="text-lg font-display font-semibold text-foreground">Regional Pharma Companies</h3></div><p className="text-sm text-muted-foreground mb-4">Regional pharmaceutical companies from Jordan and the UAE play important roles in the Saudi generics and injectable segments, benefiting from GCC regulatory harmonisation.</p><ul className="space-y-1.5 text-sm text-foreground">{pharmaCompanies.filter(c => c.type === 'Regional').map(c => (<li key={c.name} className="flex items-start gap-2"><span className="text-amber-600 mt-1 shrink-0">&#x2713;</span> {c.name}</li>))}</ul></div>
            <div className="bg-card border border-border rounded-xl p-6"><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center"><Truck className="w-5 h-5 text-purple-700" /></div><h3 className="text-lg font-display font-semibold text-foreground">Pharmacy Chains &amp; Distributors</h3></div><p className="text-sm text-muted-foreground mb-4">Saudi Arabia&apos;s retail pharmacy market is dominated by major chains — NAHDI (1,100+ stores) and Al Dawaa (900+ stores) together cover the majority of private-sector dispensing nationwide.</p><ul className="space-y-1.5 text-sm text-foreground">{pharmaCompanies.filter(c => c.type === 'Distributor').map(c => (<li key={c.name} className="flex items-start gap-2"><span className="text-purple-600 mt-1 shrink-0">&#x2713;</span> {c.name}</li>))}</ul></div>
          </div>
        </div></section>

        <section className="section-padding py-16 bg-muted/30" id="regulatory-landscape"><div className="container-wide max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">Pharma Companies in Saudi Arabia: SFDA Regulatory Landscape</h2>
          <p className="text-muted-foreground mb-10 max-w-3xl">The Saudi Food and Drug Authority (SFDA) is one of the most sophisticated pharmaceutical regulators in the Middle East, increasingly aligned with ICH guidelines. For the full step-by-step process, timelines, and fees, see our <Link to="/blog/sfda-drug-registration-guide" className="text-primary hover:underline">SFDA drug registration guide to pharmaceutical product registration in Saudi Arabia</Link>.</p>
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="bg-card border border-border rounded-xl p-6"><h3 className="text-lg font-display font-semibold text-foreground mb-4 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-primary" />Regulatory Authority</h3><p className="text-sm text-muted-foreground leading-relaxed mb-4">The <strong className="text-foreground">Saudi Food and Drug Authority (SFDA)</strong> oversees all pharmaceutical registration, quality control, pricing, pharmacovigilance, and import licensing. SFDA uses an <strong className="text-foreground">electronic CTD (eCTD) submission system</strong>, making it one of the most modern regulators in the region.</p><div className="space-y-3"><div><p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Registration Timeline</p><p className="text-lg font-semibold text-foreground">8&ndash;18 months</p></div><div><p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Renewal Period</p><p className="text-lg font-semibold text-foreground">5 years</p></div><div><p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Pricing Model</p><p className="text-sm text-foreground">External Reference Pricing (14 reference countries)</p></div></div></div>
            <div className="bg-card border border-border rounded-xl p-6"><h3 className="text-lg font-display font-semibold text-foreground mb-4 flex items-center gap-2"><Pill className="w-5 h-5 text-primary" />Key Registration Requirements</h3><ul className="space-y-3 text-sm text-foreground"><li className="flex items-start gap-2"><span className="text-primary mt-1 shrink-0">&#x2713;</span><span>Electronic CTD (eCTD) format dossier via SFDA portal</span></li><li className="flex items-start gap-2"><span className="text-primary mt-1 shrink-0">&#x2713;</span><span>GMP certificates from SFDA-approved authorities + SFDA inspection</span></li><li className="flex items-start gap-2"><span className="text-primary mt-1 shrink-0">&#x2713;</span><span>Stability data for Zone IVB climate conditions</span></li><li className="flex items-start gap-2"><span className="text-primary mt-1 shrink-0">&#x2713;</span><span>Arabic labelling mandatory on all products</span></li><li className="flex items-start gap-2"><span className="text-primary mt-1 shrink-0">&#x2713;</span><span>Clinical trial data and bioequivalence studies (generics)</span></li><li className="flex items-start gap-2"><span className="text-primary mt-1 shrink-0">&#x2713;</span><span>Certificate of Pharmaceutical Product (CPP)</span></li><li className="flex items-start gap-2"><span className="text-amber-600 mt-1 shrink-0"><Building2 className="w-4 h-4" /></span><span className="font-medium">Local scientific office (authorised representative) mandatory</span></li></ul></div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6"><h3 className="text-lg font-display font-semibold text-foreground mb-3">Vision 2030 Manufacturing Incentives</h3><p className="text-sm text-muted-foreground leading-relaxed">Under Vision 2030, Saudi Arabia offers significant incentives for local pharmaceutical manufacturing: <strong className="text-foreground">priority SFDA regulatory review</strong> (faster approval), <strong className="text-foreground">preferential government procurement</strong> (60%+ of government hospital contracts), tax benefits, and extended market exclusivity periods. The National Industrial Development and Logistics Programme (NIDLP) targets 40% local manufacturing by 2030. For complete GCC registration details, see our <Link to="/gcc-market-access-guide" className="text-primary hover:underline">GCC Pharmaceutical Market Access Guide</Link>.</p></div>
        </div></section>

        <section className="section-padding py-16" id="distribution-channels"><div className="container-wide max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">Drug Distribution Channels in Saudi Arabia</h2>
          <p className="text-muted-foreground mb-10 max-w-3xl">Saudi Arabia&apos;s pharmaceutical distribution operates through government and private channels, with retail pharmacy chains playing an increasingly important role. See the ranked <Link to="/top-pharmacies-saudi-arabia" className="text-primary hover:underline">top 10 pharmacies in Saudi Arabia</Link> for the retail channel landscape.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-xl p-8"><h3 className="text-lg font-display font-semibold text-foreground mb-4 flex items-center gap-2"><Building2 className="w-5 h-5 text-primary" />Government Channel (~60%)</h3><div className="space-y-4 text-sm text-muted-foreground leading-relaxed"><p>MOH hospitals, military hospitals (Armed Forces Medical Services), and National Guard hospitals form the government procurement backbone. The <strong className="text-foreground">Council of Cooperative Health Insurance (CCHI)</strong> manages mandatory insurance for private-sector employees.</p><ul className="space-y-1.5"><li className="flex items-start gap-2"><span className="text-primary shrink-0">&#x25BA;</span> MOH operates 280+ hospitals and 2,300+ primary care centres</li><li className="flex items-start gap-2"><span className="text-primary shrink-0">&#x25BA;</span> Military and National Guard hospital systems</li><li className="flex items-start gap-2"><span className="text-primary shrink-0">&#x25BA;</span> Competitive tender procurement process</li><li className="flex items-start gap-2"><span className="text-primary shrink-0">&#x25BA;</span> Growing biosimilar adoption to manage costs</li></ul></div></div>
            <div className="bg-card border border-border rounded-xl p-8"><h3 className="text-lg font-display font-semibold text-foreground mb-4 flex items-center gap-2"><Users className="w-5 h-5 text-primary" />Private Sector (~40%)</h3><div className="space-y-4 text-sm text-muted-foreground leading-relaxed"><p>The private sector is growing rapidly, driven by mandatory insurance expansion and healthcare privatisation initiatives. Major hospital groups and pharmacy chains are investing heavily in capacity and service expansion.</p><ul className="space-y-1.5"><li className="flex items-start gap-2"><span className="text-primary shrink-0">&#x25BA;</span> Hospital groups: Dr. Sulaiman Al Habib, Saudi German, Kingdom Hospital</li><li className="flex items-start gap-2"><span className="text-primary shrink-0">&#x25BA;</span> NAHDI Medical (1,100+ pharmacies) &amp; Al Dawaa (900+ pharmacies)</li><li className="flex items-start gap-2"><span className="text-primary shrink-0">&#x25BA;</span> Mandatory insurance (CCHI) driving private utilisation</li><li className="flex items-start gap-2"><span className="text-primary shrink-0">&#x25BA;</span> Higher innovator drug adoption vs government channel</li></ul></div></div>
          </div>
        </div></section>

        <section className="section-padding py-16 bg-muted/30" id="growth-drivers"><div className="container-wide max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">Saudi Pharmaceutical Market Growth Drivers</h2>
          <p className="text-muted-foreground mb-10 max-w-3xl">Vision 2030 and structural demographic factors are driving sustained double-digit growth in Saudi Arabia&apos;s pharmaceutical sector.</p>
          <div className="grid md:grid-cols-3 gap-6">{[
            { title: 'Vision 2030 Transformation', desc: 'The Kingdom\'s national plan targets 40% local pharma manufacturing, healthcare sector privatisation, mandatory insurance expansion, and massive hospital building programmes. NEOM and Red Sea tourism projects include healthcare facilities.' },
            { title: 'Chronic Disease Burden', desc: 'Saudi Arabia has diabetes prevalence exceeding 15% of adults, high obesity rates, and growing cardiovascular disease burden. These chronic conditions drive sustained demand for metabolic, cardiovascular, and specialty therapies.' },
            { title: 'Mandatory Insurance Expansion', desc: 'CCHI mandatory health insurance for private-sector employees is expanding coverage, driving pharmaceutical utilisation in the private sector and creating insurance-based reimbursement dynamics.' },
            { title: 'SFDA Regulatory Modernisation', desc: 'SFDA is increasingly aligned with ICH guidelines, offering expedited pathways for innovative therapies, priority review for local manufacturers, and growing biosimilar framework — creating more predictable market access.' },
            { title: 'Population Demographics', desc: 'With 36.9 million people (70% under 35), Saudi Arabia has both a large addressable market and a growing elderly population requiring pharmaceutical care. The young demographic drives long-term market expansion.' },
            { title: 'Healthcare Infrastructure', desc: 'Massive hospital building and expansion programmes (280+ MOH hospitals, growing private sector) create continuous new formulary opportunities and increase overall pharmaceutical consumption.' },
          ].map((d) => (<div key={d.title} className="bg-card border border-border rounded-xl p-6"><h3 className="text-lg font-display font-semibold text-foreground mb-3">{d.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{d.desc}</p></div>))}</div>
        </div></section>

        <section className="section-padding py-16" id="bionixus-support"><div className="container-wide max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">How BioNixus Supports Pharma Companies in Saudi Arabia</h2>
          <p className="text-muted-foreground mb-10 max-w-3xl">
            BioNixus is a leading healthcare market research company with deep expertise in the Saudi pharmaceutical market.
            For company-level KSA programmes, see our{' '}
            <Link to="/market-research-saudi-arabia-pharmaceutical" className="text-primary hover:underline font-medium">
              market research company for Saudi pharma
            </Link>
            . For weight-management prescribing and access, see{' '}
            <Link to="/saudi-arabia-obesity-market" className="text-primary hover:underline font-medium">
              Saudi obesity / GLP-1 primary research
            </Link>
            . We help pharma, biotech, and medtech companies with:
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-10">{[
            { title: 'Physician Surveys & KOL Mapping', desc: 'Large-scale quantitative and qualitative research with Saudi physicians across MOH, military, National Guard, and private hospitals. Arabic-English bilingual capabilities.' },
            { title: 'Market Access & SFDA Strategy', desc: 'SFDA formulary strategy, competitive pricing analysis, reimbursement landscape, and payer research to optimize commercial success in the Kingdom.' },
            { title: 'Competitive Intelligence', desc: 'Real-time monitoring of competitor launches, tender outcomes, formulary changes, and market share across all therapeutic areas.' },
            { title: 'Market Entry Strategy', desc: 'Comprehensive market assessment including regulatory pathway analysis, local partner identification, KOL engagement, and go-to-market planning for the Saudi market.' },
          ].map((s) => (<div key={s.title} className="bg-card border border-border rounded-xl p-6"><h3 className="text-lg font-display font-semibold text-foreground mb-3">{s.title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p></div>))}</div>
        </div></section>

        <PharmaCompaniesResearchLinks country="saudi-arabia" />

        <section className="section-padding py-16" id="gcc-directories"><div className="container-wide max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-3">Pharmaceutical companies across the GCC</h2>
          <p className="text-muted-foreground mb-8 max-w-3xl">Compare the Saudi Arabia pharmaceutical industry with BioNixus company directories for the other Gulf and MENA markets.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <Link to="/pharmaceutical-companies-uae" className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-card p-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary">Pharmaceutical companies in UAE <span className="text-primary transition-transform group-hover:translate-x-1" aria-hidden>&rarr;</span></Link>
            <Link to="/pharmaceutical-companies-egypt" className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-card p-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary">Pharmaceutical companies in Egypt <span className="text-primary transition-transform group-hover:translate-x-1" aria-hidden>&rarr;</span></Link>
            <Link to="/pharmaceutical-companies-kuwait" className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-card p-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary">Pharmaceutical companies in Kuwait <span className="text-primary transition-transform group-hover:translate-x-1" aria-hidden>&rarr;</span></Link>
            <Link to="/pharmaceutical-companies-qatar" className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-card p-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary">Pharmaceutical companies in Qatar <span className="text-primary transition-transform group-hover:translate-x-1" aria-hidden>&rarr;</span></Link>
            <Link to="/pharmaceutical-companies-oman" className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-card p-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary">Pharmaceutical companies in Oman <span className="text-primary transition-transform group-hover:translate-x-1" aria-hidden>&rarr;</span></Link>
            <Link to="/pharmaceutical-companies-bahrain" className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-card p-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary">Pharmaceutical companies in Bahrain <span className="text-primary transition-transform group-hover:translate-x-1" aria-hidden>&rarr;</span></Link>
          </div>
        </div></section>

        <section className="section-padding py-10" id="country-directories"><div className="container-wide w-full">
          <CountryDirectoryLinks country="saudi-arabia" excludePath="/pharmaceutical-companies-saudi-arabia" compact />
        </div></section>

        <PharmaCompaniesFaqSection items={faqItems} />

        <PharmaCompaniesGccHubLinks country="saudi-arabia" />
        <section className="section-padding py-12" id="methodology"><div className="container-wide max-w-5xl mx-auto"><div className="bg-card border border-border rounded-xl p-8"><h2 className="text-xl font-display font-semibold text-foreground mb-4 flex items-center gap-2"><BookOpen className="w-5 h-5 text-primary" />Data Sources &amp; Methodology</h2><p className="text-sm text-muted-foreground leading-relaxed mb-4">This guide aggregates publicly available information from:</p><ul className="text-sm text-muted-foreground space-y-2 mb-6"><li>BioNixus Middle East &amp; Africa Pharmaceutical Market Report, Q3 2024</li><li>Al Jazira Capital — KSA Pharma Sector Report 2025</li><li>SFDA — Licensed Drug Companies Database</li><li>SPIMACO Annual Report 2024, Jamjoom Pharma Annual Report 2024</li><li>BioNixus proprietary research from physician surveys across KSA (2024–2025)</li></ul><p className="text-sm text-muted-foreground leading-relaxed">For tailored Saudi programmes — including biosimilar registration, tender economics, and adoption research — start with the BioNixus{' '}<Link to="/market-reports/saudi-arabia-biosimilars-market-report" className="text-primary hover:underline">Saudi Arabia biosimilar market</Link>{' '}report, then the{' '}<Link to="/biosimilar-market-entry-saudi-arabia" className="text-primary hover:underline">biosimilar market entry in Saudi Arabia guide</Link>. For customised intelligence on Saudi Arabia,{' '}<Link to="/contact" className="text-primary hover:underline">contact our team</Link>.</p></div></div></section>
        </ReportContentWithAside>

        <ReportConsultationBand config={PHARMA_CONVERSION} />
      </main>
      <Footer />
      {past70Percent ? (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border shadow-lg p-4">
          <div className="container-wide max-w-3xl mx-auto">
            <ConversionCTA
              variant="gated-asset"
              reportName="GCC Pharma & MedTech Market Databook 2026"
              pdfPath="/downloads/gcc-pharma-medtech-databook-2026-sample.pdf"
              ctaId="pharma_companies_saudi-arabia_scroll70"
              ctaLocation="scroll_70_percent"
              className="border-0 p-0 text-left md:flex md:items-center md:justify-between md:gap-4"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default SaudiPharmaCompanies;
