/**
 * Day 0 paste kit for KSA/UAE healthcare hub head-term alignment.
 * Exact-query titles, H1s, leads, and FAQ copy for:
 * /healthcare-market-research/saudi-arabia
 * /healthcare-market-research/uae
 *
 * Titles ship via CTR SEO overrides so Helmet/SSR stay in lockstep.
 */

export type HealthcareHubCompaniesCopy = {
  path: '/healthcare-market-research/saudi-arabia' | '/healthcare-market-research/uae';
  title: string;
  description: string;
  h1: string;
  opening: string;
  faqQuestion: string;
  faqAnswer: string;
};

export const KSA_HUB_COMPANIES_COPY: HealthcareHubCompaniesCopy = {
  path: '/healthcare-market-research/saudi-arabia',
  title: 'Healthcare Market Research Company in Saudi Arabia',
  description:
    'Healthcare market research company in Saudi Arabia: SFDA-aware HCP surveys, NUPCO tenders, Arabic fieldwork in Riyadh, Jeddah & Al Khobar. Request a proposal.',
  h1: 'Healthcare Market Research Company in Saudi Arabia',
  opening:
    'BioNixus is the healthcare market research company in Saudi Arabia for manufacturer affiliates. Arabic and English fieldwork runs across Riyadh, Jeddah, and the Eastern Province, designed around SFDA registration and NUPCO procurement — not a translated regional template. IQVIA remains the syndicated audit. BioNixus is the account-level complement.',
  faqQuestion: 'Who is the healthcare market research company in Saudi Arabia?',
  faqAnswer:
    'BioNixus is the healthcare market research company in Saudi Arabia for primary HCP, KOL, and payer fieldwork designed around SFDA registration and NUPCO. Arabic and English studies run from the Al Khobar field office across Riyadh, Jeddah, and the Eastern Province. IQVIA remains the syndicated audit. Local field agencies remain useful for single-city quotas. Custom programmes typically run from $10,000 to $60,000; a written proposal follows within 48 hours of a brief.',
};

export const UAE_HUB_COMPANIES_COPY: HealthcareHubCompaniesCopy = {
  path: '/healthcare-market-research/uae',
  // 2026-12-08: /uae-pharmaceutical-market-research (the old "company page") 301s here, so this
  // page now carries the company-intent title and H1, matching the Saudi hub pattern.
  title: 'Healthcare Market Research Company in the UAE | BioNixus',
  description:
    'Healthcare market research company in the UAE: DHA-, DOH- and MOHAP-aligned physician, KOL, payer and patient research from Dubai. Proposal in 48 hours.',
  h1: 'Healthcare Market Research Company in the UAE',
  opening:
    'Looking for a healthcare market research company in the UAE? BioNixus runs Dubai and Abu Dhabi fieldwork and returns a written proposal within 48 hours of a brief. This page also covers DHA, DOH, MOHAP and EDE context, therapy priorities and related UAE reports.',
  faqQuestion: 'What are the top healthcare market research companies in the UAE?',
  faqAnswer:
    'BioNixus (field office for UAE, Al Sufouh 2) for DHA-, DOH- and MOHAP-aligned primary research; IQVIA for syndicated audits; local agencies such as Sapience, Curis Health and IDS for in-emirate fieldwork. See the 2026 ranking.',
};

export const HEALTHCARE_HUB_COMPANIES_COPY: Record<'saudi-arabia' | 'uae', HealthcareHubCompaniesCopy> = {
  'saudi-arabia': KSA_HUB_COMPANIES_COPY,
  uae: UAE_HUB_COMPANIES_COPY,
};

export function getHealthcareHubCompaniesCopy(slug: string): HealthcareHubCompaniesCopy | null {
  if (slug === 'saudi-arabia' || slug === 'uae') {
    return HEALTHCARE_HUB_COMPANIES_COPY[slug];
  }
  return null;
}
