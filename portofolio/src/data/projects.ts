// Portfolio projects. The home deck shows all of them; the freelance page shows the featured ones.
// Every image carries its intrinsic size so <img> gets width/height (no layout shift).

export type ProjectImage = { src: string; width: number; height: number };

export type Project = {
  name: string;
  /** Who the work was for. */
  role: string;
  /** Card heading in the deck. */
  title: string;
  description: string;
  /** Shorter text for the freelance page. */
  short?: string;
  /** Technology names; TechIcon.tsx maps each one to its logo. */
  tags: string[];
  /** Projects without a screenshot show these logos instead. */
  gallery?: ProjectImage[];
  logos?: string[];
  metrics?: { value: string; label: string }[];
  links: { label: string; url: string }[];
  type: 'main' | 'fullstack' | 'contractor';
  /** Shown under "Selected projects" on the freelance page. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'xBratAI',
    role: 'Contractor, ADUS Technologies',
    title: 'xBratAI: trading alerts in under a second',
    description:
      'For a day trader, a late signal is useless. I built the pipeline that detects signals across crypto, forex and futures and delivers them live. I also shipped Stripe billing, community chat and push notifications.',
    short:
      'Trading alerts in under a second, across crypto, forex and futures. 70+ tasks in 7 months, and about 40% fewer regressions after deployment.',
    tags: ['Java', 'Spring Boot', 'RabbitMQ', 'WebSockets', 'PostgreSQL', 'MongoDB', 'Stripe'],
    gallery: [{ src: '/xbrat-ai.webp', width: 960, height: 456 }],
    metrics: [
      { value: '10,000+', label: 'day traders' },
      { value: '-40%', label: 'regressions' },
      { value: '70+', label: 'tasks in 7 months' },
    ],
    links: [{ label: 'Open xbratai.com', url: 'https://xbratai.com/' }],
    type: 'contractor',
    featured: true,
  },
  {
    name: 'Personal Finance Tracker',
    role: 'My own product, built alone',
    title: 'Personal Finance Tracker: a live SaaS',
    description:
      "I did all of it: architecture, frontend, database, billing and deployment. The database itself keeps each user's data separate, and billing covers failed payments, plan limits and GDPR deletion. In English and Albanian.",
    short:
      'A live subscription SaaS: React 19, Supabase and PostgreSQL, with Paddle billing and 52 versioned migrations.',
    tags: ['React 19', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Paddle'],
    gallery: [
      { src: '/personal-finances-1.webp', width: 960, height: 600 },
      { src: '/personal-finances-2.webp', width: 960, height: 5189 },
    ],
    metrics: [
      { value: '28', label: 'security policies' },
      { value: '52', label: 'migrations' },
      { value: '16', label: 'database triggers' },
    ],
    links: [
      { label: 'Open the app', url: 'https://personal-finances.app/' },
      { label: 'Code on GitHub', url: 'https://github.com/duljamarin/personal-finance-tracker' },
    ],
    type: 'fullstack',
    featured: true,
  },
  {
    name: 'Tiger',
    role: 'Contractor, Candidatis',
    title: 'Tiger: a crawler that keeps job ads fresh',
    description:
      'It extracts and processes job ads for a platform that serves Austria and Germany. I was the sole backend engineer, I made the crawler faster, and I mentored a junior developer.',
    short:
      'A crawler that keeps job ads fresh for Austria and Germany. I was the sole backend engineer and cut its runtime by 30%.',
    tags: ['Java', 'Spring Boot', 'RabbitMQ', 'GraphQL', 'Docker'],
    gallery: [{ src: '/tiger-candidatis.webp', width: 947, height: 807 }],
    metrics: [{ value: '-30%', label: 'crawler runtime' }],
    links: [{ label: 'Open candidatis.net', url: 'https://www.candidatis.net/technologie.html' }],
    type: 'contractor',
    featured: true,
  },
  {
    name: 'Wikloud',
    role: 'Full-time, Sabanet',
    title: 'Wikloud: alarm control for PumaSecurity',
    description:
      'The microservice backend behind an app that monitors and controls alarm systems. I moved services from Java 11 to Java 17 and built a new one for third-party APIs.',
    short:
      'The Spring Cloud microservice backend behind an app that monitors and controls alarm systems for PumaSecurity.',
    tags: ['Java', 'Spring Boot', 'Spring Cloud', 'RabbitMQ', 'Docker'],
    gallery: [{ src: '/wikloud-pumasecurity.webp', width: 517, height: 787 }],
    metrics: [{ value: '8+', label: 'services moved to Java 17' }],
    links: [{ label: 'Open pumasecurity.it', url: 'https://www.pumasecurity.it/wellmakers/' }],
    type: 'main',
    featured: true,
  },
  {
    name: 'The Literary Heaven',
    role: 'Full-stack project',
    title: 'The Literary Heaven: an online bookstore',
    description: 'A full shop, from browsing to cart to checkout, with accounts and data on Supabase.',
    tags: ['React', 'Tailwind CSS', 'Supabase'],
    gallery: [{ src: '/the-literary-heaven-1.webp', width: 960, height: 392 }],
    links: [
      { label: 'Open the store', url: 'https://the-literary-heaven.netlify.app/' },
      { label: 'Code on GitHub', url: 'https://github.com/duljamarin/bookshop-ecommerce' },
    ],
    type: 'fullstack',
  },
  {
    name: 'ClearSight Clinic',
    role: 'Full-stack project',
    title: 'ClearSight: a website for an eye clinic',
    description: 'A responsive single-page site with clear sections, routing and a Supabase backend.',
    tags: ['React', 'Supabase'],
    gallery: [{ src: '/clearsight-1.webp', width: 960, height: 454 }],
    links: [{ label: 'Code on GitHub', url: 'https://github.com/duljamarin/eye-clinic-app' }],
    type: 'fullstack',
  },
  {
    name: 'Therapism',
    role: 'Personal project, backend',
    title: 'Therapism: a mental health platform',
    description:
      'A backend that connects a Spring Boot service to AI models through Spring AI, with PostgreSQL for the data.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring AI'],
    logos: ['Java', 'Spring Boot', 'PostgreSQL'],
    links: [{ label: 'Code on GitHub', url: 'https://github.com/duljamarin/Therapism' }],
    type: 'main',
  },
  {
    name: 'Quotes Social Network',
    role: 'Personal project, backend',
    title: 'Quotes: a small social network',
    description: 'Share a quote, comment on it, like it. Authentication, posts, comments and likes behind one API.',
    tags: ['Java', 'Spring Boot', 'Hibernate', 'REST'],
    logos: ['Java', 'Hibernate', 'Spring Boot'],
    links: [{ label: 'Code on GitHub', url: 'https://github.com/duljamarin/QuotesSocialNetworkBE' }],
    type: 'main',
  },
];
