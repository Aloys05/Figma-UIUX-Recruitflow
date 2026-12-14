import { asset } from "./nav";

/**
 * Customer stories, word for word from the RecruitFlow OS reference site (Case Studies page).
 * Client names, quotes and portraits need written approval before they go public (RF-SOP-WEB-01):
 * in production (refrane-rebuild) they render only while landingFlags.showTestimonials is on.
 */
export type CaseStudy = {
  number: string;
  sector: string;
  company: string;
  person: string;
  role: string;
  challenge: string;
  outcome: string;
  metrics: { value: string; label: string }[];
  quote: string;
  /** Files under public/assets/stories, 320×320 WebP portraits and logos up to 240×96. */
  portrait: string;
  logo: { src: string; width: number; height: number };
};

const story = (file: string) => asset(`assets/stories/${file}`);

export const caseStudiesCopy = {
  eyebrow: 'Customer stories',
  title: 'Real teams. Real results.',
  lead: 'See how organisations across accounting, transport, and logistics transformed their hiring with RecruitFlow.',
  glanceLabel: 'At a glance',
  glance: [
    { value: 'Days → Hours', label: 'Screening timeline' },
    { value: '100%', label: 'Candidate response rate' },
    { value: '2 Lists', label: 'Per role — AI + requirements' }
  ],
  whyEyebrow: 'Why teams choose RecruitFlow',
  whyTitle: 'Built for the way real hiring works.',
  whyLead:
    'Purpose-built for organisations with real volume — not just enterprise.',
  whyTeamsChoose: [
    'Every candidate gets a response, every time. No exceptions.',
    'Two shortlist perspectives so you hire with confidence, not guesswork.',
    'Candidates always know where they stand — fewer calls, better experience.',
    'Set up your first role in under 10 minutes. No IT required.'
  ]
} as const;

export const caseStudies: CaseStudy[] = [
  {
    number: '01',
    sector: 'Accounting & Finance',
    company: 'Bella Vida Accounting',
    person: 'Tamia Ortner',
    role: 'Hiring Manager',
    challenge:
      'Every CV had to be reviewed manually. A single open role meant days of reading through applications before they could even begin shortlisting.',
    outcome:
      'RecruitFlow automated the screening process end to end. The team now only reviews candidates who meet their requirements — and every applicant receives a professional response automatically.',
    metrics: [
      { value: 'Days → Hours', label: 'Screening time' },
      { value: '100%', label: 'Candidate response rate' },
      { value: 'Zero', label: 'Manual CV reviews' }
    ],
    quote:
      'RecruitFlow completely changed how we handle hiring. What used to take us days now takes hours. The automated screening means we only spend time on candidates who actually meet our requirements — and every applicant walks away with a response. That matters to us.',
    portrait: story('tamia-ortner.webp'),
    logo: { src: story('logo-bella-vida.webp'), width: 177, height: 96 }
  },
  {
    number: '02',
    sector: 'Transport & Infrastructure',
    company: 'MA Railway',
    person: 'Moses Aipinge',
    role: 'HR Lead',
    challenge:
      'MA Railway receives high volumes of applications for every role. They needed a system that could process applications at scale without losing quality in the final shortlist.',
    outcome:
      'RecruitFlow’s dual shortlist feature — one AI-powered, one requirements-based — gave the team two perspectives on every candidate pool, resulting in confident, well-supported hiring decisions.',
    metrics: [
      { value: '2 Views', label: 'Shortlists per role' },
      { value: 'High', label: 'Decision confidence' },
      { value: 'Unlimited', label: 'Volume handled' }
    ],
    quote:
      'We deal with high volumes of applications and we needed a system that could keep up. RecruitFlow delivered. The dual shortlist feature is what stood out — having both an AI recommendation and a requirements-based ranking gave us real confidence in our final decisions.',
    portrait: story('moses-aipinge.webp'),
    logo: { src: story('logo-ma-railway.webp'), width: 77, height: 96 }
  },
  {
    number: '03',
    sector: 'Warehousing & Logistics',
    company: 'Document Warehouse',
    person: 'Rentia Markus',
    role: 'Operations Manager',
    challenge:
      'Candidates had no visibility into where they stood in the process. The HR team spent significant time fielding follow-up calls instead of focusing on the actual hiring work.',
    outcome:
      'RecruitFlow’s candidate tracking portal gave every applicant real-time visibility into their application status — eliminating unnecessary follow-up calls and freeing the team to focus on what matters.',
    metrics: [
      { value: 'Eliminated', label: 'Follow-up calls' },
      { value: 'Transparent', label: 'Candidate experience' },
      { value: 'Restored', label: 'HR focus' }
    ],
    quote:
      'The candidate tracking portal alone was worth it. Our applicants always knew where they stood, which meant our team spent less time answering follow-up calls and more time on the actual hiring. Simple, professional, and it just works.',
    portrait: story('rentia-markus.webp'),
    logo: { src: story('logo-document-warehouse.webp'), width: 131, height: 96 }
  }
];
