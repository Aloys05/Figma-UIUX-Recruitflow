/**
 * Pricing, word for word from "RecruitFlow Pricing Structure" (Refrane Technologies).
 * Prices are kept as the document prints them; do not recalculate or round here.
 */
export type ServiceModel = 'diy' | 'dfy';
export type BillingPeriod = 'quarterly' | 'annual';

export const pricingIntro = {
  eyebrow: 'Pricing structure',
  title: 'The Right Talent, Seamlessly.',
  lead: 'RecruitFlow OS offers two engagement models to accommodate different organisational recruitment needs.'
} as const;

export const serviceModels = [
  {
    key: 'diy',
    name: 'DIY | Do It Yourself',
    shortName: 'DIY',
    tagline: 'Your recruitment team. Your system. Your control.',
    paragraphs: [
      'Under the DIY model, your organisation receives access to RecruitFlow OS and manages its recruitment operations internally.',
      'Refrane provides the technology and platform functionality, while your team manages recruitment campaigns, candidate evaluations, shortlisting and hiring decisions.'
    ]
  },
  {
    key: 'dfy',
    name: 'DFY | Done For You',
    shortName: 'DFY',
    tagline: 'We provide the system and manage the recruitment workload.',
    paragraphs: [
      'Under the DFY model, Refrane provides access to RecruitFlow OS and takes an active role in managing agreed recruitment activities on behalf of your organisation.',
      'This includes recruitment campaign support, candidate screening, evaluation, matching and shortlist preparation.',
      'Your organisation retains final authority over interviews, candidate selection and hiring decisions. DFY subscriptions carry a 20% premium over standard DIY subscription pricing.'
    ]
  }
] as const satisfies ReadonlyArray<{ key: ServiceModel; name: string; shortName: string; tagline: string; paragraphs: readonly string[] }>;

export const billingNotes = {
  quarterly: 'All packages are billed quarterly.',
  annual:
    'Annual subscriptions are available at a 10% discount on the standard annualised subscription price. Annual subscriptions retain the same monthly candidate allowances as quarterly subscriptions.'
} as const;

export const packages = [
  {
    key: 'startup',
    name: 'Startup',
    description:
      'Designed for smaller organisations, contractors and project teams with focused recruitment requirements.',
    prices: {
      diy: { quarterly: 'N$13,500', annual: 'N$48,600' },
      dfy: { quarterly: 'N$16,200', annual: 'N$58,320' }
    },
    limits: [
      { label: 'Candidates/month', value: '250' },
      { label: 'Additional candidate', value: 'N$25' },
      { label: 'Users', value: 'Up to 3' },
      { label: 'Active roles', value: 'Up to 5' }
    ],
    includesFrom: null,
    features: [
      'Automated candidate screening and ranking.',
      'Requirement checking.',
      'Dual shortlists.',
      'Bulk CV uploads.',
      'Candidate tracking.',
      'Automated candidate communication.',
      'Built-in job board.',
      'Talent pool and re-scoring.',
      'Offer management.',
      'Basic approval workflows.'
    ]
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    description:
      'Designed for mining contractors, engineering consultancies and organisations managing recurring recruitment campaigns.',
    prices: {
      diy: { quarterly: 'N$37,500', annual: 'N$135,000' },
      dfy: { quarterly: 'N$45,000', annual: 'N$162,000' }
    },
    limits: [
      { label: 'Candidates/month', value: '500' },
      { label: 'Additional candidate', value: 'N$85' },
      { label: 'Users', value: 'Up to 10' },
      { label: 'Active roles', value: 'Up to 25' }
    ],
    includesFrom: 'Includes all Startup features, plus:',
    features: [
      'Weighted requirement matching.',
      'Advanced approval workflows.',
      'Advanced reporting dashboard.',
      'Calendar and email integrations.',
      'Priority support.'
    ]
  },
  {
    key: 'corporate',
    name: 'Corporate',
    description:
      'Designed for larger mining operators, multi-site contractors and organisations with complex recruitment operations.',
    prices: {
      diy: { quarterly: 'N$105,000', annual: 'N$378,000' },
      dfy: { quarterly: 'N$126,000', annual: 'N$453,600' }
    },
    limits: [
      { label: 'Candidates/month', value: '1,500' },
      { label: 'Additional candidate', value: 'N$125' },
      { label: 'Users', value: 'Custom' },
      { label: 'Active roles', value: 'Unlimited' }
    ],
    includesFrom: 'Includes all Enterprise features, plus:',
    features: [
      'Custom scoring models.',
      'Custom evaluation frameworks.',
      'Advanced permissions.',
      'Executive and project reporting.',
      'API and HRIS-ready integrations.',
      'Named onboarding and customer success support.'
    ]
  }
] as const;

export const usageCopy = {
  title: 'Candidate usage & additional charges',
  paragraphs: [
    'Each subscription includes a monthly candidate evaluation allowance.',
    'A processed candidate is an applicant whose CV or application has been uploaded, parsed, screened, evaluated against the role requirements and made available for recruiter or hiring-manager review.',
    'Candidates exceeding the monthly allowance are charged at the applicable package rate.'
  ],
  exampleLabel: 'Example:',
  exampleLines: [
    'An enterprise customer processing 650 candidates in one month:',
    '150 additional candidates × N$85 = N$12,750 in additional usage charges.',
    'Additional usage is billed monthly in arrears.'
  ]
} as const;

export const commercialTerms = {
  title: 'Commercial terms',
  terms: [
    'All prices exclude 15% VAT.',
    'Quarterly subscriptions are billed in advance.',
    'Additional candidate usage is billed monthly in arrears.',
    'Unused monthly candidate allowances do not roll over.',
    'Customers may upgrade or downgrade at the beginning of a new billing cycle.',
    'Annual subscriptions require upfront payment or mutually agreed payment terms.',
    'DFY services are subject to an agreed scope of work and recruitment requirements.',
    'Final hiring decisions remain with the client.'
  ]
} as const;

/** Labels for the switches; the document names the models and periods this way. */
export const pricingControls = {
  modelLabel: 'Service model',
  periodLabel: 'Billing',
  periods: [
    { key: 'quarterly', label: 'Quarterly', suffix: '/ quarter' },
    { key: 'annual', label: 'Annual', suffix: '/ year' }
  ]
} as const satisfies { modelLabel: string; periodLabel: string; periods: ReadonlyArray<{ key: BillingPeriod; label: string; suffix: string }> };

export const vatNote = 'All prices exclude 15% VAT.';
