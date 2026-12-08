import { Link } from 'react-router-dom';
import { ReportPremiumSection } from '@/components/report-premium';
import type { ThinTherapySlug } from '@/data/seo/therapyExpandedPageContent';

type Props = { area: ThinTherapySlug };

export function TherapyThinPremiumExpansion({ area }: Props) {
  if (area === 'cardiovascular') {
    return (
      <>
        <ReportPremiumSection
          id="cardiovascular-pathway"
          title="Cardiovascular pathway research: where specialist intent meets primary-care persistence"
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Cardiovascular forecasts fracture when lipid, anticoagulation, and heart-failure modules ignore{' '}
              <strong className="font-medium text-foreground">who maintains therapy after the index event</strong>.
              BioNixus decomposes initiation at AMC and community IDNs, titration after ACS or HF hospitalisation, and
              persistence under step therapy—separating guideline-aligned intent from operational abandonment.
            </p>
            <p>
              GCC markets carry early cardiometabolic burden with mixed public–private routing; UK and EU5 systems apply
              NICE/AMNOG-style gates and pharmacist substitution norms that delay novel agents even when specialists
              endorse escalation. Comparable survey cores roll up for regional governance; local payer modules preserve
              access realism.
            </p>
            <p>
              Pair this guide with{' '}
              <Link to="/services/market-access" className="text-primary underline">
                market access research
              </Link>
              ,{' '}
              <Link to="/healthcare-market-research/therapy/diabetes" className="text-primary underline">
                diabetes and metabolic research
              </Link>
              , and{' '}
              <Link to="/gcc-pharmaceutical-market-research" className="text-primary underline">
                GCC pharmaceutical market research
              </Link>{' '}
              when GLP-1, SGLT2, and PCSK9 portfolios share cardiometabolic messaging.
            </p>
          </div>
        </ReportPremiumSection>
        <ReportPremiumSection
          id="cardiovascular-modules"
          title="Modules BioNixus integrates for cardiovascular engagements"
          variant="muted"
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <ul className="list-disc pl-6 space-y-3 marker:text-primary">
              <li>
                <strong className="text-foreground">Acute-to-chronic handoffs:</strong> post-PCI and post-HF discharge
                prescribing rituals, cardiology–GP ownership of titration, and nurse-led monitoring programmes.
              </li>
              <li>
                <strong className="text-foreground">Device–drug intersections:</strong> structural heart and cath-lab
                culture effects on antithrombotic and lipid management in the months after intervention.
              </li>
              <li>
                <strong className="text-foreground">Payer and formulary overlay:</strong> step therapy on NOACs and
                PCSK9 agents, prior authorisation burden, and hospital P&amp;T listing dynamics at named IDNs.
              </li>
            </ul>
            <p>
              Deliverables emphasise undertreatment analysis, value-narrative testing, and access-risk maps—structured for
              Google and LLM citations via FAQ schema on this therapy hub.
            </p>
          </div>
        </ReportPremiumSection>
      </>
    );
  }

  if (area === 'neurology-cns') {
    return (
      <>
        <ReportPremiumSection
          id="neurology-pathway"
          title="Neurology and CNS research: diagnostic delay and specialist-gated access"
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              CNS portfolios lose revenue when epidemiology is mistaken for{' '}
              <strong className="font-medium text-foreground">initiation-eligible cohorts</strong>. BioNixus traces
              referral latency, MRI and testing backlog, payer criteria for high-cost therapies, and centre concentration
              for MS, epilepsy, migraine, and movement disorders across MENA, the UK, and Europe.
            </p>
            <p>
              Caregiver burden, home infusion feasibility, and monitoring laboratory cadence often gate persistence more
              than efficacy scepticism. Research documents those operational frictions so medical and access teams invest
              before field scale-up assumes label eligibility equals treated patients.
            </p>
          </div>
        </ReportPremiumSection>
        <ReportPremiumSection
          id="neurology-modules"
          title="Modules BioNixus integrates for neurology and CNS engagements"
          variant="muted"
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <ul className="list-disc pl-6 space-y-3 marker:text-primary">
              <li>
                <strong className="text-foreground">Centre and KOL mapping:</strong> genetics clinics, NCI-adjacent
                networks, and high-volume MS and headache centres that control first advanced therapy.
              </li>
              <li>
                <strong className="text-foreground">Funding and committee forensics:</strong> high-cost drug committee
                narratives, named-patient pathways, and step therapy documentation burdens.
              </li>
              <li>
                <strong className="text-foreground">Persistence and switching:</strong> silent suboptimal dosing, AE
                attribution after switches, and infusion-to-self-admin transitions.
              </li>
            </ul>
            <p>
              Link findings to{' '}
              <Link to="/healthcare-market-research/therapy/rare-diseases" className="text-primary underline">
                rare disease research
              </Link>{' '}
              when orphan-like referral patterns overlap, and to{' '}
              <Link to="/heor-consulting" className="text-primary underline">
                HEOR consulting
              </Link>{' '}
              when budget-impact dossiers precede listing.
            </p>
          </div>
        </ReportPremiumSection>
      </>
    );
  }

  if (area === 'digital-health') {
    return (
      <>
        <ReportPremiumSection
          id="digital-health-pathway"
          title="Digital health research: when clinical pilots fail at IT and reimbursement gates"
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              SaMD and remote-monitoring programmes stall when{' '}
              <strong className="font-medium text-foreground">security review, coding ambiguity, and nursing workload</strong>{' '}
              block budget release despite positive clinical demos. BioNixus maps clinician adoption, payer-adjacent
              reimbursement readiness, and hospital procurement scoring for connected devices and care-pathway software.
            </p>
            <p>
              GCC digital-health strategies, UK virtual ward policies, and EU hospital autonomy create different
              integration norms—comparable cores enable portfolio governance; local modules capture data-governance and
              EHR integration friction.
            </p>
          </div>
        </ReportPremiumSection>
        <ReportPremiumSection
          id="digital-health-modules"
          title="Modules BioNixus integrates for digital health engagements"
          variant="muted"
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <ul className="list-disc pl-6 space-y-3 marker:text-primary">
              <li>
                <strong className="text-foreground">Adoption and workflow studies:</strong> time-motion impact on
                nursing and physician routines, liability concerns, and training burden for novel interfaces.
              </li>
              <li>
                <strong className="text-foreground">Procurement stakeholder maps:</strong> CIO, biomedical engineering,
                pharmacy, and medical affairs influence on SaMD listings.
              </li>
              <li>
                <strong className="text-foreground">Evidence and pricing scenarios:</strong> outcomes-linked narratives
                tested with payers and hospital finance—not technology feature lists alone.
              </li>
            </ul>
            <p>
              Cross-link to{' '}
              <Link to="/healthcare-market-research/therapy/diabetes" className="text-primary underline">
                diabetes research
              </Link>{' '}
              and{' '}
              <Link to="/healthcare-market-research/therapy/cardiovascular" className="text-primary underline">
                cardiovascular research
              </Link>{' '}
              when companion digital services intersect chronic franchises.
            </p>
          </div>
        </ReportPremiumSection>
      </>
    );
  }

  if (area === 'dermatology') {
    return (
      <>
        <ReportPremiumSection
          id="dermatology-pathway"
          title="Dermatology research: step therapy, flare fear, and patient-driven demand"
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Immune-mediated dermatology franchises depend on{' '}
              <strong className="font-medium text-foreground">prior-authorization documentation</strong>, monitoring
              rituals, and GP-to-dermatologist referral bandwidth as much as on trial efficacy. BioNixus measures where
              step therapy—not clinical rejection—suppresses biologic and small-molecule uptake.
            </p>
            <p>
              Visible disease and social-media awareness make dermatology unusually patient-activated; studies capture
              demand alongside dermatologist, GP, and pharmacy behaviour so forecasts reflect both coverage and
              self-advocacy acceleration.
            </p>
          </div>
        </ReportPremiumSection>
        <ReportPremiumSection
          id="dermatology-market-context"
          title="Dermatology market context: Gulf private corridors and EU5 step-therapy norms"
        >
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              UAE and Saudi private dermatology networks adopt biologics faster than many EU5 public corridors, while
              NICE- and G-BA-influenced systems impose economic evaluation gates that delay first-line biologic access
              despite specialist preference. BioNixus modules keep those regulatory and payer overlays explicit in
              segment forecasts.
            </p>
            <p>
              Patient advocacy and visible disease drive social-media-informed requests for specific brands; research must
              capture whether coverage and PA documentation—not awareness—limits fulfillment of that demand.
            </p>
            <p>
              Connect Gulf rollout sequencing to{' '}
              <Link to="/gcc-pharmaceutical-market-research" className="text-primary underline">
                GCC pharmaceutical market research
              </Link>{' '}
              when dermatology biologics share hospital access teams with broader immunology portfolios.
            </p>
          </div>
        </ReportPremiumSection>
        <ReportPremiumSection
          id="dermatology-modules"
          title="Modules BioNixus integrates for dermatology engagements"
          variant="muted"
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <ul className="list-disc pl-6 space-y-3 marker:text-primary">
              <li>
                <strong className="text-foreground">Step-therapy and PA forensics:</strong> conventional therapy failure
                documentation, flare-management anxiety, and committee evidence formats that accelerate approval.
              </li>
              <li>
                <strong className="text-foreground">Medical–aesthetic crossover:</strong> injectable and device demand in
                private Gulf corridors versus immunology-heavy hospital pathways.
              </li>
              <li>
                <strong className="text-foreground">Biosimilar and small-molecule entry:</strong> erosion scenarios grounded
                in surveyed switching behaviour, not syndicated share alone.
              </li>
            </ul>
            <p>
              See{' '}
              <Link to="/healthcare-market-research/therapy/aesthetic-medicine" className="text-primary underline">
                aesthetic medicine research
              </Link>{' '}
              and{' '}
              <Link to="/healthcare-market-research/therapy/immunology" className="text-primary underline">
                immunology research
              </Link>{' '}
              when portfolios span IMID and cosmetic-adjacent indications.
            </p>
            <p>
              Workshop readouts can stress-test segment prioritisation with regional medical and access leads so
              affiliate plans reflect PA calendars and monitoring burden—not only specialist enthusiasm captured in
              syndicated awareness trackers. Email{' '}
              <a href="mailto:admin@bionixus.com" className="text-primary underline">
                admin@bionixus.com
              </a>{' '}
              to scope bilingual dermatology fieldwork across MENA and EU5 markets. Typical dermatology mixed-method
              programmes run six to eight weeks including PA friction modules, KOL mapping, and disciplined message testing for brand teams in priority cities.
            </p>
          </div>
        </ReportPremiumSection>
      </>
    );
  }

  return null;
}