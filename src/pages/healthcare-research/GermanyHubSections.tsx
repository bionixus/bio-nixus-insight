import { Link } from 'react-router-dom';
import { GERMANY_HUB_REVIEWED } from '@/data/germanyHubCopy';

const linkClass = 'font-medium underline';

/** Answer-first opener. The pack's em dash after "Germany" is a colon. */
export function GermanyHubOpener() {
  return (
    <>
      <p className="text-sm text-white/80 mb-3">{GERMANY_HUB_REVIEWED}</p>
      <p className="mb-4">
        <strong>
          BioNixus runs custom{' '}
          <Link to="/healthcare-market-research" className={linkClass}>
            healthcare and pharmaceutical market research
          </Link>{' '}
          in Germany:
        </strong>{' '}
        physician and pharmacist surveys, KOL interviews, payer and sickness-fund (GKV) research, and hospital
        stakeholder studies for AMNOG, G-BA and launch decisions. Germany projects are managed from our Europe office
        in London, with German–English fieldwork.
      </p>
      <p className="mb-4">
        BioNixus was founded in 2012 and has worked with 118 clients in 48 countries: 127 studies in 2026 so far and
        120 in 2025. Custom projects typically cost $10,000–$60,000, depending on audience, sample and method.
      </p>
      <p>
        Looking for Germany market size data instead? See the{' '}
        <Link to="/germany-healthcare-market-report" className={linkClass}>
          Germany healthcare market report
        </Link>
        , the{' '}
        <Link to="/germany-medical-devices-market-report" className={linkClass}>
          Germany medical devices market report
        </Link>{' '}
        and the{' '}
        <Link to="/market-reports/germany-diabetes-market-report" className={linkClass}>
          Germany diabetes market report
        </Link>
        .
      </p>
    </>
  );
}

/** Replaces the GCC sample-PDF heading. Links only; no new download. */
export function GermanyHubReportLinks() {
  return (
    <div className="text-left">
      <h2 className="text-xl md:text-2xl font-display font-semibold text-foreground mb-3">
        Germany market reports
      </h2>
      <p className="text-sm text-muted-foreground mb-4">
        Looking for Germany market size data? See the existing Germany reports.
      </p>
      <ul className="space-y-2 text-sm">
        <li>
          <Link to="/germany-healthcare-market-report" className="text-primary font-medium hover:underline">
            Germany healthcare market report
          </Link>
        </li>
        <li>
          <Link to="/germany-medical-devices-market-report" className="text-primary font-medium hover:underline">
            Germany medical devices market report
          </Link>
        </li>
        <li>
          <Link to="/market-reports/germany-diabetes-market-report" className="text-primary font-medium hover:underline">
            Germany diabetes market report
          </Link>
        </li>
      </ul>
    </div>
  );
}

export function GermanyHubServices() {
  return (
    <section id="what-bionixus-runs-in-germany" className="mb-10">
      <h2 className="text-3xl font-display font-semibold text-foreground mb-5">What BioNixus runs in Germany</h2>
      <div className="space-y-5 text-muted-foreground leading-relaxed">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Physician and HCP surveys</h3>
          <p>
            Specialists, GPs and hospital pharmacists; quantitative tracking and qualitative depth interviews.{' '}
            <Link to="/methodology" className="text-primary font-medium hover:underline">
              Methodology
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">AMNOG and G-BA access research</h3>
          <p>
            Payer, GKV and HTA-adviser interviews to test value stories before and after benefit assessment.{' '}
            <Link to="/services/market-access" className="text-primary font-medium hover:underline">
              Market access
            </Link>
            ,{' '}
            <Link to="/heor-consulting" className="text-primary font-medium hover:underline">
              HEOR consulting
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">KOL mapping</h3>
          <p>
            Influence at university hospitals and specialty societies by therapy area.{' '}
            <Link to="/healthcare-market-research/services/kol-mapping" className="text-primary font-medium hover:underline">
              KOL mapping
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Pharma insights and real-world evidence</h3>
          <p>
            <Link to="/pharma-insights-germany" className="text-primary font-medium hover:underline">
              Pharma insights Germany
            </Link>
            ,{' '}
            <Link to="/real-world-evidence-germany" className="text-primary font-medium hover:underline">
              Real-world evidence Germany
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Multi-country benchmarking</h3>
          <p>
            The same instrument in Germany, the{' '}
            <Link to="/healthcare-market-research/uk" className="text-primary font-medium hover:underline">
              UK
            </Link>
            ,{' '}
            <Link to="/healthcare-market-research/france" className="text-primary font-medium hover:underline">
              France
            </Link>{' '}
            and other markets, so results line up.{' '}
            <Link to="/healthcare-market-research/europe" className="text-primary font-medium hover:underline">
              Europe hub
            </Link>
            . Compare{' '}
            <Link
              to="/insights/top-healthcare-market-research-companies-europe-2026"
              className="text-primary font-medium hover:underline"
            >
              healthcare market research companies in Europe
            </Link>
            .
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Choosing a partner?</h3>
          <p>
            Compare options in{' '}
            <Link
              to="/insights/top-healthcare-market-research-companies-germany-2026"
              className="text-primary font-medium hover:underline"
            >
              Healthcare market research companies in Germany
            </Link>{' '}
            and{' '}
            <Link
              to="/insights/top-market-research-companies-germany-2026"
              className="text-primary font-medium hover:underline"
            >
              Market research companies in Germany
            </Link>
            .
          </p>
        </div>
        <p className="flex flex-wrap gap-4 pt-2">
          <Link to="/contact" className="text-primary font-semibold hover:underline">
            Request a Germany proposal
          </Link>
          <Link to="/pricing" className="text-primary font-semibold hover:underline">
            How we price
          </Link>
        </p>
      </div>
    </section>
  );
}
