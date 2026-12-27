// Server entry, used only at build time by scripts/prerender.mjs. Renders each
// page to HTML (waiting for the lazy below-the-fold chunk) and re-exports the
// SEO helpers the prerender and the SEO check need.
import React, { type ComponentType } from 'react';
import { prerender } from 'react-dom/static';
import App from './App';
import type { Lang } from './data/lang';
import type { PageId } from './pageContext';
import BookPage from './pages/BookPage';
import FreelancePage from './pages/FreelancePage';
import HomePage from './pages/HomePage';
import MentoringPage from './pages/MentoringPage';
import NotFoundPage from './pages/NotFoundPage';
import BecomeProgrammerEnPage from './pages/guides/BecomeProgrammerEnPage';
import BecomeProgrammerPage from './pages/guides/BecomeProgrammerPage';
import DeveloperRatesPage from './pages/guides/DeveloperRatesPage';
import EbooksPage from './pages/guides/EbooksPage';
import InterviewQuestionsEnPage from './pages/guides/InterviewQuestionsEnPage';
import InterviewQuestionsPage from './pages/guides/InterviewQuestionsPage';
import ProgrammerSalaryEnPage from './pages/guides/ProgrammerSalaryEnPage';
import ProgrammerSalaryPage from './pages/guides/ProgrammerSalaryPage';
import TransactionalPage from './pages/guides/TransactionalPage';

const PAGES: Record<PageId, ComponentType> = {
  home: HomePage,
  freelance: FreelancePage,
  mentoring: MentoringPage,
  mentoringSq: MentoringPage,
  interviewQuestions: InterviewQuestionsPage,
  interviewQuestionsEn: InterviewQuestionsEnPage,
  becomeProgrammer: BecomeProgrammerPage,
  becomeProgrammerEn: BecomeProgrammerEnPage,
  programmerSalary: ProgrammerSalaryPage,
  programmerSalaryEn: ProgrammerSalaryEnPage,
  developerRates: DeveloperRatesPage,
  transactional: TransactionalPage,
  ebooks: EbooksPage,
  book: BookPage,
  notFound: NotFoundPage,
};

/** Full HTML of one page's <div id="root"> contents. */
export async function renderPage(pageId: PageId, lang: Lang): Promise<string> {
  const Page = PAGES[pageId];
  const { prelude } = await prerender(
    <React.StrictMode>
      <App pageId={pageId} lang={lang}>
        <Page />
      </App>
    </React.StrictMode>
  );
  return new Response(prelude).text();
}

export const BUILD_DATE = __BUILD_DATE__;
export { PAGE_MODULES } from './pages/registry';
// Server-only module (never hot-reloaded), so re-exporting non-components is fine here.
// eslint-disable-next-line react-refresh/only-export-components
export * from './seo/site';
export { renderHead } from './seo/head';
export { sitemapXml, robotsTxt, webManifest } from './seo/files';
export { structuredData } from './seo/structuredData';
export { freelance } from './data/freelance';
export { mentoringCopy } from './data/mentoring';
