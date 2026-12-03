// Verified business information. Sources: CONTEXT.md, CONTACT_AND_SOCIALS.md, the owner's website brief and the
// "Haus Obscura" brand map (Nov 2026), and the UAE Stories founder feature (June 2026).
// Words never used in copy: elevate, unlock, seamless, world-class, next-level, cutting-edge, game-changer,
// passionate, journey, illusion, magic, "fastest growing", "not an agency".
export const SITE = {
  name: 'HekayaHaus',
  legalName: 'HekayaHaus FZC-LLC',
  url: 'https://www.hekayahaus.com',
  tagline: 'Beyond Seen. Into Felt.',
  concept: 'Every image starts upside down.',
  explainer: 'The world comes in upside down. We turn it into something people feel.',
  bio: 'House of Creative Stories.',
  invitation: 'There’s a place for your next big idea here.',
  discovery: 'No generic sales pitch. Just an honest conversation about your business.',
  description:
    'HekayaHaus is a house of creative stories in Dubai: film and content production, campaigns, brand, social, PR, websites, CRM and AI — Marketing, Performance and Growth under one roof.',
  email: 'info@hekayahaus.com',
  hrEmail: 'hr@hekayahaus.com',
  whatsapp: '+971552489492',
  whatsappDisplay: '+971 55 248 9492',
  whatsappUrl: 'https://wa.me/971552489492',
  calendar: 'https://calendar.app.google/49AJM36qdqkp8zaG6',
  location: 'Dubai, United Arab Emirates',
  placements: 'Placements across the UAE, India and the USA',
  copyright: `© ${new Date().getFullYear()} HekayaHaus. All rights reserved.`,
  socials: {
    instagram: 'https://www.instagram.com/hekayahaus/',
    crew: 'https://www.instagram.com/hekayacrew/',
    linkedin: 'https://www.linkedin.com/company/hekayahaus-fzc-llc/',
    youtube: 'https://www.youtube.com/@HekayaHaus',
  },
} as const;

/**
 * Client names. Per the brand map, each name needs a credit-ladder level and written permission before it appears
 * publicly. These logos were already public on the original site; set `approved: false` to hide one instantly.
 */
export const CLIENTS = [
  { name: 'Global Village', logo: '/media/logos/global-village.png', w: 170, h: 127, approved: true },
  { name: 'Porsche', logo: '/media/logos/porsche.png', w: 158, h: 200, approved: true },
  { name: 'Nike', logo: '/media/logos/nike.png', w: 360, h: 188, approved: true },
  { name: 'EA Sports', logo: '/media/logos/ea-sports.png', w: 200, h: 200, approved: true },
  { name: 'Hero', logo: '/media/logos/hero.png', w: 360, h: 117, approved: true },
  { name: 'Farak', logo: '/media/logos/farak.png', w: 200, h: 23, approved: true },
  { name: 'Red Bull', logo: '/media/logos/redbull.svg', w: 200, h: 200, approved: true },
  { name: 'Lamborghini', logo: '/media/logos/lamborghini.png', w: 174, h: 200, approved: true },
].filter((c) => c.approved);

/** Owner-confirmed figures only. */
export const METRICS = [
  { value: 180, suffix: 'M+', label: 'Views overall for clients' },
  { value: 200, suffix: '+', label: 'Client and brand collaborations' },
  { value: 280, suffix: '%', label: 'Increased average video engagement' },
  { value: 95, suffix: '%', label: 'Client satisfaction rate' },
  { value: 5, suffix: 'K+', label: 'Projects completed' },
] as const;

/**
 * Featured by — press, recognition, exhibitions. Typeset as marks until logo files are supplied
 * (put them in public/media/press and set `logo`). Add `href` only for confirmed public links.
 */
export const FEATURED_BY: { name: string; detail: string; href?: string; logo?: string }[] = [
  { name: 'UAE Stories', detail: 'Nimit Thawrani: Fearless Founder of HekayaHaus', href: 'https://uaestories.com/nimit-thawrani-fearless/' },
  { name: 'Khaleej Times', detail: 'KT+150 List 2026' },
  { name: 'JPC', detail: 'Featured ×3' },
  { name: 'BBA Art Gallery', detail: 'Berlin — exhibited' },
  { name: 'Official Selections', detail: 'Film festivals' },
];

/** The five House Rules — the foundations the tower stands on. */
export const HOUSE_RULES = [
  { t: 'People before platforms.', b: 'Behind every business is a person who has taken a risk, invested time and built something they believe in. We never lose sight of that.' },
  { t: 'Creativity needs direction.', b: 'Beautiful work has its place. When creativity meets purpose, it becomes far more powerful.' },
  { t: 'Trust is built in the details.', b: 'Clear communication, realistic expectations, consistency and accountability are the foundation of every good partnership.' },
  { t: 'Growth is never one-dimensional.', b: 'Marketing, production, technology and operations should work together. We look beyond the task to the bigger opportunity.' },
  { t: 'Never stop moving forward.', b: 'Markets change. People change. Technology changes. We stay curious and keep finding better ways to do things.' },
] as const;
export const PROMISES = ['No hidden scopes.', 'No disappearing after the invoice.', 'No “trust us, it’s art.”'] as const;

/** Five rooms, one project. */
export const PROCESS = [
  { n: '01', title: 'Understand', line: 'Before we suggest anything, we listen.', body: 'Your business, your challenges, your audience, your goals. We need to understand where you are before deciding where to take you.', image: 'film-set-clapper' },
  { n: '02', title: 'Define', line: 'We find the real opportunity and what success should look like.', body: 'We build the strategy and agree what success means. No unnecessary complexity, no recommendations just to make a proposal look impressive.', image: 'design-grid' },
  { n: '03', title: 'Create', line: 'This is where ideas become real.', body: 'Our creative, marketing and technology teams bring the plan to life with care, precision and attention to detail.', image: 'portrait-neon' },
  { n: '04', title: 'Activate', line: 'We put the work in front of the right people.', body: 'We launch, distribute and connect the work through the right channels.', image: 'events-decor' },
  { n: '05', title: 'Improve', line: 'The best work gives you somewhere to go next.', body: 'We study performance, find the next opportunity and refine what comes next.', image: 'tech-isometric-1' },
] as const;

/** The three states every piece of work moves through. */
export const STATES = [
  { k: 'Seen', b: 'The finished public work. High-key, crisp, cut fast, scored.' },
  { k: 'Felt', b: 'What sits underneath: the people, the decisions, the sound of the room, the reason. Low-key, warm, slow.' },
  { k: 'The crossing', b: 'The cut, the control or the drop in sound that moves one into the other. That turn is the work.' },
] as const;

/** Founder — facts from the UAE Stories feature (June 2026) and the owner's brief. */
export const FOUNDER = {
  name: 'Nimit Thawrani',
  role: 'Founder, HekayaHaus',
  image: 'founder-nimit-thawrani' as const,
  linkedin: 'https://www.linkedin.com/in/nimitthawrani',
  instagram: 'https://www.instagram.com/nimitthawranii/',
  feature: 'https://uaestories.com/nimit-thawrani-fearless/',
  story: [
    'Nimit discovered filmmaking and editing at a young age, and with it how much a single image can move people. He began working professionally at 16 as a freelancer, learning on real briefs.',
    'Those freelance projects grew into collaborations with leading brands and large-scale commercial productions — more than 150 clients and brands before HekayaHaus. His work has also been exhibited and recognised beyond the commercial world, including at the BBA Art Gallery in Berlin and JPC.',
    'Today he leads HekayaHaus with a team he credits for its growth, building a house where creativity, strategy and technology work as one — and where the next generation of filmmakers, editors and creators is encouraged to think bigger.',
  ],
  quote: 'Take more risks, start earlier, and focus less on perfection.',
  facts: ['Freelancing since 16', '150+ clients and brands before HekayaHaus', 'Exhibited: BBA Art Gallery, Berlin · JPC', 'Featured: UAE Stories · Khaleej Times KT+150'],
} as const;

export const HOME_FAQS = [
  {
    q: 'What does HekayaHaus do?',
    a: 'HekayaHaus works on three levels. The Street (Marketing): brand strategy and identity, social, influencer and talent, PR and media placement. The Studios (Performance): film and content production, campaigns, drone and FPV, CGI and VFX, performance and digital marketing. The Lens (Growth): websites and e-commerce, CRM and custom software, AI agents and automation, project systems, and SEO, AEO and GEO.',
  },
  {
    q: 'Where is HekayaHaus located and which areas do you serve?',
    a: 'We are based in Dubai, UAE and work across the UAE, GCC and India, with PR and media placements across the UAE, India and the USA, subject to availability.',
  },
  {
    q: 'How much do your services cost?',
    a: 'Every project is scoped to what it has to do, so we don’t publish packages. A short discovery call is the quickest way to a real number.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on what we’re making: a film, a campaign and a CRM all move differently. Tell us what you’re planning and when it needs to land, and we’ll tell you honestly whether it’s realistic.',
  },
  {
    q: 'Do you offer AI-powered solutions?',
    a: 'Yes — AI agents, chatbots, translation, marketing automation and AI-ready search (AEO and GEO), so people and the AI they ask can find you.',
  },
] as const;
