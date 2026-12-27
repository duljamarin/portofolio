// SEO SOURCE OF TRUTH. Titles, descriptions, canonicals, hreflang, the sitemap,
// robots.txt, JSON-LD and nav links are all computed from this file. Facts about
// the person are read from src/data, never retyped here. Change SITE_URL, a
// keyword or a route here and a rebuild updates every derived value.

import { contact, profiles } from '../data/contact';
import { roles } from '../data/experience';
import { COUNTRY_SQ, type Lang } from '../data/lang';
import { formatMoney, mentoringPrices } from '../data/mentoring';

export const SITE_URL = 'https://marindulja.com'; // no trailing slash

/** Printed in the nav: the address without the protocol. */
export const SITE_NAME = SITE_URL.replace('https://', '');

export const PERSON = {
  name: 'Marin Dulja',
  city: 'Elbasan',
  countryCode: 'AL',
  countryName: 'Albania',
  email: contact.email,
  whatsapp: contact.whatsapp.href,
  linkedin: profiles.linkedin,
  github: profiles.github,
  /** Current role without the employment type: "Full-Stack Developer". */
  jobTitle: roles[0].role.split(',')[0],
};

export const TITLE_SUFFIX = ` | ${PERSON.name}`;
export const LIMITS = { titleMax: 60, descMin: 120, descMax: 160, minBodyTextChars: 1500 };

type OgImage = { path: string; width: number; height: number; alt: string };
/** Default social preview image (also the Person image in JSON-LD). */
export const OG_IMAGE: OgImage = { path: '/og-image.jpg', width: 1200, height: 630, alt: `Portrait of ${PERSON.name}` };

/** Where the freelance service is offered (JSON-LD areaServed). */
export const SERVICE_AREAS = { continents: ['Europe'], countries: ['United States'] };
/** Where the mentoring students are (JSON-LD areaServed). */
export const MENTORING_AREAS = ['Albania', 'Kosovo'];

export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', sq: 'sq_AL' };
export const countryNameIn = (lang: Lang) => (lang === 'sq' ? COUNTRY_SQ[PERSON.countryName] : PERSON.countryName);
/** First breadcrumb, in the page language. */
export const HOME_LABEL: Record<Lang, string> = { en: 'Home', sq: 'Kreu' };

const mock = mentoringPrices.mock;
const training = mentoringPrices.training;

type RouteConfig = {
  id: string;
  path: `/${string}`;
  lang: Lang;
  /** Short page name: nav, breadcrumbs, 404 links. */
  label: string;
  primary: string;
  secondary: readonly string[];
  intent: string;
  /** Middle part of the title; dropped first when the title is too long. */
  titleHook: string;
  description: string;
  /** Last real content change (YYYY-MM-DD): sitemap lastmod. Update it when the page copy changes. */
  updated: string;
  /** First publication date; set only on guides, which are marked up as articles. */
  published?: string;
  /** Social preview image of this page; the portrait when missing. */
  ogImage?: OgImage;
  /** Path of the same page in the other language (hreflang pair). */
  alternate?: string;
};

// One page owns each keyword. A keyword appears as `primary` on exactly one route.
export const ROUTES = [
  {
    id: 'home',
    path: '/',
    lang: 'en',
    label: 'Home',
    primary: 'Java Developer Albania',
    secondary: ['Full-Stack Developer Albania', 'Software Developer Albania'],
    intent: 'client looking for an experienced Java / Spring Boot / React engineer',
    titleHook: 'Spring Boot & React',
    description: `Java and full-stack developer in ${PERSON.city}, ${PERSON.countryName}. Spring Boot backends for fintech and banking, React frontends, remote B2B contracts and 1:1 Java mentoring.`,
    updated: '2026-12-27',
  },
  {
    id: 'freelance',
    path: '/freelance-java-developer-albania/',
    lang: 'en',
    label: 'Freelance Java Developer',
    primary: 'Freelance Java Developer Albania',
    secondary: ['Java Developers Albania', 'Freelancers Albania', 'Contractor Albania', 'Software Developers Albania'],
    intent: 'EU/US company hiring a remote B2B contractor from Albania',
    titleHook: 'Remote B2B',
    description: `Hire a freelance Java developer from ${PERSON.countryName} as a remote B2B contractor. Spring Boot, Kafka and React for fintech and banking teams in Europe and the US.`,
    updated: '2026-12-27',
  },
  {
    id: 'mentoring',
    path: '/mentoring/',
    lang: 'en',
    label: 'Java Mentoring',
    primary: 'Java Mentor Albania',
    secondary: ['Programming Mentor Albania', 'Java mock interview', 'Spring Boot training'],
    intent: 'student or junior developer looking for 1:1 Java mentoring',
    titleHook: 'Interview Prep & Lessons',
    description: `Java mentor in ${PERSON.countryName}: realistic mock interviews for ${formatMoney(mock.main)} and 1:1 Spring Boot training at ${formatMoney(training.main)} per hour. First training session free, 100% online.`,
    alternate: '/sq/mentorim-java/',
    updated: '2026-12-27',
  },
  {
    id: 'mentoringSq',
    path: '/sq/mentorim-java/',
    lang: 'sq',
    label: 'Mentorim Java',
    primary: 'Mentor Java në Shqipëri',
    secondary: ['kurs Java online', 'trajnim Spring Boot', 'intervistë pune Java'],
    intent: 'Albanian or Kosovo student searching in Albanian',
    titleHook: 'Intervista dhe kurs',
    description: `Mentor Java në Shqipëri për studentë dhe zhvillues junior: intervistë provë me ${formatMoney(mock.local)} dhe trajnim 1:1 në Java e Spring Boot, me seancën e parë falas.`,
    alternate: '/mentoring/',
    updated: '2026-12-27',
  },
  {
    id: 'book',
    path: '/sq/libri-eksperimenti/',
    lang: 'sq',
    label: 'Libri Eksperimenti',
    primary: 'Libër psikologjik në shqip',
    secondary: ['autor libri psikologjik', 'libra psikologjikë shqip', 'ebook psikologjik shqip', 'histori e vërtetë libër shqip'],
    intent: 'Albanian reader looking for a psychological book or its author',
    titleHook: 'Eksperimenti',
    description:
      'Eksperimenti nga Marin Dulja: libër psikologjik në shqip, një histori e vërtetë mbi mendjen njerëzore dhe perceptimin. Ebook në PDF dhe EPUB, 91 faqe.',
    ogImage: { path: '/og-eksperimenti.jpg', width: 1200, height: 630, alt: 'Kopertina e librit Eksperimenti nga Marin Dulja' },
    updated: '2026-12-27',
  },

  /* Guides: articles that answer a question people type into Google. */
  {
    id: 'interviewQuestions',
    path: '/sq/pyetje-interviste-java/',
    lang: 'sq',
    label: 'Pyetje interviste Java',
    primary: 'Pyetje interviste Java',
    secondary: ['intervistë pune programues', 'pyetje Spring Boot'],
    intent: 'Albanian speaker preparing for a Java technical interview',
    titleHook: 'me përgjigje',
    description:
      'Pyetje interviste Java me përgjigje në shqip: OOP, koleksione, përjashtime, threads, Spring Boot, JPA dhe SQL, me shembuj kodi dhe pyetjet që vijnë pas.',
    alternate: '/java-interview-questions/',
    updated: '2026-12-27',
    published: '2026-12-27',
  },
  {
    id: 'becomeProgrammer',
    path: '/sq/si-te-behesh-programues/',
    lang: 'sq',
    label: 'Si të bëhesh programues',
    primary: 'Si të bëhesh programues',
    secondary: ['mëso programim', 'mëso Java', 'kurs programimi'],
    intent: 'Albanian speaker starting from zero',
    titleHook: 'nga zero',
    description:
      'Si të bëhesh programues nga zero: cilën gjuhë të zgjedhësh, plani hap pas hapi, projektet për portofol, universitet apo kurs, dhe si të gjesh punën e parë.',
    alternate: '/how-to-become-a-programmer-in-albania/',
    updated: '2026-12-27',
    published: '2026-12-27',
  },
  {
    id: 'programmerSalary',
    path: '/sq/paga-e-programuesit-ne-shqiperi/',
    lang: 'sq',
    label: 'Paga e programuesit',
    primary: 'Paga e programuesit në Shqipëri',
    secondary: ['rroga e programuesit', 'paga IT Shqipëri'],
    intent: 'Albanian speaker comparing developer pay',
    titleHook: '2026',
    description:
      'Paga e programuesit në Shqipëri në 2026: të dhënat e INSTAT për sektorin, tarifat për orë me kontratë nga distanca, dhe çfarë e rrit pagën nga junior në senior.',
    alternate: '/software-developer-salary-albania/',
    updated: '2026-12-27',
    published: '2026-12-27',
  },
  {
    id: 'developerRates',
    path: '/software-developer-rates-albania/',
    lang: 'en',
    label: 'Developer Rates in Albania',
    primary: 'Software Developer Rates in Albania',
    secondary: ['cost to hire developers in Albania', 'nearshore Albania'],
    intent: 'company estimating the cost of hiring a developer in Albania',
    titleHook: '2026',
    description:
      'Software developer rates in Albania in 2026: hourly contract rates by seniority, official salary data, what moves the price, and how to compare quotes fairly.',
    updated: '2026-12-27',
    published: '2026-12-27',
  },
  {
    id: 'transactional',
    path: '/spring-transactional-not-working/',
    lang: 'en',
    label: 'Spring @Transactional Not Working',
    primary: 'Spring @Transactional Not Working',
    secondary: ['Transactional self invocation', 'Transactional not rolling back', 'Transactional private method'],
    intent: 'developer debugging a transaction that does not start or roll back',
    titleHook: '7 Causes',
    description:
      'Spring @Transactional not working? Seven causes with code and fixes: self-invocation, checked exceptions, swallowed errors, private methods, threads and more.',
    updated: '2026-12-27',
    published: '2026-12-27',
  },
  {
    id: 'interviewQuestionsEn',
    path: '/java-interview-questions/',
    lang: 'en',
    label: 'Java Interview Questions',
    primary: 'Java Interview Questions',
    secondary: ['Spring Boot interview questions', 'junior Java developer interview'],
    intent: 'developer preparing for a Java technical interview',
    titleHook: 'With Answers',
    description:
      '20 Java interview questions with short answers you can say out loud: OOP, collections, exceptions, threads, Spring Boot, JPA and SQL, with code and follow-ups.',
    alternate: '/sq/pyetje-interviste-java/',
    updated: '2026-12-27',
    published: '2026-12-27',
  },
  {
    id: 'becomeProgrammerEn',
    path: '/how-to-become-a-programmer-in-albania/',
    lang: 'en',
    label: 'How to Become a Programmer',
    primary: 'How to Become a Programmer in Albania',
    secondary: ['learn programming Albania', 'learn Java from zero'],
    intent: 'beginner in Albania or Kosovo starting from zero',
    titleHook: 'From Zero',
    description:
      'How to become a programmer in Albania from zero: which language to choose, a month by month plan, portfolio projects, university or course, and the first job.',
    alternate: '/sq/si-te-behesh-programues/',
    updated: '2026-12-27',
    published: '2026-12-27',
  },
  {
    id: 'programmerSalaryEn',
    path: '/software-developer-salary-albania/',
    lang: 'en',
    label: 'Developer Salary in Albania',
    primary: 'Software Developer Salary in Albania',
    secondary: ['programmer salary Albania', 'IT salary Albania'],
    intent: 'developer comparing pay in Albania',
    titleHook: '2026',
    description:
      'Software developer salary in Albania in 2026: official INSTAT data for the sector, hourly rates for remote contracts, and what raises pay from junior to senior.',
    alternate: '/sq/paga-e-programuesit-ne-shqiperi/',
    updated: '2026-12-27',
    published: '2026-12-27',
  },
  {
    id: 'ebooks',
    path: '/sq/ebook-shqip/',
    lang: 'sq',
    label: 'Ebook shqip',
    primary: 'Ebook shqip',
    secondary: ['libra shqip', 'libra shqip online', 'libra shqip falas', 'libra elektronikë shqip'],
    intent: 'Albanian reader looking for where to buy or read books in Albanian',
    titleHook: 'Libra shqip online',
    description:
      'Ebook shqip dhe libra shqip online: ku t’i blesh, cilat librari dërgojnë në të gjithë botën, klasikë falas dhe si t’i lexosh në telefon ose Kindle.',
    ogImage: { path: '/og-eksperimenti.jpg', width: 1200, height: 630, alt: 'Kopertina e librit Eksperimenti nga Marin Dulja' },
    updated: '2026-12-27',
    published: '2026-12-27',
  },
] as const satisfies readonly RouteConfig[];

export type Route = (typeof ROUTES)[number] & RouteConfig;
export type RouteId = Route['id'];

/* ============================================
   DERIVED VALUES
   ============================================ */
export const routeById = (id: RouteId): Route => ROUTES.find((route) => route.id === id) as Route;
export const pathOf = (id: RouteId) => routeById(id).path;

/** Absolute, self-referencing URL of a route. */
export const canonical = (route: Route) => `${SITE_URL}${route.path}`;

/** primary | hook | name, trimmed to LIMITS.titleMax: the hook goes first, the primary keyword never. */
export function title(route: Route): string {
  const candidates = [`${route.primary} | ${route.titleHook}${TITLE_SUFFIX}`, `${route.primary}${TITLE_SUFFIX}`, route.primary];
  const fit = candidates.find((candidate) => candidate.length <= LIMITS.titleMax);
  if (!fit) throw new Error(`Primary keyword "${route.primary}" is longer than ${LIMITS.titleMax} characters`);
  return fit;
}

export const description = (route: Route) => route.description;

/** Social preview image of a route. */
export const ogImageOf = (route: Route): OgImage => ('ogImage' in route && route.ogImage) || OG_IMAGE;

/** Publication dates of a guide; undefined for every other page. */
export function publishedOf(route: Route): { published: string; updated: string } | undefined {
  return 'published' in route && route.published ? { published: route.published, updated: route.updated } : undefined;
}

/** Every guide in a language, in ROUTES order. */
export const guidesIn = (lang: Lang) => (ROUTES as readonly Route[]).filter((route) => route.lang === lang && publishedOf(route));

/** The other-language version of a route, if it has one. */
export function alternateOf(route: Route): Route | undefined {
  if (!('alternate' in route)) return undefined;
  return ROUTES.find((candidate) => candidate.path === route.alternate) as Route | undefined;
}

/** hreflang links: the route, its alternate, and x-default on the English one. Empty without an alternate. */
export function hreflangLinks(route: Route): { hreflang: string; href: string }[] {
  const other = alternateOf(route);
  if (!other) return [];
  const pair = [route, other].sort((a, b) => a.lang.localeCompare(b.lang));
  const english = pair.find((candidate) => candidate.lang === 'en') ?? route;
  return [
    ...pair.map((candidate) => ({ hreflang: candidate.lang, href: canonical(candidate) })),
    { hreflang: 'x-default', href: canonical(english) },
  ];
}

/** Route for a browser pathname; "/mentoring", "/mentoring/" and "/mentoring/index.html" all match. */
export function findRoute(pathname: string): Route | undefined {
  let path = decodeURI(pathname).replace(/index\.html$/, '');
  if (!path.endsWith('/')) path += '/';
  return ROUTES.find((route) => route.path === path) as Route | undefined;
}

/** 404 page head values. */
export const NOT_FOUND = { title: `Page not found${TITLE_SUFFIX}`, lang: 'en' as Lang };

/** Web app manifest name and description. */
export const MANIFEST = {
  name: `${PERSON.name}, ${PERSON.jobTitle}`,
  shortName: PERSON.name,
  description: ROUTES[0].description,
};
