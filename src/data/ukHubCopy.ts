/**
 * Recovery copy for /healthcare-market-research/uk (7 Dec 2026 pack).
 *
 * TODO(merge-date): set UK_HUB_DATE_MODIFIED to the ISO merge date (YYYY-MM-DD)
 * and set data/seo/title-freeze.json frozenAt for this path to that same date.
 * Do not guess. #383 shipped the Germany hub without a date; #384 filled
 * 2026-11-30 only after that recovery merged. While the date is null, WebPage
 * JSON-LD omits dateModified and the page does not show a "Last reviewed" line.
 */

/** ISO merge date, or null until this draft is merged. WebPage JSON-LD only. */
export const UK_HUB_DATE_MODIFIED: string | null = null;

/** title-freeze.json frozenAt until the merge date is known. */
export const UK_HUB_FREEZE_AT_TODO = 'TODO-SET-ON-MERGE-DATE';

export const UK_HUB_PATH = '/healthcare-market-research/uk';
export const UK_HUB_URL = 'https://www.bionixus.com/healthcare-market-research/uk';

export const UK_HUB_TITLE = 'Healthcare & Pharma Market Research in the UK | BioNixus';

export const UK_HUB_DESCRIPTION =
  'Healthcare market research in the UK: NHS clinician, payer and KOL research for NICE and launch decisions. 127 studies in 2026. Proposal in 48 hours.';

export const UK_HUB_H1 = 'Healthcare & Pharmaceutical Market Research in the UK';

export const UK_HUB_OG_DESCRIPTION =
  'BioNixus runs UK healthcare and pharmaceutical market research from its Europe office in London, with MHRA and NICE context for NHS, payer and hospital studies. The Americas office and global HQ is in the USA.';

export const UK_HUB_PROOF_STRIP =
  'Founded 2012 · 118 clients in 48 countries · 127 studies in 2026';

const REVIEW_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

/** "Last reviewed 7 Dec 2026" from an ISO date. Call only after the merge date is set. */
export function ukHubReviewedLabel(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map((part) => Number(part));
  const monthLabel = REVIEW_MONTHS[(month ?? 0) - 1] ?? isoDate;
  return `Last reviewed ${day} ${monthLabel} ${year}`;
}

export const UK_HUB_FAQS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: 'Does BioNixus run healthcare market research in the UK?',
    answer:
      'Yes. BioNixus runs custom physician, payer, KOL and hospital research in the UK for pharma, biotech and medtech teams, focused on NICE, NHS access and launch decisions.',
  },
  {
    question: 'Who manages UK projects?',
    answer:
      'UK studies are run from the BioNixus Europe office in London. The Americas office and global HQ is in the USA; the AMEA office is in Cairo.',
  },
  {
    question: 'Can you research NICE and NHS access decisions?',
    answer:
      'Yes. We interview payers, formulary and HTA advisers and treating specialists to test value stories and uptake expectations before and after NICE appraisal.',
  },
  {
    question: 'How much does custom healthcare market research in the UK cost?',
    answer:
      'BioNixus custom projects typically cost $10,000–$60,000, depending on audience, sample, method and number of countries. You get a scoped proposal after a short call.',
  },
  {
    question: 'Do you sell UK market size reports?',
    answer:
      'For market data, see the UK healthcare market report and the UK medical devices market report. For custom questions those reports can\'t answer, brief a primary study.',
  },
  {
    question: 'Can UK results be compared with other countries?',
    answer:
      'Yes. BioNixus covers 48 countries and can field the same questionnaire in the UK and other markets, so results line up country by country.',
  },
];

/** Visible FAQ 5 links. JSON-LD keeps the plain answer above. */
export const UK_MARKET_REPORT_FAQ_LINKS = [
  { phrase: 'UK healthcare market report', to: '/uk-healthcare-market-report' },
  { phrase: 'UK medical devices market report', to: '/uk-medical-devices-market-report' },
] as const;
