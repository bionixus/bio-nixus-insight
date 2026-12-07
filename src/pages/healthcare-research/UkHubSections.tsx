import { Link } from 'react-router-dom';
import { UK_HUB_DATE_MODIFIED, ukHubReviewedLabel } from '@/data/ukHubCopy';

const linkClass = 'font-medium underline';

/** Answer-first opener. The hub link sits in the first sentence. */
export function UkHubOpener() {
  return (
    <>
      {UK_HUB_DATE_MODIFIED ? (
        <p className="text-sm text-white/80 mb-3">{ukHubReviewedLabel(UK_HUB_DATE_MODIFIED)}</p>
      ) : null}
      <p className="mb-4">
        <strong>
          BioNixus runs custom{' '}
          <Link to="/healthcare-market-research" className={linkClass}>
            healthcare and pharmaceutical market research
          </Link>{' '}
          in the UK:
        </strong>{' '}
        NHS consultant and GP surveys, KOL interviews, payer and NICE-focused market access research, and hospital
        trust stakeholder studies for launch, access and lifecycle decisions. UK projects are run from our Europe office
        in London.
      </p>
      <p className="mb-4">
        BioNixus was founded in 2012 and has worked with 118 clients in 48 countries: 127 studies in 2026 so far and
        120 in 2025. Custom projects typically cost $10,000–$60,000, depending on audience, sample and method.
      </p>
      <p>
        Looking for UK market size data instead? See the{' '}
        <Link to="/uk-healthcare-market-report" className={linkClass}>
          UK healthcare market report
        </Link>{' '}
        and the{' '}
        <Link to="/uk-medical-devices-market-report" className={linkClass}>
          UK medical devices market report
        </Link>
        .
      </p>
    </>
  );
}

/** Replaces the GCC sample-PDF block on this page only. Links only; no new download. */
export function UkHubReportLinks() {
  return (
    <div className="text-left">
      <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground mb-3">UK market reports</h2>
      <p className="text-sm text-muted-foreground mb-4">
        Looking for UK market size data? See the existing UK reports.
      </p>
      <ul className="space-y-2 text-sm">
        <li>
          <Link to="/uk-healthcare-market-report" className="text-primary font-medium hover:underline">
            UK healthcare market report
          </Link>
        </li>
        <li>
          <Link to="/uk-medical-devices-market-report" className="text-primary font-medium hover:underline">
            UK medical devices market report
          </Link>
        </li>
      </ul>
    </div>
  );
}

export function UkHubServices() {
  return (
    <section id="what-bionixus-runs-in-the-uk" className="mb-10">
      <h2 className="text-3xl font-display font-semibold text-foreground mb-5">What BioNixus runs in the UK</h2>
      <div className="space-y-5 text-muted-foreground leading-relaxed">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Physician and HCP surveys</h3>
          <p>
            NHS consultants, GPs, nurses and hospital pharmacists; quantitative tracking and qualitative depth
            interviews.{' '}
            <Link to="/services/quantitative-research" className="text-primary font-medium hover:underline">
              Quantitative research
            </Link>
            ,{' '}
            <Link to="/services/qualitative-research" className="text-primary font-medium hover:underline">
              Qualitative research
            </Link>
            ,{' '}
            <Link to="/methodology" className="text-primary font-medium hover:underline">
              Methodology
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">NICE and NHS market access research</h3>
          <p>
            Payer, ICB/formulary and HTA-adviser interviews to test value stories before and after NICE appraisal.{' '}
            <Link to="/services/market-access" className="text-primary font-medium hover:underline">
              Market access
            </Link>
            ,{' '}
            <Link to="/heor-consulting" className="text-primary font-medium hover:underline">
              HEOR consulting
            </Link>
            ,{' '}
            <Link to="/blog/nice-hta-evidence-requirements-guide" className="text-primary font-medium hover:underline">
              NICE HTA evidence guide
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">KOL mapping</h3>
          <p>
            Influence across NHS trusts, specialty societies and academic centres by therapy area.{' '}
            <Link
              to="/healthcare-market-research/services/kol-mapping"
              className="text-primary font-medium hover:underline"
            >
              KOL mapping
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Pharma insights and real-world evidence</h3>
          <p>
            <Link to="/pharma-insights-uk" className="text-primary font-medium hover:underline">
              Pharma insights UK
            </Link>
            ,{' '}
            <Link to="/real-world-evidence-uk" className="text-primary font-medium hover:underline">
              Real-world evidence UK
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">MedTech and devices</h3>
          <p>
            <Link to="/uk-medtech-market-research" className="text-primary font-medium hover:underline">
              MedTech market research in the UK
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Multi-country benchmarking</h3>
          <p>
            The same instrument in the UK,{' '}
            <Link to="/healthcare-market-research/germany" className="text-primary font-medium hover:underline">
              Germany
            </Link>
            ,{' '}
            <Link to="/healthcare-market-research/france" className="text-primary font-medium hover:underline">
              France
            </Link>{' '}
            and other markets.{' '}
            <Link to="/healthcare-market-research/europe" className="text-primary font-medium hover:underline">
              Europe hub
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Choosing a partner?</h3>
          <p>
            Compare options in{' '}
            <Link
              to="/insights/top-healthcare-market-research-companies-uk-2026"
              className="text-primary font-medium hover:underline"
            >
              Healthcare market research companies in the UK
            </Link>
            ,{' '}
            <Link
              to="/insights/top-pharmaceutical-market-research-companies-uk-2026"
              className="text-primary font-medium hover:underline"
            >
              Pharmaceutical market research companies in the UK
            </Link>{' '}
            and{' '}
            <Link
              to="/insights/top-market-research-companies-uk-2026"
              className="text-primary font-medium hover:underline"
            >
              Market research companies in the UK
            </Link>
            .
          </p>
        </div>
        <p className="flex flex-wrap gap-4 pt-2">
          <Link to="/contact" className="text-primary font-semibold hover:underline">
            Request a UK proposal
          </Link>
          <Link to="/pricing" className="text-primary font-semibold hover:underline">
            How we price
          </Link>
        </p>
      </div>
    </section>
  );
}
