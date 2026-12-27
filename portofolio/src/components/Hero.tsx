import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../animations';
import { companyName, experienceYearsLabel, roles } from '../data/experience';
import { joinList } from '../data/lang';
import { PERSON } from '../seo/site';

const [FIRST_NAME, ...LAST_NAME] = PERSON.name.split(' ');

/** The last word of the statement changes. Add, remove or reorder freely (three fit the CSS cycle). */
const FIELDS = ['banking.', 'trading.', 'SaaS products.'];

const PREVIOUSLY = joinList(roles.map(companyName).filter((name) => name !== 'Independent'), 'en');

const DEPTH = 22; // px the portrait drifts against the pointer
const LERP = 0.1;

const Hero: React.FC = () => {
  const portraitRef = useRef<HTMLImageElement>(null);

  // The portrait drifts a little against the pointer. The loop stops once it has settled.
  useEffect(() => {
    const portrait = portraitRef.current;
    if (!portrait || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (min-width: 821px)').matches) return;
    let target = 0;
    let x = 0;
    let frame = 0;
    const step = () => {
      x += (target - x) * LERP;
      portrait.style.transform = `translate3d(${x}px, 0, 0)`;
      frame = Math.abs(target - x) > 0.1 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (window.scrollY > window.innerHeight) return;
      target = (0.5 - event.clientX / window.innerWidth) * DEPTH;
      if (!frame) frame = requestAnimationFrame(step);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <section id="hero" className="hero">
        {/* One h1. Spaces between the spans keep the words apart for crawlers and screen readers. */}
        <h1>
          <span className="hero-name hero-name-first">{FIRST_NAME}</span>{' '}
          <span className="hero-name hero-name-last">{LAST_NAME.join(' ')}</span>{' '}
          <span className="hero-role">Java Developer, {PERSON.countryName}</span>
        </h1>
        {/* Starts visible: the portrait is a largest-paint candidate and must not wait for JS. */}
        <img
          ref={portraitRef}
          className="hero-portrait"
          src="/portrait.webp"
          srcSet="/portrait-766.webp 766w, /portrait.webp 1448w"
          sizes="(max-width: 820px) 112vw, min(44vw, 634px)"
          alt={`${PERSON.name}, arms crossed, in a red hoodie with the Albanian eagle`}
          width={1448}
          height={1448}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-left">
          <p className="hero-statement">
            Java and Spring Boot backends for{' '}
            <span className="hero-rotator">
              {FIELDS.map((field) => (
                <React.Fragment key={field}>
                  <span>{field}</span>{' '}
                </React.Fragment>
              ))}
            </span>
          </p>
          <div className="btn-row">
            <a href="#contact" className="btn btn-gold">Hire me</a>
            <a href="#projects" className="btn">See my work</a>
          </div>
        </div>
        <p className="hero-right">
          I am a Java developer in {PERSON.city}, {PERSON.countryName}, with {experienceYearsLabel()} years in production. I
          worked on a banking platform with <strong className="gold">240+ microservices</strong>, and I built the alerts that{' '}
          <strong className="gold">10,000+ day traders</strong> receive in under a second.
        </p>
      </section>
      <div className="previously">
        <p className="wrap">Previously at {PREVIOUSLY}. Open to remote B2B contracts.</p>
      </div>
    </>
  );
};

export default Hero;
