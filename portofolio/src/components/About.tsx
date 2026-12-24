import React from 'react';
import { foreignCountriesText } from '../data/experience';
import { certifications, education, university } from '../data/education';
import { joinList } from '../data/lang';
import { testimonials } from '../data/testimonials';
import { PERSON } from '../seo/site';
import { Quote } from './Quote';
import { LockIn } from './fx/LockIn';
import { SplitReveal } from './fx/SplitReveal';

const principles = [
  { title: 'Ship, then refine', desc: 'Working code in production beats perfect code on a branch.' },
  { title: 'Boring tech wins', desc: 'I reach for proven tools first. Novelty has to earn its place.' },
  { title: 'Write it for the next dev', desc: 'Code is read more than it is written.' },
  { title: 'Measure before you optimize', desc: 'I profile first. Real numbers pick the right fight.' },
];

const About: React.FC = () => (
  <>
    <section id="about" className="wrap section grid-2">
      <div>
        <SplitReveal text={[{ text: 'I started writing Java in college and ' }, { text: 'never stopped.', className: 'gold' }]} />
        <p className="lede">
          I have shipped banking platforms, built trading systems, made a web crawler 30% faster, and designed, built and run a
          subscription SaaS alone. I work from {PERSON.city}, and I have worked remotely for companies in{' '}
          {foreignCountriesText(PERSON.countryName, 'en')}.
        </p>
      </div>
      <div className="stack">
        {principles.map((principle) => (
          <LockIn key={principle.title}>
            <h3 className="gold">{principle.title}</h3>
            <p>{principle.desc}</p>
          </LockIn>
        ))}
      </div>
    </section>

    <section id="testimonials" className="wrap section section-flush grid-2" aria-label="Recommendations">
      {testimonials.map((t) => (
        <Quote key={t.name} text={t.pullQuote} highlight={t.highlight}>
          <strong>{t.name}</strong>, {t.role}. {t.relation}
        </Quote>
      ))}
    </section>

    <section id="education" className="wrap section section-flush">
      <SplitReveal className="title-small" text={[{ text: 'Checked by someone ' }, { text: 'else.', className: 'gold' }]} />
      <div className="grid-3 section-body">
        {certifications.map((cert) => (
          <LockIn key={cert.title} className="cert">
            <img src={cert.image} alt={cert.alt} width={cert.width} height={cert.height} loading="lazy" decoding="async" />
            <h3>{cert.code ? `${cert.title} (${cert.code})` : cert.title}</h3>
            {cert.meta && <p>{cert.meta}</p>}
            {cert.verifyUrl && (
              <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="link">Verify at {cert.issuer}</a>
            )}
          </LockIn>
        ))}
      </div>
      <p className="degrees">
        {joinList(education.map((e) => `${e.degree} (${e.period})`), 'en')},{' '}
        <a href={university.url} target="_blank" rel="noopener noreferrer" className="link">{university.name}</a>.
      </p>
    </section>
  </>
);

export default About;
