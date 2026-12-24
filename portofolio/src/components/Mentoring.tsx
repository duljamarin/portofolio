import React from 'react';
import type { IconType } from 'react-icons';
import { FaEnvelope, FaGraduationCap, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import type { Lang } from '../data/lang';
import { LESSONS_FOR_CREDIT, MOCK_MINUTES, mentoringCopy, priceLines, type Offer } from '../data/mentoring';
import { pathOf } from '../seo/site';
import { TechList } from './TechIcon';
import { LockIn } from './fx/LockIn';
import { SplitReveal } from './fx/SplitReveal';

const CHANNEL_ICON: Record<string, IconType> = {
  Email: FaEnvelope,
  LinkedIn: FaLinkedin,
  Superprof: FaGraduationCap,
  WhatsApp: FaWhatsapp,
};

const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
    <path d="M3 13l6 6L21 5" />
  </svg>
);

const OfferCard: React.FC<{ offer: Offer; lang: Lang }> = ({ offer, lang }) => {
  const price = priceLines(offer.id, lang);
  return (
    <LockIn as="article" className="ring-card">
      <div className="ring-card-inner">
        <p className="offer-label">{offer.label}</p>
        <h3>{offer.title}</h3>
        <p>
          <strong className="offer-price">{price.big}</strong>
          <span className="offer-price-local">{price.small}</span>
        </p>
        {offer.bullets && (
          <ul className="checks">
            {offer.bullets.map((bullet) => (
              <li key={bullet}><CheckIcon /><span>{bullet}</span></li>
            ))}
          </ul>
        )}
        {offer.text && <p>{offer.text}</p>}
        {offer.topics && (
          <>
            <TechList names={offer.topics.logos} />
            <p><strong>{offer.topics.more}</strong></p>
          </>
        )}
        <a href={offer.cta.href} className={`btn${offer.featured ? ' btn-gold' : ''}`}>{offer.cta.label}</a>
      </div>
    </LockIn>
  );
};

/** The two offers (mock interview, 1:1 training). Prices come from mentoring.ts. */
export const MentorOffers: React.FC<{ lang: Lang }> = ({ lang }) => (
  <div className="grid-2 section-body offers">
    {mentoringCopy[lang].offers.map((offer) => <OfferCard key={offer.id} offer={offer} lang={lang} />)}
  </div>
);

export const MentorBook: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { book, steps } = mentoringCopy[lang];
  return (
    <>
      <ol className="grid-3 section-body book-steps">
        {steps.map((step, i) => (
          <LockIn as="li" key={step.title}>
            <span className="book-step-number" aria-hidden="true">{i + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </LockIn>
        ))}
      </ol>
      <h3 className="book-channels-heading">{book.heading}</h3>
      <div className="btn-row">
        {book.channels.map((channel) => {
          const Icon = CHANNEL_ICON[channel.name];
          return (
            <a key={channel.name} href={channel.href} className="btn btn-ink" {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              {Icon && <Icon aria-hidden="true" />}
              {channel.name}
            </a>
          );
        })}
      </div>
    </>
  );
};

/** Home page section, in English. The full details live on /mentoring/ and /sq/mentorim-java/. */
const Mentoring: React.FC = () => {
  const mock = priceLines('mock', 'en');
  const training = priceLines('training', 'en');
  const bookHref = `${pathOf('mentoring')}#${mentoringCopy.en.book.id}`;
  return (
    <section id="mentoring" className="band">
      <div className="wrap section">
        <SplitReveal className="narrow" text={[{ text: 'Practice the interview before the ' }, { text: 'interview.', className: 'gold' }]} />
        <p className="lede">
          One to one, 100% online, in Albanian or English. For students and junior developers getting ready for their first Java role.
        </p>
        <div className="grid-2 section-body mentoring-offers">
          <LockIn>
            <h3>Mock interview, {MOCK_MINUTES} min</h3>
            <p><strong className="gold">{mock.big}</strong> {mock.small}</p>
            <p>
              A realistic Java and Spring Boot technical interview. You get a written summary of your strengths and gaps. If you
              continue with {LESSONS_FOR_CREDIT}+ lessons, the price is credited back.
            </p>
            <a href={bookHref} className="btn btn-gold">Book a mock interview</a>
          </LockIn>
          <LockIn>
            <h3>1:1 training</h3>
            <p><strong className="gold">{training.big}</strong> {training.small}, first session free</p>
            <p>
              Java, OOP, Spring Boot, SQL, Hibernate and the basics of microservices. The free session covers your goals and ends
              with a study plan built for you.
            </p>
            <a href={bookHref} className="btn">Book the free session</a>
          </LockIn>
        </div>
        <p className="link-row">
          <a href={pathOf('mentoring')} className="link">Session format, prices and FAQ</a>
          <a href={pathOf('mentoringSq')} className="link" hrefLang="sq" lang="sq">Mentorim Java në shqip</a>
        </p>
      </div>
    </section>
  );
};

export default Mentoring;
