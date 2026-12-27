import { pathOf } from '../../seo/site';
import type { Guide } from './types';

const INSTAT_Q3 = 'https://ata.gov.al/2026/12/10/instat-paga-mesatare-bruto-arrin-ne-91-715-leke-rritje-101/';
const LEMON = 'https://lemon.io/rate-calculator/albania/';

/** English version of programmerSalary.ts: keep both in step. */
export const programmerSalaryEn: Guide = {
  routeId: 'programmerSalaryEn',
  h1: { before: 'Software developer ', highlight: 'salary', after: ' in Albania' },
  lede: 'The average gross salary in information and communication is 133,387 lekë per month, according to INSTAT for the third quarter of 2026. Here is what that number tells you, what it hides, and how contract work differs.',
  sections: [
    {
      id: 'official-data',
      heading: 'What the official data says',
      blocks: [
        {
          type: 'table',
          head: ['Average gross salary, Q3 2026', 'Lekë per month'],
          rows: [
            ['Finance and insurance', '164,316'],
            ['**Information and communication**', '**133,387**'],
            ['Professionals with higher education, all sectors', '119,604'],
            ['Average of the economy', '91,715'],
            ['Median of the economy', '74,010'],
          ],
        },
        { type: 'text', text: `Source: [INSTAT, through the Albanian Telegraphic Agency](${INSTAT_Q3}) (in Albanian), 10 December 2026.` },
        { type: 'text', text: 'So the sector pays about 45% more than the average of the economy. But its salaries grew 6.5% in a year, the slowest growth of all sectors.' },
      ],
    },
    {
      id: 'limits',
      heading: 'Why this is not exactly your salary',
      blocks: [
        { type: 'list', items: [
          '**The sector is not only developers.** It also includes telecoms, media, support and administration.',
          '**It is an average.** A few high salaries pull it up. In the whole economy, half of employees earn less than 74,010 lekë, although the average is 91,715.',
          '**It is gross.** You take home less, after contributions and income tax.',
          '**It does not separate junior from senior.** This INSTAT release does not give salaries by experience or technology.',
        ] },
        { type: 'text', text: 'You will find pages with an exact figure for a “junior Java developer in Tirana”. Always check how many people were asked. It is often fewer than twenty.' },
      ],
    },
    {
      id: 'contract',
      heading: 'Remote contract work',
      blocks: [
        { type: 'text', text: 'Some developers in Albania work as contractors for foreign companies. There the talk is about hourly rates:' },
        {
          type: 'table',
          head: ['Level', 'Median per hour'],
          rows: [
            ['Mid-level, 3 to 4 years', '$26'],
            ['Senior, 5 to 7 years', '$35'],
            ['Strong senior, 8+ years', '$37'],
          ],
        },
        { type: 'text', text: `Source: [Lemon.io](${LEMON}), Q3 2026, 83 active contracts in Albania. These developers passed the selection of one platform, and juniors are not included. Do not read it as the market average.` },
        { type: 'text', text: 'Do not multiply the rate by 160 hours to compare it with a salary. A contractor pays for contributions, taxes, equipment, holidays and sick days, and can have months without a project.' },
        { type: 'text', text: `A fairer calculation: count 10 working months a year instead of 12, subtract costs and taxes, then compare the yearly totals. Ask an accountant about the taxes, because the rules change. If you are the one hiring, see [developer rates in Albania](${pathOf('developerRates')}).` },
      ],
    },
    {
      id: 'what-raises-it',
      heading: 'What raises the salary',
      blocks: [
        { type: 'list', items: [
          '**Moving from mid-level to senior.** In the rates above that is about 35%. From senior to 8+ years it is only about 6%.',
          '**English.** It opens remote jobs, where both the competition and the pay are international.',
          '**Experience in one field,** such as banking, payments or e-commerce.',
          '**Responsibility.** Someone who takes a problem from the requirement to production is worth more than someone who only closes tickets.',
          '**Changing jobs.** Another offer in hand is the clearest argument in a salary talk.',
        ] },
      ],
    },
    {
      id: 'negotiate',
      heading: 'How to talk about salary in an interview',
      blocks: [
        { type: 'list', ordered: true, items: [
          'Ask for the range first: “What is the budget for this position?”',
          'Clarify at once whether the figure is **net or gross**.',
          'Give a range where even the lower end is acceptable to you.',
          'Ask about the whole package: 13th salary, insurance, training, remote work, overtime.',
          'Get the offer in writing before you resign from your current job.',
        ] },
      ],
    },
    {
      id: 'junior',
      heading: 'What if you are just starting?',
      blocks: [
        { type: 'text', text: 'For the first job, also compare what you will learn: who reviews your code, whether there are tests, how soon you touch a real system. A year with a good team changes your second offer.' },
        { type: 'text', text: `If you are starting from zero, read [how to become a programmer in Albania](${pathOf('becomeProgrammerEn')}). If you are preparing for interviews, see the [20 Java questions](${pathOf('interviewQuestionsEn')}).` },
      ],
    },
  ],
  next: {
    heading: 'Aiming for a better salary with Java?',
    text: 'We do a mock interview and you get in writing what is missing for the next level.',
    cta: { label: 'See the mentoring', href: pathOf('mentoring') },
  },
  related: [
    { routeId: 'developerRates', label: 'Software developer rates in Albania, for companies' },
    { routeId: 'becomeProgrammerEn', label: 'How to become a programmer in Albania' },
    { routeId: 'interviewQuestionsEn', label: 'Java interview questions, with answers' },
  ],
};
