// HekayaHaus Journal. Opinion pieces only — no statistics or client claims unless sourced.
import type { MediaName } from './media.generated';

export const JOURNAL_CATEGORIES = ['Strategy', 'Marketing', 'Production', 'Branding', 'Technology & AI', 'AI Search'] as const;

export interface Article {
  slug: string;
  category: (typeof JOURNAL_CATEGORIES)[number];
  title: string;
  description: string;
  date: string; // ISO
  readTime: string;
  image: MediaName;
  featured?: boolean;
  /** Paragraphs; a string starting with "## " renders as a sub-heading. */
  body: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'marketing-that-makes-sense',
    category: 'Strategy',
    featured: true,
    title: 'Your business doesn’t need more marketing. It needs marketing that makes sense.',
    description:
      'More content. More platforms. More advertising. More noise. A perspective on building marketing around business objectives, not just activity.',
    date: '2026-11-18',
    readTime: '5 min read',
    image: 'design-grid',
    body: [
      'More content. More platforms. More advertising. More noise.',
      'When growth slows, the instinct is almost always to add something. Another platform. Another campaign. Another agency. Another calendar full of posts. Activity feels like progress — and it is easy to measure.',
      'But before adding another activity to your marketing calendar, it is worth taking a step back and asking a better question: is any of it moving your business forward?',
      '## Activity is not the same as direction',
      'A busy marketing calendar can hide a simple problem: nobody agreed on what the marketing is supposed to achieve. Without that, every post, shoot and ad is judged on whether it looks good, not on whether it did anything for the business.',
      'Start with the business objective. More qualified enquiries? Higher average order value? A stronger position against a specific competitor? A new market? Each of these asks for different work, different channels and a different way of measuring success.',
      '## Fewer things, done properly',
      'Most brands do not need to be everywhere. They need to be clear, consistent and present in the places where their customers actually make decisions. Doing three things properly will almost always beat doing ten things halfway.',
      'That means choosing channels on purpose, giving each one a role, and connecting them — so the content that earns attention, the campaign that turns it into interest and the website that converts it all tell the same story.',
      '## Make the brand do some of the work',
      'Marketing gets more expensive when people do not know why they should care. A clear brand — what you stand for, how you sound, what you are known for — makes every message easier to understand and every campaign easier to remember.',
      '## Measure what matters, then improve',
      'Decide in advance what success looks like and review it honestly. Keep what works, cut what does not, and use what you learn to shape what comes next. That is not a one-off exercise; it is how marketing stays useful as your business changes.',
      'Your business does not need more noise. It needs marketing that makes sense — marketing built around where you want the business to go.',
    ],
  },
  {
    slug: 'how-ai-answers-find-a-business',
    category: 'AI Search',
    title: 'When someone asks an AI who to hire, who does it name?',
    description:
      'AI answers are built from what can be found, read and trusted about you. A plain guide to SEO, AEO and GEO for business owners.',
    date: '2026-12-04',
    readTime: '4 min read',
    image: 'web-portfolio',
    body: [
      'When someone asks an AI who to hire, who does it name?',
      'More and more people start with a question instead of a search box: “Who makes good brand films in Dubai?” “Which agency can set up a CRM for a clinic?” The answer comes back as a few names. Whether yours is one of them is not luck.',
      'AI answers are built from what can be found, read and trusted about you.',
      '## Found',
      'Your site has to be readable by machines, not only by people. That means pages that load quickly, render their content without tricks, describe themselves clearly and are listed where search engines and AI crawlers can reach them.',
      '## Read',
      'Clear answers to the questions your customers actually ask. What do you do, for whom, where, how long does it take, what does it cost to start? If those answers only live in a brochure, a PDF or someone’s head, nothing can quote them.',
      '## Trusted',
      'Other people saying the same thing about you. Reviews, press, directories, partners and clients describing your work in their own words. Consistency across those places is what makes an answer confident enough to name you.',
      '## SEO, AEO and GEO',
      'Search engine optimisation gets you found. Answer engine optimisation makes your answers easy to lift. Generative engine optimisation makes sure the AI has enough trusted evidence to recommend you. They work best together — and they all start with a website built to be read.',
      'Ask us where you stand. We’ll tell you honestly what is missing.',
    ],
  },
  {
    slug: 'where-leads-go-missing',
    category: 'Technology & AI',
    title: 'Where do your leads go missing?',
    description:
      'In a WhatsApp chat nobody followed up. In a spreadsheet three people edit. In an inbox after 6 pm. Why a CRM gives every conversation one place, a next step and an owner.',
    date: '2026-12-04',
    readTime: '3 min read',
    image: 'tech-isometric-2',
    body: [
      'Where do your leads go missing?',
      'Most businesses don’t have a lead problem. They have a follow-up problem. The enquiry arrived; it simply had nowhere to land.',
      '## In a WhatsApp chat nobody followed up',
      'Someone asked for a price on a Friday evening. A team member saw it, meant to reply on Monday, and by Monday it was twenty messages down.',
      '## In a spreadsheet three people edit',
      'Every row has a status, until two people update the same one, a third sorts the sheet, and nobody is sure which version is true.',
      '## In an inbox after 6 pm',
      'The form on your website works perfectly. It just sends to an inbox that nobody reads at night — exactly when many people finally have time to enquire.',
      '## One place, a next step and an owner',
      'A CRM gives every conversation one place to live, a next step that is due on a date, and an owner whose name is on it. Add an AI agent and the first reply goes out in minutes, day or night, with the details already captured.',
      'Opportunities shouldn’t disappear in scattered conversations. Let’s find yours.',
    ],
  },
];
