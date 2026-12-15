import { NAME } from './site.ts';

export const about = {
  meta: {
    title: `${NAME} — How I work`,
    description: 'How I design working interfaces for product teams, from equipment procurement to technical training.',
  },
  intro: {
    heading: 'How I work',
    headline: ['Understand first.', 'Then design.'],
    lead: 'I’m a product designer. I design tools people use at work, from choosing equipment and preparing orders to finding technical instructions on site.',
    experience: 'Product Designer at DSSL · September 2023 to March 2026',
    // cv/fact-sheet.md, OS-POST-DSSL (owner 2026-12-07, confirmed 2026-12-11). No dates or full-time status.
    current: 'Now: freelance product design, including paid client projects, alongside my own projects.',
    principle: 'I start with the task and the system it depends on. For the Partner Portal rework, I put key specs, stock levels and quantity controls in the same row so buyers can compare equipment and prepare an order in one place.',
  },
  approach: { heading: 'Working with constraints' },
  contentsLabel: 'On this page',
  // Stage 14.3 (B10): the chapter label matches its heading, «Work authorization».
  chapterLabels: ['Constraints', 'Work authorization', 'Design to code', 'AI in practice'],
  profile: {
    headline: ['Research.', 'Design.', 'Build.'],
    cv: 'Download CV (PDF)',
    cvHref: '/cv.pdf',
  },
  evidence: {
    heading: 'From design to code',
    body: [
      'At DSSL I reviewed the substitution flow with my manager and frontend developers. The redesign shipped with an explicit buyer confirmation. In my own projects, I use browser prototypes to check how components behave across a workflow.',
    ],
  },
  catalogLink: 'See the Partner Portal catalog',
  portrait: {
    src: '/media/about/portrait.webp',
    srcMobile: '/media/about/portrait-mobile.webp',
    alt: `${NAME} — head-and-shoulders portrait against a plain background`,
  },
  // Stage 14.3 (B10, AB07): the target role in the CV's words (cv/resume-data.json, availability).
  contactLead: 'I’m interested in permanent Product Designer roles on product teams.',
  // Owner reconfirmed these facts on 2026-12-04; see ia/authorization-copy.md and cv/fact-sheet.md.
  authorization: {
    heading: 'Work authorization',
    body:
      'Russian citizen, currently based in Armenia (UTC+4). I’m open to relocation — visa sponsorship required. Until then I’m available for remote work, and I’m flexible about the contracting arrangement: happy to work through whatever setup your company uses. My afternoons overlap with the European morning — four to five hours of shared working time, more if the team is flexible.',
  },
  ai: {
    heading: 'AI in practice',
    body: [
      'I decide how the product should behave and use AI tools to help implement and test prototypes. In the Partner Portal rework, I chose to block direct purchase when the price could not be confirmed. The React and TypeScript demo enforces that rule in the catalog and keeps unpriced lines out of the cart subtotal.',
    ],
  },
};
