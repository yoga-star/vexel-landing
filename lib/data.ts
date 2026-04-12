export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const services = [
  {
    num: '01',
    title: 'Branding',
    desc: 'Identities that feel inevitable — from strategy and naming to logos, typography and guidelines that scale.',
  },
  {
    num: '02',
    title: 'Social Media',
    desc: 'Always-on content systems that build audience, trust and revenue across Instagram, LinkedIn, YouTube and more.',
  },
  {
    num: '03',
    title: 'Meta Ads',
    desc: 'Performance creative and funnels that turn scroll into sales. We obsess over CPA so you don\u2019t have to.',
  },
  {
    num: '04',
    title: 'Google Ads',
    desc: 'Intent-driven search, Performance Max and YouTube campaigns engineered around the highest-value keywords.',
  },
  {
    num: '05',
    title: 'SEO',
    desc: 'Technical foundations, content that ranks, and backlinks that move needles \u2014 built for the AI search era.',
  },
  {
    num: '06',
    title: 'Web Design',
    desc: 'Fast, cinematic websites engineered in Next.js with flawless design, SEO and conversion at their core.',
  },
];

export const clients = [
  'VS Global',
  'Medabroad',
  'Vidhya Shekhar',
  'Wow Kids',
  'Sindhureddy Design Studio',
];

export const featuredWork = [
  {
    slug: 'medabroad',
    title: 'Medabroad',
    tagline: 'From silent brand to lead machine.',
    metric: '3\u00d7 lead volume in 60 days',
    tags: ['Performance Ads', 'Web', 'Branding'],
    year: '2025',
  },
  {
    slug: 'vidhya-shekhar',
    title: 'Vidhya Shekhar Group',
    tagline: 'A 40-year legacy, reimagined for the next generation.',
    metric: 'Full brand + digital rebuild',
    tags: ['Branding', 'Web', 'Content'],
    year: '2025',
  },
];

export type WorkCategory = 'All' | 'Branding' | 'Web' | 'Ads' | 'Social' | 'Video';

export const workCategories: WorkCategory[] = [
  'All',
  'Branding',
  'Web',
  'Ads',
  'Social',
  'Video',
];

export interface WorkProject {
  slug: string;
  title: string;
  tagline: string;
  metric: string;
  categories: Exclude<WorkCategory, 'All'>[];
  year: string;
  imageKey: string;
  featured?: boolean;
  wide?: boolean;
}

export const workProjects: WorkProject[] = [
  {
    slug: 'medabroad',
    title: 'Medabroad',
    tagline: 'MBBS abroad consultancy — from silent brand to lead machine.',
    metric: '3\u00d7 lead volume in 60 days',
    categories: ['Ads', 'Web', 'Branding'],
    year: '2025',
    imageKey: 'medabroad',
    featured: true,
    wide: true,
  },
  {
    slug: 'vidhya-shekhar',
    title: 'Vidhya Shekhar Group',
    tagline: 'A 40-year education legacy, reimagined for Gen Z.',
    metric: 'Full brand + digital rebuild',
    categories: ['Branding', 'Web', 'Social'],
    year: '2025',
    imageKey: 'vidhyaShekhar',
    featured: true,
    wide: true,
  },
  {
    slug: 'northline',
    title: 'Northline Logistics',
    tagline: 'A cold, corporate freight brand that finally feels human.',
    metric: '42% lift in quote requests',
    categories: ['Branding', 'Web'],
    year: '2025',
    imageKey: 'work0',
  },
  {
    slug: 'kavya-studio',
    title: 'Kavya Studio',
    tagline: 'Editorial identity and launch campaign for a boutique design firm.',
    metric: '2.4\u00d7 organic reach',
    categories: ['Branding', 'Social'],
    year: '2025',
    imageKey: 'work1',
  },
  {
    slug: 'halcyon-retreats',
    title: 'Halcyon Retreats',
    tagline: 'Cinematic site and paid funnel for a luxury wellness brand.',
    metric: '\u20b918L revenue in 45 days',
    categories: ['Ads', 'Web', 'Video'],
    year: '2024',
    imageKey: 'work2',
  },
  {
    slug: 'ground-zero',
    title: 'Ground Zero',
    tagline: 'UGC-first launch strategy for a D2C streetwear label.',
    metric: 'Sold out first drop in 11 days',
    categories: ['Social', 'Video', 'Ads'],
    year: '2024',
    imageKey: 'work3',
  },
  {
    slug: 'obscura',
    title: 'Obscura',
    tagline: 'Dark-mode product site for an AI research studio.',
    metric: '0 \u2192 12K monthly visits',
    categories: ['Web', 'Branding'],
    year: '2024',
    imageKey: 'work4',
  },
  {
    slug: 'roamly',
    title: 'Roamly',
    tagline: 'A travel community app that actually feels alive.',
    metric: '38K waitlist in 6 weeks',
    categories: ['Branding', 'Social', 'Web'],
    year: '2024',
    imageKey: 'work5',
  },
];

export const stats = [
  { value: 50, suffix: '+', label: 'Projects delivered', decimals: 0 },
  { value: 25, suffix: '+', label: 'Clients served', decimals: 0 },
  { value: 4.2, suffix: '\u00d7', label: 'Avg return on ad spend', decimals: 1 },
  { value: 6, suffix: '+', label: 'Years of craft', decimals: 0 },
];

export const marqueeItems = [
  'Branding',
  'Social Media',
  'Meta Ads',
  'Google Ads',
  'SEO',
  'Web Design',
  'UGC Video',
  'Creative Strategy',
  'Content',
  'AI & Automation',
];

// -----------------------------------------------------------
// Services page — detailed pricing
// -----------------------------------------------------------

export interface PricingTier {
  name: string;
  price: string;
  interval: string;
  summary: string;
  features: string[];
  popular?: boolean;
  audience?: string;
}

export const socialPackages: PricingTier[] = [
  {
    name: 'Basic',
    price: '\u20b915,000',
    interval: '/month',
    summary: 'Everything a new brand needs to show up consistently on social.',
    audience: 'For early-stage brands',
    features: [
      '2 platforms (Instagram + Facebook)',
      '10 posts / month + 6 stories',
      '3 reels / month',
      'Monthly content calendar',
      'Performance report',
      'Weekday community management',
    ],
  },
  {
    name: 'Growth',
    price: '\u20b930,000',
    interval: '/month',
    summary: 'Our most popular tier — ideal for scaling D2C and local brands.',
    audience: 'For scaling brands',
    popular: true,
    features: [
      '3 platforms (IG, FB + LinkedIn or YouTube)',
      '16 posts / month + 12 stories',
      '6 reels / month',
      'Content calendar + strategy',
      'Monthly insights + optimisation',
      'Full community management',
      '1 photoshoot / month',
      'Branded templates',
    ],
  },
  {
    name: 'Premium',
    price: '\u20b955,000',
    interval: '/month',
    summary: 'Full creative engine with dedicated account team and bi-weekly reviews.',
    audience: 'For serious brands',
    features: [
      '4 platforms',
      '24 posts / month + unlimited stories',
      '10 reels + UGC-style videos',
      'Creative strategy + copywriting',
      'Bi-weekly analytics + optimisation calls',
      'Influencer coordination',
      '2 photoshoots / month',
      'Dedicated account manager',
    ],
  },
];

export const fullStackPackages: PricingTier[] = [
  {
    name: 'Starter',
    price: '\u20b935,000',
    interval: '/month',
    summary: 'Social + one ad channel for early-stage brands ready to test paid.',
    audience: 'For early-stage brands',
    features: [
      'Social Media \u2014 Basic tier',
      '1 ad platform (Meta OR Google)',
      'Landing page design',
      'Monthly reporting',
      'Ad creative production',
    ],
  },
  {
    name: 'Growth',
    price: '\u20b960,000',
    interval: '/month',
    summary: 'Full-funnel marketing for scaling brands with product-market fit.',
    audience: 'For scaling brands',
    popular: true,
    features: [
      'Social Media \u2014 Growth tier',
      'Meta + Google Ads management',
      'Website / landing pages',
      'SEO basics',
      'Bi-weekly strategy calls',
      'Ad creative production',
    ],
  },
  {
    name: 'Scale',
    price: '\u20b980,000',
    interval: '/month',
    summary: 'A full in-house marketing team at a fraction of the cost.',
    audience: 'For serious growth',
    features: [
      'Social Media \u2014 Premium tier',
      'Meta + Google + YouTube ads',
      'SEO + content engine',
      'Funnel building + email automation',
      'Weekly strategy calls',
      'UGC video production',
      'Dedicated account manager',
    ],
  },
];

export const addOns = [
  { title: 'Brand identity', price: '\u20b925,000+', desc: 'Full visual identity: logo, type, colour, guidelines.' },
  { title: 'Website design', price: '\u20b935,000+', desc: 'High-end, conversion-first website designed in Figma.' },
  { title: 'UGC video pack', price: '\u20b930,000', desc: '10 scripted, shot and edited UGC-style videos.' },
  { title: 'Ad creative pack', price: '\u20b915,000', desc: '15 static + motion ad creatives, ready to launch.' },
  { title: 'SEO audit', price: '\u20b98,000', desc: 'Technical + on-page audit with prioritised action plan.' },
  { title: 'Meta/Google Ads setup', price: '\u20b912,000', desc: 'Pixels, conversions, campaigns and reporting wired in.' },
  { title: 'Landing page', price: '\u20b915,000', desc: 'Single high-converting page with A/B ready structure.' },
];

// -----------------------------------------------------------
// About page
// -----------------------------------------------------------

export const values = [
  {
    num: '01',
    title: 'Craft',
    desc: 'We sweat the smallest details \u2014 kerning, easing, copy, pixels. If it ships from Vexel, it\u2019s been polished.',
  },
  {
    num: '02',
    title: 'Curiosity',
    desc: 'We study every industry we enter and stay uncomfortably close to what\u2019s new \u2014 AI, culture, creative tools.',
  },
  {
    num: '03',
    title: 'Clarity',
    desc: 'No jargon. No fluff. We tell clients what\u2019s working, what isn\u2019t, and what to do about it.',
  },
  {
    num: '04',
    title: 'Conversion',
    desc: 'Beautiful is the floor, not the ceiling. Every deliverable has to pull its weight on a P&L.',
  },
];

export const tools = [
  'Figma',
  'Adobe',
  'Meta Ads',
  'Google Ads',
  'Notion',
  'Claude',
  'ChatGPT',
  'Midjourney',
  'Canva',
  'ElevenLabs',
  'Webflow',
  'Next.js',
];

export const founder = {
  name: 'Arjun R.',
  role: 'Founder & Creative Director',
  bio: 'Designer, marketer and relentless tinkerer. Built and scaled brands across education, D2C, and hospitality before starting Vexel Media to blend craft and performance under one roof.',
};

// -----------------------------------------------------------
// Contact page — FAQs
// -----------------------------------------------------------

export interface FaqItem {
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    q: 'What\u2019s the typical turnaround on a project?',
    a: 'It depends on scope. A landing page is 2\u20133 weeks, a full brand + website is 6\u20138 weeks, and retainers start delivering within the first month. We share a detailed timeline once we\u2019ve scoped your project.',
  },
  {
    q: 'How do contracts and billing work?',
    a: 'We work on month-to-month retainers for marketing and fixed-scope contracts for one-off projects. Billing is monthly in advance via bank transfer or UPI, with GST billed separately.',
  },
  {
    q: 'Is ad spend included in your pricing?',
    a: 'No \u2014 all pricing listed is for our management fee only. Ad spend is billed directly to your own Meta / Google / LinkedIn accounts so you own the data, the pixels and the history.',
  },
  {
    q: 'How many revision rounds do I get?',
    a: 'Design work includes two rounds of revisions per milestone, which is usually more than enough. Additional rounds are billed at a flat hourly rate once we\u2019ve agreed the scope.',
  },
  {
    q: 'What industries do you work with?',
    a: 'We love working with ambitious founders in education, healthcare, D2C, hospitality, B2B SaaS and local service businesses. If you\u2019re unsure whether we\u2019re a fit, just ask.',
  },
  {
    q: 'How does onboarding work?',
    a: 'After a kickoff call, we run a 60\u201390 minute discovery session, send you a short brand brief, set up shared Notion + Slack spaces, and deliver your first assets within the first two weeks.',
  },
];

// -----------------------------------------------------------
// Services page — estimator options (static form)
// -----------------------------------------------------------

export const estimatorServices = [
  'Branding',
  'Social Media',
  'Meta Ads',
  'Google Ads',
  'SEO',
  'Web Design',
  'UGC Video',
];

export const estimatorVolumes = [
  { label: 'Starter', rough: 'Light content + 1 channel' },
  { label: 'Growth', rough: 'Multi-channel + strategy' },
  { label: 'Scale', rough: 'Full team + dedicated AM' },
];
