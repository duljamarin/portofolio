import React, { useRef } from 'react';
import { skillGroups } from '../data/skills';
import { useInViewAttr } from '../hooks/useInViewAttr';
import { TechIcon } from './TechIcon';

/** Two rows that drift in opposite directions: backend, then everything else. */
const ROWS = [
  skillGroups.filter((group) => group.id === 'backend').flatMap((group) => group.skills),
  skillGroups.filter((group) => group.id !== 'backend').flatMap((group) => group.skills),
];

const Row: React.FC<{ names: string[]; copy?: boolean }> = ({ names, copy }) => (
  <ul className="marquee-list" aria-hidden={copy || undefined} data-copy={copy || undefined}>
    {names.map((name) => (
      <li key={name}>
        <TechIcon name={name} />
        {name}
      </li>
    ))}
  </ul>
);

const TechMarquee: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useInViewAttr(ref);
  return (
    <section id="skills" className="marquee" ref={ref} aria-label="Technologies I work with">
      {ROWS.map((names, i) => (
        // The list is duplicated once so the -50% loop is seamless.
        <div className="marquee-track" data-reverse={i % 2 === 1 || undefined} key={i}>
          <Row names={names} />
          <Row names={names} copy />
        </div>
      ))}
    </section>
  );
};

export default TechMarquee;
