/** Landing page copy, word for word from the approved site copy. Do not rewrite here. */
export const heroCopy = {
  titleLines: ['Hire Faster. Screen Smarter.', 'Never Miss the Right Person.'],
  description:
    'RecruitFlow OS automates your entire screening process — from application to shortlist — so you can focus on people, not paperwork.',
  action: 'Get Early Access',
  imageAlt: 'A smiling woman at a desk with a laptop in a bright, plant-filled office'
} as const;

export const problemCopy = {
  title: 'Your hiring process is costing you your best candidates.',
  body: 'Manual screening is slow. Inconsistent. Exhausting. By the time you’ve reviewed 200 CVs, the person you needed has already accepted another offer.',
  punchline: 'There’s a better way.'
} as const;

export const stepsCopy = {
  eyebrow: 'How it works',
  title: 'From job post to shortlist in minutes.',
  steps: [
    {
      number: '01',
      title: 'Build your application form',
      description: 'Create a custom form tailored to the role. No coding. No back-and-forth with your IT team.'
    },
    {
      number: '02',
      title: 'Share it everywhere',
      description: 'One link. Post it to your socials, WhatsApp groups, job boards — wherever your candidates are.'
    },
    {
      number: '03',
      title: 'Let RecruitFlow screen for you',
      description: 'Every submission is automatically screened the moment it comes in. No waiting. No manual review.'
    },
    {
      number: '04',
      title: 'Get two shortlists, not one',
      description: 'One shortlist built by AI. One built against your exact requirements. You decide which lens you trust.'
    },
    {
      number: '05',
      title: 'Keep candidates in the loop',
      description: 'Automated acceptance and rejection emails go out without you lifting a finger. Candidates track their status in real time.'
    }
  ]
} as const;

export type FeatureIcon = 'screening' | 'shortlists' | 'portal' | 'jobBoard' | 'email' | 'link';

export const featuresCopy = {
  eyebrow: 'The platform',
  title: 'Everything your hiring process needs. Nothing it doesn’t.',
  features: [
    {
      icon: 'screening',
      title: 'Automated Screening',
      description: 'Stop reading every CV. RecruitFlow scores and ranks every applicant the moment they apply.'
    },
    {
      icon: 'shortlists',
      title: 'Dual Shortlists',
      description: 'AI-powered recommendations alongside requirement-matched rankings. Two perspectives. One decision.'
    },
    {
      icon: 'portal',
      title: 'Candidate Tracking Portal',
      description: 'Candidates see where they stand. Fewer follow-up emails. Better candidate experience.'
    },
    {
      icon: 'jobBoard',
      title: 'Built-in Job Board',
      description: 'Post roles directly on the RecruitFlow job board and reach candidates already looking.'
    },
    {
      icon: 'email',
      title: 'Automated Communications',
      description: 'Professional acceptance and rejection emails sent automatically. Every candidate gets a response. Every time.'
    },
    {
      icon: 'link',
      title: 'One Shareable Link',
      description: 'One link per role. Share it anywhere. Applications flow in automatically.'
    }
  ] satisfies ReadonlyArray<{ icon: FeatureIcon; title: string; description: string }>
} as const;

/** Placeholder until each quote has written approval; the real quotes are not stored here. */
export const testimonialsCopy = {
  eyebrow: 'What our clients say',
  title: 'Real organisations. Real results.',
  quotes: [1, 2, 3].map((n) => ({
    id: n,
    quote: 'Quote awaiting written approval.',
    name: 'Name pending approval',
    organisation: 'Organisation pending approval'
  }))
} as const;

export const closingCopy = {
  title: 'Your next great hire is already in your pipeline.',
  action: 'Get Early Access'
} as const;

/** Product screenshots: real RecruitFlow screens with candidate names and emails replaced by placeholders. */
export const showcaseCopy = {
  eyebrow: 'See it in action',
  title: 'Watch RecruitFlow work.',
  privacyNote: 'Candidate names and contact details are hidden in these screenshots.',
  videoLabel: 'RecruitFlow OS product demonstration, three minutes and eleven seconds',
  videoNote: '3:11 product walkthrough',
  url: 'recruitflowos.com/workspace',
  shots: [
    {
      key: 'candidates',
      eyebrow: 'Automated screening',
      title: 'Stop reading hundreds of resumes.',
      description: 'Stop reading every CV. RecruitFlow scores and ranks every applicant the moment they apply.',
      alt: 'RecruitFlow candidates list with each applicant’s campaign, AI evaluation score, status and when they applied',
      path: 'candidates'
    },
    {
      key: 'dashboard',
      eyebrow: 'Funnel analytics',
      title: 'Data that drives decisions.',
      description: 'Application activity, recent applications and campaign totals in one recruiter dashboard.',
      alt: 'RecruitFlow recruiter dashboard with campaign totals, the recruitment pipeline, active campaigns and recent applications',
      path: 'dashboard'
    }
  ]
} as const;
