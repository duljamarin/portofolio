import React from 'react';
import type { IconType } from 'react-icons';
import { FaBolt, FaCode, FaCreditCard, FaCubes, FaDatabase, FaExchangeAlt } from 'react-icons/fa';
import {
  SiApachekafka,
  SiDocker,
  SiGraphql,
  SiHibernate,
  SiJunit5,
  SiKotlin,
  SiMongodb,
  SiOpenjdk,
  SiPostgresql,
  SiRabbitmq,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { TbBrandAzure } from 'react-icons/tb';
import { useHydrated } from '../hooks/useHydrated';

const ICONS: Record<string, IconType> = {
  Java: SiOpenjdk,
  Kotlin: SiKotlin,
  'Spring Boot': SiSpringboot,
  'Spring Cloud': SiSpring,
  'Spring Security': SiSpring,
  'Spring Data JPA': SiSpring,
  'Spring AI': SiSpring,
  Hibernate: SiHibernate,
  REST: FaCode,
  GraphQL: SiGraphql,
  Microservices: FaCubes,
  'Event-driven': FaBolt,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  'SQL Server': FaDatabase,
  RabbitMQ: SiRabbitmq,
  Kafka: SiApachekafka,
  WebSockets: FaExchangeAlt,
  'WebSocket and STOMP': FaExchangeAlt,
  React: SiReact,
  'React 19': SiReact,
  TypeScript: SiTypescript,
  'Tailwind CSS': SiTailwindcss,
  Supabase: SiSupabase,
  Docker: SiDocker,
  Azure: TbBrandAzure,
  'JUnit 5': SiJunit5,
  Stripe: SiStripe,
  Paddle: FaCreditCard,
};

/**
 * Technology logo. Logos are decorative and their paths are heavy, so the prerendered
 * HTML carries a same-size placeholder and the logo arrives with hydration.
 */
export const TechIcon: React.FC<{ name: string }> = ({ name }) => {
  const hydrated = useHydrated();
  const Icon = ICONS[name] ?? FaCode;
  return hydrated ? <Icon className="tech-icon" aria-hidden="true" /> : <span className="tech-icon" aria-hidden="true" />;
};

export const TechList: React.FC<{ names: string[]; className?: string }> = ({ names, className = '' }) => (
  <ul className={`tech-list ${className}`}>
    {names.map((name) => (
      <li key={name}>
        <TechIcon name={name} />
        {name}
      </li>
    ))}
  </ul>
);
