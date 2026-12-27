import { pathOf } from '../../seo/site';
import type { Guide } from './types';

const LEMON = 'https://lemon.io/rate-calculator/albania/';
const QUBIT = 'https://qubit-labs.com/hire-dedicated-team-albania/';
const INSTAT_Q3 = 'https://ata.gov.al/2026/12/10/instat-paga-mesatare-bruto-arrin-ne-91-715-leke-rritje-101/';

export const developerRates: Guide = {
  routeId: 'developerRates',
  h1: { before: 'Software developer rates in ', highlight: 'Albania', after: '' },
  lede: 'Expect about $25 to $50 per hour for a mid-level or senior contractor in 2026. Here is where that range comes from, what moves it, and how to compare two quotes fairly.',
  sections: [
    {
      id: 'rates',
      heading: 'Hourly rates by seniority',
      blocks: [
        {
          type: 'table',
          head: ['Level', 'Median hourly rate', 'Full-time year (2,080 h)'],
          rows: [
            ['Mid-level, 3 to 4 years', '$26', 'about $54,000'],
            ['Senior, 5 to 7 years', '$35', 'about $73,000'],
            ['Strong senior, 8+ years', '$37', 'about $77,000'],
          ],
        },
        { type: 'text', text: `Source: [Lemon.io](${LEMON}), Q3 2026, 83 active contracts in Albania. These are the rates developers receive, not the price the client pays. The same source puts its worldwide senior median at $45, so Albania is about 22% lower.` },
        { type: 'text', text: `Agencies quote a similar range from the client side: [Qubit Labs](${QUBIT}) gives $25 to $50 per hour, depending on seniority and stack.` },
        { type: 'text', text: 'Read these numbers with care. Both companies sell developer hiring, and 83 contracts is a small sample. They are good enough for a budget, not for a negotiation down to the dollar. I am a contractor in Albania myself, so check my reading against the sources too.' },
      ],
    },
    {
      id: 'salary',
      heading: 'Local salaries are a different number',
      blocks: [
        { type: 'text', text: `The average gross salary in information and communication was **133,387 lekë per month** in the third quarter of 2026, against 91,715 lekë for the whole economy, according to [INSTAT figures reported by the Albanian Telegraphic Agency](${INSTAT_Q3}). It is the second best paid sector, after finance and insurance.` },
        { type: 'text', text: 'Two things to know before you use that figure. It covers everyone in the sector, including support and administration, not only developers. And it is an employee salary: a contractor pays for their own holidays, sick days, equipment, taxes and time between projects, so the hourly rate has to be higher.' },
      ],
    },
    {
      id: 'what-moves-it',
      heading: 'What moves the rate',
      blocks: [
        { type: 'list', items: [
          '**Seniority, up to a point.** In the data above, moving from mid-level to senior adds about 35%. Moving from senior to strong senior adds about 6%.',
          '**Domain experience.** Banking, payments and trading need people who have already worked with security rules, audits and failures in production.',
          '**Length of the contract.** A six-month contract usually gets a better rate than three weeks, because there is less unpaid time around it.',
          '**Scope.** A person who only takes tickets costs less than one who also designs the API, writes the tests and deploys.',
          '**Who is in the middle.** An agency adds its margin and gives you a replacement if someone leaves. Hiring directly is cheaper, and you do the screening.',
        ] },
      ],
    },
    {
      id: 'compare',
      heading: 'How to compare two quotes',
      blocks: [
        { type: 'text', text: 'The hourly rate alone tells you little. Compare the cost of the finished feature:' },
        {
          type: 'table',
          head: ['Example', 'Developer A', 'Developer B'],
          rows: [
            ['Rate', '$26 per hour', '$37 per hour'],
            ['Hours to finish', '120', '75'],
            ['Your team’s review and fixes, at $60', '20 hours', '8 hours'],
            ['Total', '**$4,320**', '**$3,255**'],
          ],
        },
        { type: 'text', text: 'The hours are an invented example, but the pattern is worth checking in a real trial. A small paid task of one or two days shows you more than a long interview.' },
      ],
    },
    {
      id: 'why-albania',
      heading: 'Beyond the price: working with a team in Albania',
      blocks: [
        { type: 'list', items: [
          '**Same working day as most of the EU.** Albania is on Central European Time, with the same summer time change.',
          '**Overlap with the US East Coast.** 15:00 in Tirana is 09:00 in New York for most of the year.',
          '**Not in the EU.** Albania is a candidate country. For personal data, agree on the GDPR transfer terms before you give access to production.',
          '**A small market.** There are fewer candidates than in Poland or Romania. For one or two good people that is fine. For a team of thirty, plan more time.',
        ] },
      ],
    },
    {
      id: 'checklist',
      heading: 'What to agree before the first day',
      blocks: [
        { type: 'list', ordered: true, items: [
          'Currency, payment terms and who pays transfer fees.',
          'Who owns the code, in writing, from the first commit.',
          'Working hours that must overlap with your team.',
          'Notice period on both sides.',
          'What “done” means: tests, review, documentation, deployment.',
          'Contractor or employee. Ask an accountant in your country about the risk of misclassification if the contract is long and full-time.',
        ] },
      ],
    },
  ],
  next: {
    heading: 'Need a Java developer in Albania?',
    text: 'I take remote B2B contracts for Spring Boot backends, with experience in banking, trading and SaaS. Send me a short description and I will tell you honestly if I am a fit.',
    cta: { label: 'See how I work', href: pathOf('freelance') },
  },
  related: [
    { routeId: 'freelance', label: 'Freelance Java developer in Albania' },
    { routeId: 'programmerSalary', label: 'Paga e programuesit në Shqipëri (in Albanian)' },
    { routeId: 'home', label: 'My projects and experience' },
  ],
};
