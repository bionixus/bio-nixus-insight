/**
 * FAQs carried over from country company pages that were 301'd into their
 * /healthcare-market-research/{slug} hub on 2026-12-08:
 *   /uae-pharmaceutical-market-research  -> /healthcare-market-research/uae
 *   /healthcare-market-research-usa       -> /healthcare-market-research/united-states
 *   /egypt-healthcare-market-research     -> /healthcare-market-research/egypt
 *
 * Each pair of URLs competed for the same "healthcare market research company in X"
 * query and both were self-canonical. The hub keeps the answer-first questions that
 * buyers and AI answer engines ask, so nothing indexed on the old page is lost.
 * Ranking words ("best", "leading", "#1") are left out on purpose.
 */
export type ConsolidatedFaq = { question: string; answer: string };

export const CONSOLIDATED_HUB_FAQS: Readonly<Record<string, readonly ConsolidatedFaq[]>> = {
  uae: [
    {
      question: 'What is a healthcare market research company in the UAE?',
      answer:
        'It is a primary-research firm that fields studies with physicians, KOLs, payers, pharmacists and patients under UAE regulator context (DHA, DOH, MOHAP), usually for launch, market access or brand decisions that need emirate-level evidence. BioNixus is one such firm, operating from its Dubai field office for UAE; keep syndicated audits for national sizing and brief BioNixus when you need the account-level cut.',
    },
    {
      question: 'Which healthcare market research company in Dubai works with pharma teams?',
      answer:
        'BioNixus runs healthcare market research for pharma, biotech and medtech teams from its field office for UAE in Dubai (Thuraya Tower 1, Al Sufouh 2). Studies cover physicians, KOLs, payers, pharmacists and patients across all seven emirates, aligned to DHA, DOH and MOHAP. Founded in 2012, BioNixus has served 118 clients in 48 countries and completed 127 studies year-to-date in 2026.',
    },
    {
      question: "How large is BioNixus's physician network for UAE studies?",
      answer:
        'BioNixus recruits from 82,000+ physicians globally and about 3,200 physicians in the Middle East, with role verification before interview. Respondents include specialists, GPs, pharmacists, P&T committee members, hospital procurement leads, insurers and KOLs across Dubai, Abu Dhabi and the Northern Emirates.',
    },
    {
      question: 'How does BioNixus run market access research for DHA, DOH, MOHAP and EDE?',
      answer:
        'Each layer gets its own module. EDE covers federal pricing and registration (transferred from MOHAP, effective December 2025). DHA covers Dubai formularies. DOH covers Abu Dhabi reimbursement, including UPP. MOHAP covers Northern Emirates facilities. Outputs are payer maps, formulary-criteria readouts and pricing research.',
    },
    {
      question: 'Should I keep IQVIA if I hire BioNixus?',
      answer:
        "Usually yes. IQVIA's syndicated audits size the category. BioNixus adds what the audit cannot: named-hospital and SKU-level brand vs competitor data, emirate cuts and the reasons behind prescribing.",
    },
    {
      question: 'How quickly can BioNixus start a UAE healthcare study?',
      answer:
        'We send a scoped, project-priced proposal within 48 hours of a brief. Priority modules typically move to field-ready instruments in 2–4 weeks.',
    },
  ],
  'united-states': [
    {
      question: 'Which healthcare market research company works with US launch teams?',
      answer:
        'BioNixus runs IRB-compliant HCP surveys, KOL mapping and payer landscape research for US pharmaceutical, biotech and medical device launch teams, aligned with FDA, CMS and PBM requirements. Custom projects typically run from $10,000 to $60,000, and a written proposal follows within 48 hours of a brief.',
    },
    {
      question: 'What does a healthcare market research company in the USA typically do?',
      answer:
        'It designs and runs studies on physician prescribing behaviour, payer and formulary access, patient journeys, KOL influence and the competitive landscape for pharmaceutical, biotech and medical device companies launching or growing in the US market.',
    },
    {
      question: 'How is US healthcare market research different from other markets?',
      answer:
        'The US is decentralised: FDA approval does not guarantee market access. Commercial outcomes depend on PBM formulary placement (Optum Rx, CVS Caremark, Express Scripts), Medicare Part B and D coverage decisions by CMS, and hospital GPO and P&T committee listings, each with its own evidence requirements. IRA Medicare price negotiation adds further complexity for products with significant Medicare exposure.',
    },
    {
      question: 'What is the typical timeline for healthcare market research in the USA?',
      answer:
        'Focused HCP surveys complete in 3–4 weeks. Mixed-method programmes with payer depth interviews and advisory board modules typically run 6–10 weeks, depending on therapy area, IRB review and respondent scarcity.',
    },
    {
      question: 'Does BioNixus run HIPAA-compliant patient research in the USA?',
      answer:
        'Yes. US patient and caregiver research follows HIPAA/HITECH privacy standards and IRB/OHRP ethics requirements under 45 CFR Part 46, with documented informed consent, de-identified reporting and secure data handling.',
    },
    {
      question: 'Can US healthcare research connect to global benchmarking programmes?',
      answer:
        'Yes. US modules can run with comparable cells in the UK, EU5, Brazil, Saudi Arabia and the UAE, using consistent instruments so global portfolio committees can compare markets from one research partner.',
    },
  ],
  egypt: [
    {
      question: 'Which healthcare market research firm runs primary research in Egypt?',
      answer:
        'BioNixus runs HCP, KOL, patient and payer studies in Egypt aligned with Egyptian Drug Authority (EDA) requirements and the universal health insurance (UHI) rollout, with Cairo-based fieldwork and bilingual Arabic–English execution. A written proposal follows within 48 hours of a brief.',
    },
    {
      question: "How does Egypt's universal health insurance (UHI) system affect healthcare research?",
      answer:
        "Egypt's UHI rollout is expanding public coverage alongside the Ministry of Health tender system and the Hayah Karima initiative. Studies need to track how UHI shifts volume from out-of-pocket and private-insurance channels into publicly reimbursed pathways, because formulary and pricing dynamics differ between them.",
    },
    {
      question: 'Can BioNixus recruit HCPs and KOLs in Egypt?',
      answer:
        'Yes. BioNixus recruits physicians and specialists across Cairo, Alexandria and regional Egyptian markets. For scarce specialties or KOL-level access it extends to hospital networks, medical syndicate directories and academic centres, with appropriate recruitment lead time.',
    },
    {
      question: 'What is the typical timeline for healthcare market research in Egypt?',
      answer:
        'Focused HCP surveys typically complete in 3–4 weeks. Mixed-method programmes that include public tender and UHI access mapping and payer depth modules typically run 5–8 weeks, depending on therapy scarcity and ethics review.',
    },
    {
      question: 'Does healthcare market research in Egypt cover generics and local manufacturing?',
      answer:
        'Yes. Egypt has one of the largest domestic pharmaceutical manufacturing bases in the region and is a regional export hub for Africa. BioNixus research covers generic substitution attitudes, price sensitivity and brand loyalty, which are central to the Egyptian market.',
    },
  ],
};

/** Appends carried-over FAQs to a hub's FAQ list, skipping questions it already answers. */
export function withConsolidatedHubFaqs<T extends ConsolidatedFaq>(
  slug: string,
  items: readonly T[],
): Array<T | ConsolidatedFaq> {
  const extra = CONSOLIDATED_HUB_FAQS[slug];
  if (!extra?.length) return [...items];
  const seen = new Set(items.map((item) => item.question.trim().toLowerCase()));
  return [...items, ...extra.filter((item) => !seen.has(item.question.trim().toLowerCase()))];
}
