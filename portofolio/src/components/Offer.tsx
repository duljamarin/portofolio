import React from 'react';
import { services } from '../data/services';
import { pathOf } from '../seo/site';
import { LockIn } from './fx/LockIn';
import { SplitReveal } from './fx/SplitReveal';

/** The three services. Used by the home Offer section and the freelance page. */
export const OfferGrid: React.FC = () => (
  <div className="grid-3 section-body">
    {services.map((service) => (
      <LockIn key={service.id}>
        <h3 className="gold">{service.title}</h3>
        <p>{service.desc}</p>
      </LockIn>
    ))}
  </div>
);

const Offer: React.FC = () => (
  <section id="offer" className="wrap section">
    <SplitReveal className="narrow" text={[{ text: 'What I can take off your ' }, { text: 'team.', className: 'gold' }]} />
    <OfferGrid />
    <a href={pathOf('freelance')} className="link section-link">How remote B2B contracting with me works</a>
  </section>
);

export default Offer;
