// Interface strings shared by every page (nav, footer, breadcrumbs), per language.

import type { Lang } from './lang';

export const ui: Record<
  Lang,
  {
    nav: { projects: string; books: string; freelance: string; mentoring: string; about: string; contact: string; cv: string };
    menu: string;
    breadcrumb: string;
    emailCopied: string;
    copyEmail: string;
  }
> = {
  en: {
    nav: { projects: 'Projects', books: 'Books', freelance: 'Freelance', mentoring: 'Mentoring', about: 'About', contact: 'Contact', cv: 'CV (PDF)' },
    menu: 'Menu',
    breadcrumb: 'Breadcrumb',
    emailCopied: 'Email copied',
    copyEmail: 'Copy email address',
  },
  sq: {
    nav: { projects: 'Projektet', books: 'Librat', freelance: 'Freelance', mentoring: 'Mentorim', about: 'Rreth meje', contact: 'Kontakt', cv: 'CV (PDF)' },
    menu: 'Menuja',
    breadcrumb: 'Vendndodhja në faqe',
    emailCopied: 'Email-i u kopjua',
    copyEmail: 'Kopjo adresën e email-it',
  },
};
