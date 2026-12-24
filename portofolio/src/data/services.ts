// What I offer companies. The home Offer section and the freelance page render
// these; the freelance Service JSON-LD (serviceType) reads the titles.

export type ServiceOffer = { id: 'backend' | 'fullstack' | 'saas'; title: string; desc: string };

export const services: ServiceOffer[] = [
  {
    id: 'backend',
    title: 'Backend and APIs',
    desc: 'Java, Kotlin and Spring Boot. REST and GraphQL APIs, event-driven services with Kafka and RabbitMQ, and the data layer behind them.',
  },
  {
    id: 'fullstack',
    title: 'Full-stack features',
    desc: 'From the database schema to the React screen. I own the feature end to end: requirements, API design, tests and deployment.',
  },
  {
    id: 'saas',
    title: 'A whole SaaS',
    desc: 'Auth, billing, data model and deployment. I took my own subscription product from design to live, alone.',
  },
];
