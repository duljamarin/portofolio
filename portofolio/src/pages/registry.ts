import type { ComponentType } from 'react';
import type { PageId } from '../pageContext';

/**
 * Page modules, loaded on demand in the browser so each page ships only its own
 * code. scripts/prerender.mjs reads PAGE_MODULES to add <link rel="modulepreload">
 * for the page's chunk, so hydration does not wait on a request waterfall.
 */
export const PAGE_MODULES: Record<PageId, string> = {
  home: 'src/pages/HomePage.tsx',
  freelance: 'src/pages/FreelancePage.tsx',
  mentoring: 'src/pages/MentoringPage.tsx',
  mentoringSq: 'src/pages/MentoringPage.tsx',
  interviewQuestions: 'src/pages/guides/InterviewQuestionsPage.tsx',
  interviewQuestionsEn: 'src/pages/guides/InterviewQuestionsEnPage.tsx',
  becomeProgrammer: 'src/pages/guides/BecomeProgrammerPage.tsx',
  becomeProgrammerEn: 'src/pages/guides/BecomeProgrammerEnPage.tsx',
  programmerSalary: 'src/pages/guides/ProgrammerSalaryPage.tsx',
  programmerSalaryEn: 'src/pages/guides/ProgrammerSalaryEnPage.tsx',
  developerRates: 'src/pages/guides/DeveloperRatesPage.tsx',
  transactional: 'src/pages/guides/TransactionalPage.tsx',
  ebooks: 'src/pages/guides/EbooksPage.tsx',
  book: 'src/pages/BookPage.tsx',
  notFound: 'src/pages/NotFoundPage.tsx',
};

export const loadPage: Record<PageId, () => Promise<{ default: ComponentType }>> = {
  home: () => import('./HomePage'),
  freelance: () => import('./FreelancePage'),
  mentoring: () => import('./MentoringPage'),
  mentoringSq: () => import('./MentoringPage'),
  interviewQuestions: () => import('./guides/InterviewQuestionsPage'),
  interviewQuestionsEn: () => import('./guides/InterviewQuestionsEnPage'),
  becomeProgrammer: () => import('./guides/BecomeProgrammerPage'),
  becomeProgrammerEn: () => import('./guides/BecomeProgrammerEnPage'),
  programmerSalary: () => import('./guides/ProgrammerSalaryPage'),
  programmerSalaryEn: () => import('./guides/ProgrammerSalaryEnPage'),
  developerRates: () => import('./guides/DeveloperRatesPage'),
  transactional: () => import('./guides/TransactionalPage'),
  ebooks: () => import('./guides/EbooksPage'),
  book: () => import('./BookPage'),
  notFound: () => import('./NotFoundPage'),
};
