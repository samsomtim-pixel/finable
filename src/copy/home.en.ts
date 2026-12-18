import type { HomeCopy } from './home';
import { bronnen } from './home.nl';

/** Dezelfde corporate namen en bronnen als NL: dit zijn feiten, geen copy. */
const proof = ['HEINEKEN', 'Philips', 'Ahold Delhaize', 'Shell', 'AkzoNobel', 'Bosch'];

export const en: HomeCopy = {
  meta: {
    title: 'Outsourced Finance Team in the Netherlands · Finable',
    description: 'Finance team for scale-ups and SMEs in the Netherlands. Outsource bookkeeping, month-end close, financial control and reporting for a fixed monthly fee.',
  },
  hero: {
    // De merkregel is in beide talen Engels en blijft identiek aan NL.
    eyebrowA: 'Outsourced finance that feels ',
    eyebrowB: 'in-house.',
    h1a: 'We run your finance.',
    h1b: 'Every month.',
    sub: 'We handle bookkeeping, month-end close, financial control and management reporting for growing companies in the Netherlands. You get one local point of contact and a fixed monthly fee.',
    start: 'Hand over one part of the work, add capacity to your existing team, or let us run your day-to-day finance.',
    cta: { href: '/en/book-a-call', label: 'Book a call' },
    secondary: { href: '/en/how-it-works', label: 'See how Finable works' },
    imgAlt: 'A video call with a spreadsheet on screen',
  },
  herken: {
    h2: 'Sound familiar?',
    aside: 'Three reasons companies come to us.',
    items: [
      { h3: 'Your finance role is still open.', p: 'Finding someone with the right mix of skills takes time.' },
      { h3: 'Finance depends on one person.', p: 'Work can pile up when that person is away.' },
      { h3: 'You’re relying on your gut.', p: 'Your numbers aren’t up to date when you need them.' },
    ],
  },
  // De Engelse navigatie verwijst al naar de kantorenpagina.
  kantoren: null,
  ervaring: { label: 'Experience of the team behind Finable' },
  functie: {
    label: 'The finance function',
    h2: 'Finable runs your day-to-day finance.',
    flow: ['Day-to-day finance', 'Month-end close', 'Financial control', 'Management reporting'],
    trio: ['One team.', 'One point of contact.', 'One fixed monthly fee.'],
  },
  verandert: {
    label: 'Finance is changing',
    h2: 'Large organisations have worked this way for years.',
    body: 'Large organisations have long divided their work across local teams, international specialists and their own dedicated service centres.',
    concl: 'Finable makes that way of working available to growing companies.',
    proof,
    bronnenLabel: 'View sources',
    bronnen,
    // Het kennisartikel bestaat alleen in het Nederlands; deze verwijzing komt terug zodra er een
    // Engelse versie is. Een link naar de Nederlandse tekst zou een Engelstalige bezoeker misleiden.
    read: null,
  },
  situatie: {
    h2: 'What fits your situation?',
    compare: { href: '/en/finance-hire', label: 'See the full comparison' },
    items: [
      { label: 'Hiring someone', p: 'An in-house colleague for a role you can clearly define.' },
      { label: 'Interim support', p: 'Extra help for a vacancy, busy period or project.' },
      { label: 'Asking your accountant', p: 'A partner who already knows your books and can help with year-end accounts.' },
      { label: 'Finable', p: 'A dedicated team to run the finance work you agree with us.', link: { href: '/en/finance-outsourcing', label: 'More about outsourcing finance' } },
    ],
  },
  case: {
    logoAlt: 'The Good Roll logo',
    label: 'Client case · The Good Roll',
    persoon: 'Sander de Klerk',
    quoteA: 'From sceptical to ',
    quoteB: '“I would recommend it to anyone.”',
    body: 'The Good Roll started by handing over its bookkeeping. As the team earned Sander’s trust, Finable took on more of the work. Today we handle almost all of The Good Roll’s day-to-day finance.',
    link: { href: '/en/cases/the-good-roll', label: 'Read the case' },
    fotoAlt: 'Sander de Klerk of The Good Roll',
  },
  zekerheden: {
    h2: 'What you can count on',
    aside: 'A partnership that grows with you.',
    items: [
      { label: 'A dedicated team', p: 'A team that gets to know your business, processes and systems.' },
      { label: 'One point of contact', p: 'One person in the Netherlands who knows your business and talks through what the numbers show.' },
      { label: 'Built-in checks', p: 'Checks and reviews are part of how we work.' },
      { label: 'A fixed monthly fee', p: 'We agree on the work and the fee before we start.' },
    ],
  },
  faq: {
    label: 'Frequently asked questions',
    items: [
      { q: 'What kind of companies is Finable for?', a: 'We work with growing businesses in the Netherlands, including startups, scale-ups and SMEs. Common reasons to call are a growing backlog, limited time for month-end close or reporting, and finance work that depends on one person.' },
      { q: 'What finance work can Finable take over?', a: 'We can handle bookkeeping, invoicing, accounts payable and receivable, month-end close, financial control and management reporting. Start with one part or ask us to run most of your day-to-day finance. We agree who does what before we start.' },
      { q: 'Can we keep our bookkeeper or accountant?', a: 'Yes. Your accountant can stay involved in annual accounts, tax and other specialist work. We agree with you which parts Finable handles and how we work with the people you already rely on.' },
      { q: 'How do you set the monthly fee?', a: 'We look at the work you want to hand over, the volume of transactions and the complexity of closing and reporting. Based on that, we prepare an estimate for a fixed monthly fee.' },
    ],
    alle: { href: '/en/how-it-works', label: 'See all frequently asked questions' },
  },
  eind: {
    label: 'A personal introduction',
    timAlt: 'Tim Samsom, founder of Finable',
    h2: 'Could Finable help your business?',
    p: 'Book a 30-minute call with Tim to talk through how your finance works today and where you could use help.',
    cta: { href: '/en/book-a-call', label: 'Book a call' },
    timNaam: 'Tim Samsom',
    timRol: 'Founder, Finable',
  },
};
