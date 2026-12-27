import { pathOf } from '../../seo/site';
import { formatMoney, mentoringPrices } from '../mentoring';
import type { Guide } from './types';

/** English version of becomeProgrammer.ts: keep both in step. */
export const becomeProgrammerEn: Guide = {
  routeId: 'becomeProgrammerEn',
  h1: { before: 'How to become a ', highlight: 'programmer', after: ' in Albania' },
  lede: 'A clear plan for anyone starting from zero: what to learn, in which order, what to build, and how to look for the first job in Albania, in Kosovo or remotely.',
  sections: [
    {
      id: 'short-answer',
      heading: 'The short answer',
      blocks: [
        { type: 'text', text: 'Pick **one** language, learn the basics, build two or three real projects, put them on GitHub, and start applying before you feel ready. With 10 to 15 hours a week, count on roughly 9 to 15 months until you are ready for your first interviews. This is my estimate, not a guarantee: it depends on your time, your background and the market.' },
      ],
    },
    {
      id: 'language',
      heading: 'Which language to choose',
      blocks: [
        {
          type: 'table',
          head: ['If you like', 'Start with', 'Why'],
          rows: [
            ['Websites and apps you can see', 'JavaScript, then React', 'You see the result in the browser at once'],
            ['Systems for banks and companies', 'Java, then Spring Boot', 'Widely used in large systems, and it teaches OOP well'],
            ['Data and artificial intelligence', 'Python', 'Simple syntax and many libraries'],
            ['Mobile apps', 'Kotlin or Swift', 'The main languages for Android and iOS'],
          ],
        },
        { type: 'text', text: 'I work with Java, so I am not fully neutral. But the first language matters less than it seems. Variables, conditions, loops and functions are nearly the same everywhere. The real mistake is changing language every month.' },
        { type: 'text', text: 'One practical tip: open the job ads in your city and count which technologies repeat. That list is worth more than any video.' },
      ],
    },
    {
      id: 'plan',
      heading: 'The plan step by step, with Java as the example',
      blocks: [
        { type: 'question', question: 'Months 1 and 2: the basics', answer: ['Variables, conditions, loops, methods, arrays. Install the JDK and IntelliJ IDEA and write code every day, even for 30 minutes. Your first program looks like this:'], code: 'void main() {\n    String name = "Arta";\n    int age = 20;\n\n    if (age >= 18) {\n        IO.println(name + " can apply.");\n    }\n}' },
        { type: 'text', text: 'This short form works from Java 25. Many courses still show the older form, with `public static void main(String[] args)`. Both do the same thing.' },
        { type: 'question', question: 'Months 3 and 4: OOP and collections', answer: ['Classes, objects, interfaces, `List`, `Map`, exceptions. Build a terminal application, such as an expense log. Start using Git now.'] },
        { type: 'question', question: 'Months 5 and 6: SQL and databases', answer: ['Tables, `SELECT`, `JOIN`, keys and indexes, with PostgreSQL. Almost every backend job asks for SQL, and many beginners neglect it.'] },
        { type: 'question', question: 'Months 7 to 9: Spring Boot', answer: ['A complete REST API: create, read, update, delete, with a database, user login and tests. This is the project you will show in interviews.'] },
        { type: 'question', question: 'From month 10: applications and interviews', answer: [`Keep building, but start applying. Prepare with these [20 Java interview questions](${pathOf('interviewQuestionsEn')}).`] },
      ],
    },
    {
      id: 'projects',
      heading: 'Projects worth having in a portfolio',
      blocks: [
        { type: 'text', text: 'One project that works is worth more than ten copied from videos. Choose something from your own life:' },
        { type: 'list', items: [
          'Bookings for a barber or a dental clinic, where two clients can never take the same slot.',
          'Expense tracking in lekë and euro, with the exchange rate from an API.',
          'Stock for a shop, with an alert when a product is running out.',
        ] },
        { type: 'text', text: 'Add a README that explains what the project does, how to run it, and which technical decision you would make differently today. Put it online so anyone can open it with one click.' },
      ],
    },
    {
      id: 'university-course',
      heading: 'University, a course or on your own?',
      blocks: [
        {
          type: 'table',
          head: ['Path', 'Advantage', 'Watch out'],
          rows: [
            ['University', 'Strong foundations and a degree, useful for some jobs and visas', 'It takes years, and you still have to build projects yourself'],
            ['Course or academy', 'Structure and deadlines', 'Ask who teaches, what you build and how many found work'],
            ['On your own', 'No cost, at your own pace', 'It takes discipline and someone to look at your code'],
          ],
        },
        { type: 'text', text: 'You can combine them. For a first job, you will usually be asked to explain your own code, whichever path you took.' },
        { type: 'text', text: 'To start for free: [dev.java](https://dev.java/learn/) from Oracle, the [University of Helsinki MOOC](https://java-programming.mooc.fi/) and the [official Spring guides](https://spring.io/guides).' },
      ],
    },
    {
      id: 'ai',
      heading: 'Is it still worth it, with AI?',
      blocks: [
        { type: 'text', text: 'Yes, but what is expected from a junior has changed. AI tools write simple code quickly. Someone has to understand it, check it, and answer for it when it breaks.' },
        { type: 'text', text: 'While you learn, use it as a teacher, not as a replacement. Ask it to explain an error, then write the fix yourself. If you cannot explain a line of your own project, that line will come up in the interview.' },
      ],
    },
    {
      id: 'first-job',
      heading: 'How to find the first job',
      blocks: [
        { type: 'list', ordered: true, items: [
          'A one-page CV: projects at the top, with links that open.',
          'A LinkedIn profile in English, with the technologies you use.',
          'Apply even when you meet only half of the requirements. Job ads describe the ideal candidate.',
          'Look for internships too, and ask about the length, the pay and who your mentor will be.',
          'After every interview, write down the questions you could not answer. That is your study list for next week.',
        ] },
        { type: 'text', text: `To know what to expect financially, read about [software developer salaries in Albania](${pathOf('programmerSalaryEn')}).` },
      ],
    },
  ],
  next: {
    heading: 'Not sure where to start?',
    text: `The first 1:1 training session is free. We talk about your goal and you get a study plan built for you. If you continue, an hour costs ${formatMoney(mentoringPrices.training.main)}. Sessions are online, in English or Albanian.`,
    cta: { label: 'Book the free session', href: `${pathOf('mentoring')}#book` },
  },
  related: [
    { routeId: 'interviewQuestionsEn', label: '20 Java interview questions, with answers' },
    { routeId: 'programmerSalaryEn', label: 'Software developer salary in Albania' },
    { routeId: 'mentoring', label: 'Java mentoring, one to one' },
  ],
};
