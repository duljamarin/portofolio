import React, { useEffect, useMemo, useRef, useState } from 'react';
import { projects, type Project } from '../data/projects';
import { scrollToTarget } from '../animations';
import { profiles } from '../data/contact';
import GalleryModal from './GalleryModal';
import { TechIcon, TechList } from './TechIcon';
import { CountUp } from './fx/CountUp';
import { Glow } from './fx/Glow';
import { SplitReveal } from './fx/SplitReveal';

/* STACK: SOURCE OF TRUTH. The card positions, the rail and the CSS all derive from these.
   --deck-top and --deck-peek in main.css are set from here. */
const CARD_MAX = 560; // px
const CARD_MIN = 470; // px
const TOP = 88;       // px, first card's sticky position, just under the nav
const PEEK = 26;      // px of each covered card that stays visible
const GAP = 48;       // px between cards in the scroll flow
const SCALE_STEP = 0.04;
const DIM_STEP = 0.3;
/** Same condition as the sticky rule in main.css. */
const DECK_QUERY = '(min-width: 1000px) and (prefers-reduced-motion: no-preference)';

const FILTERS: { key: 'all' | Project['type']; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'fullstack', label: 'Full-stack' },
  { key: 'contractor', label: 'Contract work' },
];
const byFilter = (key: (typeof FILTERS)[number]['key']) => projects.filter((p) => key === 'all' || p.type === key);
const pad2 = (n: number) => String(n).padStart(2, '0');

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['key']>('all');
  const [active, setActive] = useState(0);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const shown = useMemo(() => byFilter(filter), [filter]);

  // Each card shrinks and dims in step with the scroll as the next ones slide over it.
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const cards = Array.from(deck.children) as HTMLElement[];
      const stacked = window.matchMedia(DECK_QUERY).matches;
      const height = Math.min(CARD_MAX, Math.max(CARD_MIN, window.innerHeight - TOP - (cards.length - 1) * PEEK - GAP / 2));
      deck.style.setProperty('--card-h', `${height}px`);
      // 0..1: how far each card has travelled onto its place in the stack.
      const placed = cards.map((card, i) =>
        stacked ? Math.max(0, Math.min(1, 1 - (card.getBoundingClientRect().top - TOP - i * PEEK) / height)) : 0
      );
      let covered = 0;
      let front = 0;
      for (let i = cards.length - 1; i >= 0; i--) {
        cards[i].style.transform = covered ? `scale(${1 - SCALE_STEP * covered})` : '';
        cards[i].style.setProperty('--dim', String(Math.min(0.75, DIM_STEP * covered)));
        if (!front && placed[i] > 0.6) front = i;
        covered += placed[i];
      }
      // Only the card in front runs its light and float, so scrolling stays light.
      cards.forEach((card, i) => card.toggleAttribute('data-resting', stacked && i !== front));
      setActive(front);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [shown]);

  const chooseFilter = (key: typeof filter) => {
    setFilter(key);
    scrollToTarget('#projects');
  };

  return (
    <section id="projects" className="glow-host">
      <Glow />
      <div className="wrap section section-flush">
        <div className="section-bar">
          <SplitReveal text={[{ text: 'Work that runs in ' }, { text: 'production.', className: 'gold' }]} />
          <div className="btn-row" role="group" aria-label="Filter projects">
            {FILTERS.map(({ key, label }) => (
              <button key={key} type="button" className="chip" aria-pressed={filter === key} onClick={() => chooseFilter(key)}>
                {label} {byFilter(key).length}
              </button>
            ))}
          </div>
        </div>

        <div className="deck-layout">
          <div className="deck" ref={deckRef} style={{ '--deck-top': `${TOP}px`, '--deck-peek': `${PEEK}px`, '--deck-gap': `${GAP}px` } as React.CSSProperties}>
            {shown.map((project, i) => {
              const image = project.gallery?.[0];
              return (
                <article key={project.name} className="deck-card" style={{ '--i': i } as React.CSSProperties}>
                  <div className="deck-card-inner">
                    <div className="deck-media">
                      {image ? (
                        <button type="button" className="deck-float" onClick={() => setOpenProject(project)} aria-label={`Open screenshots of ${project.name}`}>
                          <img src={image.src} alt={`Screenshot of ${project.name}`} width={image.width} height={image.height} loading="lazy" decoding="async" />
                        </button>
                      ) : (
                        <div className="deck-float deck-logos" aria-hidden="true">
                          {project.logos?.map((name) => <TechIcon key={name} name={name} />)}
                        </div>
                      )}
                    </div>
                    <div className="deck-text">
                      <span className="deck-number" aria-hidden="true">{pad2(i + 1)}</span>
                      <p className="deck-role">{project.role}</p>
                      <h3>{project.title}</h3>
                      <p className="deck-desc">{project.description}</p>
                      {project.metrics && (
                        <div className="deck-metrics">
                          {project.metrics.map((metric) => (
                            <p key={metric.label}>
                              <CountUp value={metric.value} className="deck-metric" /> {metric.label}
                            </p>
                          ))}
                        </div>
                      )}
                      <TechList names={project.tags} className="tech-list-small" />
                      <div className="deck-links">
                        {project.links.map((link) => (
                          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="link">
                            {link.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="deck-rail" aria-hidden="true">
            <div>
              <span className="deck-rail-now">{active + 1}</span>
              <span className="deck-rail-all">of {shown.length}</span>
              {shown.map((project, i) => (
                <span key={project.name} className="deck-rail-tick" data-state={i < active ? 'done' : i === active ? 'now' : 'next'} />
              ))}
            </div>
          </div>
        </div>

        <a href={`${profiles.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn">
          All projects on GitHub
        </a>
      </div>

      {openProject?.gallery && (
        <GalleryModal images={openProject.gallery} title={openProject.name} isOpen onClose={() => setOpenProject(null)} />
      )}
    </section>
  );
};

export default Projects;
