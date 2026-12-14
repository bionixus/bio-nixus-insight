/** Extended FAQ sets for therapy pages below the 2,000-word SEO threshold ([BIO-451]). */

export type TherapyFaq = { question: string; answer: string };

export const THIN_THERAPY_SLUGS = [
  'oncology',
  'rare-diseases',
  'aesthetic-medicine',
  'vaccines',
  'diabetes',
  'cardiology',
  'respiratory',
  'cardiovascular',
  'neurology-cns',
  'digital-health',
  'dermatology',
  'biosimilars',
] as const;

export type ThinTherapySlug = (typeof THIN_THERAPY_SLUGS)[number];

export const THIN_THERAPY_EXPANDED_FAQS: Record<ThinTherapySlug, TherapyFaq[]> = {
  diabetes: [
    {
      question: 'What does diabetes market research cover for pharmaceutical teams?',
      answer:
        'It maps how type 2, obesity-related metabolic, and insulin-dependent pathways behave in real practice: initiation and titration habits, inertia after partial response, CGM and device adoption, compounded pharmacy substitution, and the access rules that filter eligible patients. BioNixus connects prescriber, pharmacist, and payer-adjacent behaviour to segmentation, messaging, and launch sequencing across MENA, the UK, and Europe.',
    },
    {
      question: 'Why is prescribing inertia a central diabetes research question?',
      answer:
        'Many patients remain on suboptimal regimens because of monitoring burden, cost surprises, formulary step edits, or primary-care bandwidth—not because clinicians reject newer options on clinical grounds. Research must measure where inertia sits in the pathway so medical and access teams target the right lever rather than repeating efficacy claims that do not move behaviour.',
    },
    {
      question: 'How do GLP-1 and obesity pharmacotherapy trends affect diabetes research design?',
      answer:
        'Rising obesity pharmacotherapy reshapes clinician attention, referral patterns, and payer budgets. Studies should capture cross-category competition, patient expectations shaped by consumer messaging, and institutional protocols that may accelerate or delay advanced therapy use. Ignoring this crosswind produces forecasts that treat diabetes corridors as isolated from broader metabolic prescribing.',
    },
    {
      question: 'How does diabetes research differ across GCC, UK, and European markets?',
      answer:
        'MENA carries high cardiometabolic prevalence with mixed public–private routing; the UK applies NICE-aligned cost-effectiveness gates; EU5 systems vary in regional autonomy and rebate structures. BioNixus keeps comparable core metrics for regional roll-ups while embedding local modules on access, channel mix, and prescribing culture.',
    },
    {
      question: 'Which stakeholders should diabetes studies prioritise?',
      answer:
        'Endocrinologists, primary-care gateways, diabetes nurses, pharmacists with substitution authority, and payer reviewers where step therapy applies often carry more decision weight than title alone suggests. Sampling should reflect who initiates, who maintains, and who authorises switches across the chronic pathway.',
    },
    {
      question: 'How does BioNixus support diabetes launch and lifecycle decisions?',
      answer:
        'We deliver segment dossiers, adherence and switch-intent analysis, value-narrative testing, and access-risk maps tied to observable formulary and procurement behaviour. Outputs connect to the healthcare market research hub and country reports so brand, medical, and access teams plan from one evidence base.',
    },
  ],
  respiratory: [
    {
      question: 'What does respiratory market research measure for pharma brands?',
      answer:
        'It quantifies prescribing behaviour across chronic obstructive, asthma, and related pathways: device familiarity, formulary substitution, exacerbation-driven escalation, vaccination interactions in older populations, and seasonal demand patterns that distort analogue calibration. BioNixus designs studies that separate guideline intent from operational constraints in each market.',
    },
    {
      question: 'Why do inhaler substitution and device economics matter?',
      answer:
        'Pharmacist-led substitution, tender scoring, and payer preference for specific device classes can shift share independently of clinical preference. Research must document substitution confidence, training gaps, and the economic signals that accelerate switches—especially in GCC tender-led institutions and European rebate-sensitive systems.',
    },
    {
      question: 'How should seasonal and exacerbation dynamics be handled in forecasting?',
      answer:
        'Respiratory demand spikes around viral seasons and pollution events; treating annual averages as steady-state misreads launch timing and medical education cadence. BioNixus incorporates seasonality and exacerbation triggers into adoption models and qualitative modules so forecasts reflect when clinicians actually change practice.',
    },
    {
      question: 'Who are the decisive stakeholders in respiratory studies?',
      answer:
        'Pulmonologists, primary-care prescribers, respiratory nurses, pharmacists, and—in paediatric or severe asthma—multidisciplinary teams influence initiation and persistence. Weighting by real pathway influence prevents over-investment in specialists who endorse but rarely control first access.',
    },
    {
      question: 'How does respiratory research vary across MENA, UK, and Europe?',
      answer:
        'Markets differ in specialist density, public–private mix, substitution policy, and environmental drivers of exacerbation. Comparable survey cores enable regional governance; local modules preserve decision realism so affiliates do not execute a uniform playbook that fractures in practice.',
    },
    {
      question: 'How does BioNixus support respiratory commercial and medical strategy?',
      answer:
        'We deliver stakeholder segmentation, message and objection testing, access-risk mapping, and uptake scenarios grounded in surveyed behaviour. Findings link to the healthcare market research hub and therapy-area index for coordinated rollout planning.',
    },
  ],
  vaccines: [
    {
      question: 'What does vaccines market research cover beyond stated intent surveys?',
      answer:
        'It distinguishes recommendation confidence from realised uptake by measuring logistical friction, caregiver decision dynamics, pharmacist administration scope, occupational mandates, institutional batch procurement, and communication constraints in multilingual populations. BioNixus builds behavioural models that support rollout, segmentation, and education planning—not generic awareness tracking.',
    },
    {
      question: 'Why is the intent–behaviour gap critical in immunization research?',
      answer:
        'Clinicians may support a vaccine in principle while operational barriers—stockouts, scheduling, documentation, reimbursement coding, or patient hesitancy shaped by misinformation—suppress delivery. Research must locate where the pathway breaks so public-health and commercial teams invest in fixes that change doses administered, not attitudes alone.',
    },
    {
      question: 'How do national and private channels differ in vaccine research design?',
      answer:
        'National programmes, employer mandates, private clinic channels, and pharmacy-led administration follow different decision chains and procurement calendars. GCC markets often blend public campaigns with private acceleration; European systems vary by regional autonomy. Studies mirror the channel that will carry your rollout rather than assuming a single national model.',
    },
    {
      question: 'Which stakeholders matter most in vaccine studies?',
      answer:
        'Primary-care recommenders, paediatricians, occupational health leads, pharmacists with administration authority, institutional procurement teams, and—where relevant—patient advocacy groups shape uptake. Sampling plans should reflect who actually delivers or blocks the dose in each target population.',
    },
    {
      question: 'Can vaccine research support both launch planning and lifecycle defence?',
      answer:
        'Yes. Launch work focuses on segment prioritisation, message testing, and channel readiness; lifecycle work stress-tests competitive entry, schedule changes, and erosion scenarios when new products or policies alter recommendation habits. BioNixus aligns both modes to measurable behavioural outcomes.',
    },
    {
      question: 'How does BioNixus localise vaccine research across priority markets?',
      answer:
        'We embed language-appropriate instruments, respect cultural communication sensitivities, and map local regulatory and procurement rhythms while maintaining comparable analytics for regional governance. Outputs connect to the healthcare market research hub and GCC pharmaceutical context where Gulf rollout concentrates.',
    },
  ],
  cardiology: [
    {
      question: 'What does cardiology market research focus on for pharmaceutical teams?',
      answer:
        'It examines acute, secondary-prevention, and chronic pathways—lipid management, anticoagulation, heart failure, hypertension—where guideline-aligned care breaks down in routine practice. BioNixus measures initiation, titration, persistence, and the payer or formulary realities that shape access in high-burden populations across MENA, the UK, and Europe.',
    },
    {
      question: 'Why is the cardiology–primary-care interface so important?',
      answer:
        'Many cardiovascular therapies are started by specialists but maintained in primary care for years. Persistence and titration depend on who owns the patient over time; studies that ignore this handoff misread adherence and undertreatment. BioNixus maps ownership across the pathway to find where intervention changes outcomes.',
    },
    {
      question: 'How do procedural and device intersections affect cardiology research?',
      answer:
        'Interventional culture, cath-lab throughput, and post-event prescribing rituals influence pharmaceutical uptake alongside outpatient chronic management. Research should reconcile acute and chronic corridors so forecasts do not assume instantaneous cascade after guideline publication or hospital discharge.',
    },
    {
      question: 'How does cardiology research vary across markets?',
      answer:
        'MENA carries early cardiometabolic burden with mixed public–private access; UK and European systems apply structured guideline and HTA frameworks with different rebate and substitution norms. BioNixus combines comparable cores with local access and channel modules.',
    },
    {
      question: 'How does BioNixus support cardiovascular brand and access teams?',
      answer:
        'We deliver stakeholder segmentation, value-narrative testing, undertreatment analysis, and access-risk mapping. Findings connect to country reports and the healthcare market research hub so launch, medical, and access strategies share one evidence base.',
    },
    {
      question: 'Can cardiology research integrate with diabetes or metabolic programmes?',
      answer:
        'Yes. Cardiometabolic overlap is common; combined modules reduce duplicate fieldwork and clarify where messaging, access, and medical education should coordinate across specialty boundaries rather than compete for clinician attention.',
    },
  ],
  'aesthetic-medicine': [
    {
      question: 'What does aesthetic medicine market research cover?',
      answer:
        'It spans injectables, energy-based devices, and consumer-medical skincare—measuring discretionary demand, provider channel mix, training and brand loyalty, price sensitivity, and regulatory constraints on promotion. BioNixus designs research that respects the referral-light, reputation-driven dynamics where patients choose actively rather than following specialist pathways alone.',
    },
    {
      question: 'How is aesthetic demand different from traditional pharma research?',
      answer:
        'Demand responds to discretionary spend cycles, influencer and social proof, privacy preferences, and experiential outcomes—not only clinical endpoints. Segment forecasts should stratify elective sensitivity and channel trust, particularly across Gulf private corridors versus mass-market aspirations.',
    },
    {
      question: 'Which provider channels should aesthetic studies include?',
      answer:
        'Dermatology, plastic surgery, dentistry crossover, and medi-spa channels follow different training ecosystems, bundling incentives, and patient acquisition models. Research maps where your product category actually competes rather than assuming hospital-centric specialty norms.',
    },
    {
      question: 'How do regulatory and promotional rules affect aesthetic research design?',
      answer:
        'Multilingual marketing regulations, before-and-after disclosure norms, and platform advertising restrictions shape what providers and consumers discuss openly. Instruments must elicit behaviour without contaminating results through non-compliant stimulus—BioNixus applies neutral, compliance-aware vignettes and moderation guides.',
    },
    {
      question: 'Can aesthetic research support GCC and European rollouts together?',
      answer:
        'Yes, with disciplined modular design: comparable cores for portfolio governance plus local modules on channel mix, price architecture, and cultural discretion norms. Link findings to GCC pharmaceutical market research and the healthcare market research hub for regional sequencing.',
    },
    {
      question: 'How does BioNixus translate aesthetic insight into commercial action?',
      answer:
        'Deliverables include segment and channel prioritisation, message and objection testing, competitive positioning maps, and training or loyalty hypotheses validated with providers—outputs medical affairs and commercial teams can execute without reinterpretation.',
    },
  ],
  oncology: [
    {
      question: 'How does BioNixus model oncology uptake across public and private corridors?',
      answer:
        'We separate centre types—tertiary hubs, regional hospitals, private oncology networks—and measure how testing, board review, and funding gates differ within each. Comparable metrics roll up for regional governance; local modules preserve the access realism that determines whether labelled eligibility converts to treated patients.',
    },
    {
      question: 'What role do pathologists and molecular labs play in oncology research?',
      answer:
        'Testing order, turnaround, and interpretation often sit upstream of prescriber choice. BioNixus includes lab and pathology stakeholders where biomarker-driven franchises depend on operational testing behaviour—not only oncologist stated preference.',
    },
    {
      question: 'Can oncology research support tender and procurement overlays in GCC markets?',
      answer:
        'Yes. Where institutional procurement overlays medical decision-making, we trace scoring dimensions, budget holders, and substitution rules that compress choice—even when tumour-board enthusiasm remains high. Pair with market access research service modules for integrated launch planning.',
    },
  ],
  'rare-diseases': [
    {
      question: 'How should orphan drug forecasts treat prevalence versus diagnosed cohorts?',
      answer:
        'BioNixus builds bottom-up models from diagnosed and treatment-ready populations, explicit diagnostic delays, and funding-committee decisions—not top-down prevalence alone. This prevents launch plans that assume epidemiology converts directly to revenue.',
    },
    {
      question: 'What evidence do high-cost drug committees typically require?',
      answer:
        'Budget impact, natural history, caregiver burden, and comparator acceptability weigh heavily. Research isolates the narratives and data formats each gate expects so HEOR and medical teams refine dossiers before submission rather than after rejection.',
    },
    {
      question: 'How does BioNixus map rare-disease KOL and centre networks?',
      answer:
        'We identify the small, concentrated treatment nodes—genetics clinics, specialist centres, patient organisations—that initiate and sustain therapy, then align field and medical plans to those networks instead of broad physician panels with little patient flow.',
    },
  ],
  cardiovascular: [
    {
      question: 'What does cardiovascular market research focus on for pharmaceutical teams?',
      answer:
        'It examines acute, secondary-prevention, and chronic pathways—lipid management, anticoagulation, heart failure, hypertension—where guideline-aligned care breaks down in routine practice. BioNixus measures initiation, titration, persistence, and payer or formulary realities across MENA, the UK, and Europe.',
    },
    {
      question: 'Why is the cardiology–primary-care interface so important?',
      answer:
        'Many cardiovascular therapies are started by specialists but maintained in primary care for years. Persistence and titration depend on who owns the patient over time; studies that ignore this handoff misread adherence and undertreatment. BioNixus maps ownership across the pathway to find where intervention changes outcomes.',
    },
    {
      question: 'How do procedural and device intersections affect cardiology research?',
      answer:
        'Interventional culture, cath-lab throughput, and post-event prescribing rituals influence pharmaceutical uptake alongside outpatient chronic management. Research should reconcile acute and chronic corridors so forecasts do not assume instantaneous cascade after guideline publication or hospital discharge.',
    },
    {
      question: 'How does cardiovascular research vary across markets?',
      answer:
        'MENA carries early cardiometabolic burden with mixed public–private access; UK and European systems apply structured guideline and HTA frameworks with different rebate and substitution norms. BioNixus combines comparable cores with local access and channel modules.',
    },
    {
      question: 'How does BioNixus support cardiovascular brand and access teams?',
      answer:
        'We deliver stakeholder segmentation, value-narrative testing, undertreatment analysis, and access-risk mapping. Findings connect to country reports and the healthcare market research hub so launch, medical, and access strategies share one evidence base.',
    },
    {
      question: 'Can cardiovascular research integrate with diabetes or metabolic programmes?',
      answer:
        'Yes. Cardiometabolic overlap is common; combined modules reduce duplicate fieldwork and clarify where messaging, access, and medical education should coordinate across specialty boundaries rather than compete for clinician attention.',
    },
    {
      question: 'How should cardiovascular studies handle GLP-1 and cardiorenal overlap?',
      answer:
        'GLP-1 and SGLT2 adoption reshapes referral patterns and budget allocation in cardiology and endocrinology alike. Research should capture cross-specialty ownership of initiation and maintenance, payer step edits that push patients between specialties, and where cardiologists still control lipid or anticoagulation choices after metabolic therapy starts.',
    },
    {
      question: 'What deliverables do cardiovascular brand teams request most often?',
      answer:
        'Typical outputs include pathway segmentation, undertreatment analysis by risk stratum, message and objection testing on guideline gaps, access-risk registers tied to formulary friction, and KOL maps linked to interventional versus chronic-care influence. BioNixus ties each deliverable to one launch or lifecycle decision named in the brief.',
    },
  ],
  'neurology-cns': [
    {
      question: 'What does neurology and CNS market research cover?',
      answer:
        'It maps diagnostic delay, treatment sequencing, monitoring burden, caregiver dynamics, and access realities for MS, epilepsy, movement disorders, migraine, and neurodegenerative categories across MENA, the UK, and Europe—grounded in specialist-gated pathways rather than primary-care averages.',
    },
    {
      question: 'Why is diagnostic delay a central neurology research question?',
      answer:
        'Many CNS franchises address treatable cohorts far smaller than epidemiologic prevalence because referral, testing throughput, and payer criteria shrink the addressable population. Research must quantify where patients exit the pathway before reaching initiation-eligible status.',
    },
    {
      question: 'Which stakeholders matter most in neurology studies?',
      answer:
        'Neurologists, generalists who gate referral, nurses managing infusions or home administration, pharmacists with substitution authority, and high-cost drug committees often outweigh title-based sampling. BioNixus weights stakeholders by pathway leverage for each indication.',
    },
    {
      question: 'How does BioNixus support neurology and CNS strategy?',
      answer:
        'We deliver centre concentration maps, KOL connectivity dossiers, persistence and discontinuation analysis, caregiver burden narratives, and access-risk registers tied to step therapy or funding exceptions—outputs medical, access, and brand teams can operationalise without reinterpretation.',
    },
    {
      question: 'How do infusion and home-administration models affect neurology research?',
      answer:
        'Many CNS therapies require infusion suites, home nursing, or monitoring labs that sit outside the prescribing neurologist’s control. Uptake depends on operational readiness and payer coverage for administration — research should map those bottlenecks, not only intent to prescribe.',
    },
    {
      question: 'Why include caregivers in neurology market research?',
      answer:
        'Caregiver burden, adherence support, and shared decision-making often determine persistence in progressive CNS disease. Qualitative caregiver modules explain discontinuation that physician surveys misattribute to efficacy concerns alone.',
    },
    {
      question: 'How does neurology research differ across GCC, UK, and Europe?',
      answer:
        'GCC programs must account for referral concentration in tertiary centres and mixed public–private funding; UK and EU5 systems vary in high-cost drug committee design and regional diagnostic throughput. Comparable cores with local access modules keep multi-market governance honest.',
    },
    {
      question: 'What timeline should neurology KOL programs expect?',
      answer:
        'Focused specialist surveys often complete in four to six weeks; multi-centre KOL mapping with caregiver qual and access committees typically runs eight to twelve weeks when rare-disease pools are sparse and ethics review applies.',
    },
    {
      question: 'Does BioNixus run neurology research in Arabic and other languages?',
      answer:
        'Yes. MENA neurology programs use Arabic–English instruments with clinically validated translations; EU5 and UK work is fielded in local languages where specialist nuance requires it.',
    },
  ],
  'digital-health': [
    {
      question: 'What does digital health market research measure?',
      answer:
        'It quantifies clinician and payer adoption of connected devices, SaMD, remote monitoring, and care-pathway tools—integration friction, reimbursement readiness, liability concerns, workflow interruption, and procurement scoring that block rollout despite clinical interest.',
    },
    {
      question: 'Why do digital health pilots fail to scale commercially?',
      answer:
        'Pilots often succeed clinically but stall at IT security review, coding and reimbursement ambiguity, nursing operational burden, or fragmented hospital budgeting. Research isolates the gate that stops budget release so product and access teams invest in fixes that change purchasing—not demo enthusiasm alone.',
    },
    {
      question: 'How does digital health research differ across GCC, UK, and Europe?',
      answer:
        'National digital-health strategies, telehealth reimbursement maturity, and hospital autonomy to procure without central mandate vary widely. BioNixus uses comparable cores for regional governance with local modules on payer policy, data governance, and EHR integration norms.',
    },
    {
      question: 'How does BioNixus support digital health commercialisation?',
      answer:
        'We pair clinician adoption studies with payer-adjacent interviews, procurement stakeholder mapping, and pricing scenario tests—linking findings to diabetes, cardiology, or respiratory hubs where companion services intersect pharmaceutical franchises.',
    },
    {
      question: 'What evidence do hospital IT and procurement teams require for digital health?',
      answer:
        'Security review, interoperability with existing EHR workflows, liability allocation, and measurable ROI against DRG or bundled-payment incentives often gate budget release. Research should interview CIO, nursing operations, and finance stakeholders — not only clinical champions.',
    },
    {
      question: 'Can digital health research cover SaMD and companion apps together?',
      answer:
        'Yes. Combined modules clarify whether clinicians treat regulated SaMD and wellness apps differently for prescribing and monitoring, and where reimbursement codes exist versus where products remain cash-pay — avoiding forecasts that assume app downloads equal clinical adoption.',
    },
    {
      question: 'How long do digital health adoption studies take in hospital systems?',
      answer:
        'Pilot-readiness assessments can report in two to three weeks after scope sign-off; multi-site procurement and payer modules usually run six to eight weeks because security and finance stakeholders sit outside the clinical champion network.',
    },
  ],
  dermatology: [
    {
      question: 'What does dermatology market research cover?',
      answer:
        'It spans immune-mediated skin disease, biologics and small molecules, and medical-aesthetic crossover—measuring prescriber behaviour, step-therapy friction, patient-driven demand, and payer prior-authorization burden across MENA, the UK, and Europe.',
    },
    {
      question: 'How does step therapy shape dermatology biologic access?',
      answer:
        'Many systems require failed conventional therapy documentation before biologic approval, creating months of delay even when specialists intend to escalate. Research quantifies where PA friction—not clinical rejection—suppresses uptake and which evidence formats accelerate committee approval.',
    },
    {
      question: 'How does patient-driven demand affect dermatology strategy?',
      answer:
        'Visible disease and social-media awareness make dermatology unusually patient-activated: patients research options and request specific treatments, accelerating uptake where coverage allows. Studies capture this demand alongside dermatologist, GP, and pharmacy channel behaviour for realistic adoption models.',
    },
    {
      question: 'How does BioNixus support dermatology teams?',
      answer:
        'We deliver step-therapy maps, KOL and centre archetypes, message tests on safety monitoring and flare fear, and competitive scenarios for biosimilar or small-molecule entry—linked to aesthetic-medicine and GCC pharmaceutical context where portfolios overlap.',
    },
    {
      question: 'How should dermatology research treat the medical–aesthetic channel overlap?',
      answer:
        'Injectables and energy-based devices compete for clinic budget and patient attention with systemic biologics in some categories. Studies should segment dermatology practices, aesthetic chains, and hospital units separately because purchasing authority and evidence expectations differ materially.',
    },
    {
      question: 'What access friction matters most in dermatology biologics?',
      answer:
        'Prior authorization documentation, step-therapy duration, and safety-lab monitoring burdens often delay initiation more than clinical skepticism. Quantifying those frictions helps access teams negotiate with PBMs and hospital formularies with operational fixes, not only clinical data drops.',
    },
    {
      question: 'How does dermatology research support launch sequencing in the GCC?',
      answer:
        'GCC dermatology demand spans ministry tenders, insurer PA workflows, and cash-pay aesthetic channels. Country-specific modules capture which channel will carry first revenue for immune-mediated disease versus cosmetic positioning — critical when reference pricing links the six Gulf markets.',
    },
    {
      question: 'Which stakeholders beyond dermatologists influence uptake?',
      answer:
        'Primary-care gatekeepers, pharmacists with substitution roles, nurses managing home injections, and payer medical directors shape real-world uptake. Weighting by pathway leverage prevents over-sampling specialists who endorse but do not control first access.',
    },
    {
      question: 'How does BioNixus price dermatology market research?',
      answer:
        'Custom dermatology programs typically fall between $10,000 and $60,000 depending on qual versus quant mix, country count, and whether step-therapy payer depth is included. BioNixus scopes to one decision — launch sequencing, PA mitigation, or biosimilar defence — before fieldwork starts.',
    },
    {
      question: 'Can dermatology research include patient photography and quality-of-life endpoints?',
      answer:
        'Yes, when protocols and ethics approvals allow. Patient-reported outcomes and disease-specific QoL instruments complement physician surveys by explaining adherence and switching that prescribing data alone cannot surface.',
    },
    {
      question: 'How does dermatology research support aesthetic versus medical portfolio splits?',
      answer:
        'Portfolio teams often separate medical dermatology from aesthetic injectables. BioNixus can run parallel respondent frames — hospital specialists versus aesthetic chains — so positioning and access strategy do not conflate two different buyer journeys.',
    },
  ],
  biosimilars: [
    {
      question: 'What does biosimilars market research measure?',
      answer:
        'It quantifies substitution confidence, interchangeability narratives, pharmacist-led switching, hospital tender scoring, device familiarity, and originator-defence levers—separating policy-permitted substitution from clinically resisted switching in daily practice.',
    },
    {
      question: 'Why do biosimilar forecasts often overestimate erosion speed?',
      answer:
        'Analogues differ on administration setting, cold-chain logistics, centre concentration, nurse training investment, and payer incentive structures. BioNixus pairs analogue review with measured substitution behaviour and tender calendar intelligence so erosion curves reflect operational reality.',
    },
    {
      question: 'How can originators defend share against biosimilars?',
      answer:
        'Research isolates which levers retain volume—indication breadth, persistence narratives, patient-support continuity, device ergonomics, or contractual bundling—and tests them with procurement and clinical stakeholders before defence budgets are committed.',
    },
    {
      question: 'How does biosimilar research vary across GCC and European markets?',
      answer:
        'GCC hospital tendering and pharmacist substitution mandates accelerate switching in some categories; European rebate and regional autonomy create different erosion rhythms. Comparable cores with local procurement modules prevent a single global erosion assumption.',
    },
    {
      question: 'How does BioNixus support biosimilar launch and defence planning?',
      answer:
        'We deliver account-level substitution confidence maps, tender scenario notes, physician and pharmacist objection libraries, and uptake models linked to biologics hubs, immunology research, and country reports where hospital procurement dominates access.',
    },
  ],
};
