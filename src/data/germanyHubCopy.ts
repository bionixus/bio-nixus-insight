/**
 * Paste-ready recovery copy for /healthcare-market-research/germany (30 Nov 2026).
 * WebPage dateModified is the recovery merge date, ISO date only.
 */

/** Merge date of the Germany hub recovery (PR #383). WebPage JSON-LD only. */
export const GERMANY_HUB_DATE_MODIFIED = '2026-11-30';

export const GERMANY_HUB_PATH = '/healthcare-market-research/germany';
export const GERMANY_HUB_URL = 'https://www.bionixus.com/healthcare-market-research/germany';

export const GERMANY_HUB_TITLE = 'Market Research Germany: Pharma & Healthcare | BioNixus';

export const GERMANY_HUB_DESCRIPTION =
  'Healthcare market research in Germany: physician, payer and hospital fieldwork for AMNOG and G-BA decisions. 127 studies in 2026. Proposal in 48 hours.';

export const GERMANY_HUB_H1 = 'Healthcare Market Research in Germany';

export const GERMANY_HUB_REVIEWED = 'Last reviewed 30 Nov 2026';

export const GERMANY_HUB_PROOF_STRIP =
  'Founded 2012 · 118 clients in 48 countries · 127 studies in 2026';

export const GERMANY_HUB_FAQS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: 'Does BioNixus run healthcare market research in Germany?',
    answer:
      'Yes. BioNixus runs custom physician, payer, KOL and hospital research in Germany for pharma, biotech and medtech teams, focused on AMNOG, G-BA and launch decisions.',
  },
  {
    question: 'Who manages German projects?',
    answer:
      'Germany studies are run from the BioNixus Europe office in London, with German–English fieldwork. The Americas office and global HQ is in the USA; the AMEA office is in Cairo.',
  },
  {
    question: 'Can you research AMNOG and G-BA decisions?',
    answer:
      'Yes. We interview payers, sickness-fund advisers and treating specialists to test value stories and expected benefit ratings before and after AMNOG assessment.',
  },
  {
    question: 'How much does custom market research in Germany cost?',
    answer:
      'BioNixus custom projects typically cost $10,000–$60,000, depending on audience, sample, method and number of countries. You get a scoped proposal after a short call.',
  },
  {
    question: 'Do you sell Germany market size reports?',
    answer:
      'For market data, see the Germany healthcare market report and the Germany medical devices market report. For custom questions those reports can\'t answer, brief a primary study.',
  },
  {
    question: 'Can German results be compared with other countries?',
    answer:
      'Yes. BioNixus covers 48 countries and can field the same questionnaire in Germany and other markets, so results line up country by country.',
  },
];

/** Visible FAQ 5 links. JSON-LD keeps the plain answer above. */
export const GERMANY_MARKET_REPORT_FAQ_LINKS = [
  { phrase: 'Germany healthcare market report', to: '/germany-healthcare-market-report' },
  { phrase: 'Germany medical devices market report', to: '/germany-medical-devices-market-report' },
] as const;
