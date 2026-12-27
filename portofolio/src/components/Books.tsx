import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { prefersReducedMotion } from '../animations';
import { book, guide, gumroadUrl } from '../data/publications';
import { pathOf } from '../seo/site';
import { InterviewScene } from './InterviewScene';
import { CountUp } from './fx/CountUp';
import { Glow } from './fx/Glow';

const REVIEW_MS = 5500;

const external = { target: '_blank', rel: 'noopener noreferrer' };

const subscribeNever = () => () => {};
/** True through the last day of the launch offer. The build date decides in the prerendered HTML. */
const useLaunchOffer = () =>
  useSyncExternalStore(
    subscribeNever,
    () => new Date().toISOString().slice(0, 10) <= guide.full.launch.lastDay,
    () => __BUILD_DATE__ <= guide.full.launch.lastDay
  );

const StarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1.6l3.2 6.8 7.4.9-5.5 5.1 1.5 7.3L12 18l-6.6 3.7 1.5-7.3L1.4 9.3l7.4-.9z" />
  </svg>
);

const ArrowIcon: React.FC<{ flip?: boolean }> = ({ flip }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
    <path d={flip ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'} />
  </svg>
);

const Guides: React.FC = () => {
  const { full, sample } = guide;
  const launch = useLaunchOffer();
  return (
    <>
      <div className="guide-top">
        <div className="wrap guide-top-inner">
          <div>
            <h2 id="books-heading">{guide.heading}</h2>
            <p>{guide.intro}</p>
          </div>
          <InterviewScene label="Two chairs facing each other across an interview table" left="#A32A22" right="#14181B" glass="#F3F5F5" glassLine="#14181B" />
        </div>
      </div>
      <div className="guide-shelf">
        <div className="wrap grid-2">
          <article className="guide-item">
            <img {...full.cover} loading="lazy" decoding="async" />
            <div>
              <h3>{full.title}</h3>
              <p>{full.text}</p>
              <p>
                {launch ? (
                  <>
                    <strong className="guide-price">{full.launch.price}</strong> <s>{full.price}</s> {full.launch.note}
                  </>
                ) : (
                  <strong className="guide-price">{full.price}</strong>
                )}
              </p>
              <a className="btn btn-ink" href={full.href} {...external}>{full.cta}</a>
            </div>
          </article>
          <article className="guide-item">
            <img {...sample.cover} loading="lazy" decoding="async" />
            <div>
              <h3>{sample.title}</h3>
              <p>{sample.text}</p>
              <p>
                <strong className="guide-price">{sample.price}</strong> {sample.note}
              </p>
              <a className="btn btn-outline-ink" href={sample.href} {...external}>{sample.cta}</a>
            </div>
          </article>
        </div>
      </div>
    </>
  );
};

const Eksperimenti: React.FC = () => {
  const { rating, reviews } = book;
  const [review, setReview] = useState(0);
  const held = useRef(false);
  const turn = (by: number) => setReview((i) => (i + by + reviews.length) % reviews.length);

  // Reviews change on their own, except while someone is reading one.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      if (!held.current && !document.hidden) setReview((i) => (i + 1) % reviews.length);
    }, REVIEW_MS);
    return () => window.clearInterval(id);
  }, [reviews.length]);

  const hold = (value: boolean) => () => {
    held.current = value;
  };

  return (
    <div className="book glow-host">
      <Glow />
      <div className="wrap book-inner">
        <div className="book-stage">
          <div className="book-3d">
            <span className="book-pages" aria-hidden="true" />
            <img {...book.cover} loading="lazy" decoding="async" />
          </div>
        </div>
        <div lang="sq">
          <h2>{book.title}</h2>
          <p className="book-text">{book.text}</p>
          <p className="link-row">
            <a href={pathOf('book')} className="link">Për librin dhe një fragment</a>
            <a href={pathOf('ebooks')} className="link">Ebook dhe libra shqip online</a>
          </p>
          <div className="book-rating">
            <CountUp value={rating.value} className="book-score" />
            <div>
              <div className="stars" role="img" aria-label={`${rating.stars} yje nga 5`}>
                {Array.from({ length: rating.stars }, (_, i) => <StarIcon key={i} />)}
              </div>
              <p>{rating.count} vlerësime në Gumroad, të gjitha me {rating.stars} yje</p>
            </div>
          </div>
          <div className="book-buy">
            <span className="book-price">{book.price}</span>
            <a className="btn btn-gold btn-large" href={book.href} {...external}>{book.cta}</a>
            <span lang="en">{book.note}</span>
          </div>
          <div onMouseEnter={hold(true)} onMouseLeave={hold(false)} onFocus={hold(true)} onBlur={hold(false)}>
            <div className="reviews">
              {reviews.map((text, i) => (
                <blockquote key={text} data-active={i === review || undefined}>“{text}”</blockquote>
              ))}
            </div>
            <div className="reviews-nav">
              <button type="button" className="round" aria-label="Vlerësimi i mëparshëm" onClick={() => turn(-1)}><ArrowIcon flip /></button>
              <button type="button" className="round" aria-label="Vlerësimi tjetër" onClick={() => turn(1)}><ArrowIcon /></button>
              <span>Blerës i verifikuar, {review + 1} nga {reviews.length}</span>
            </div>
          </div>
          <p lang="en">
            <a href={gumroadUrl} className="link" {...external}>Everything I publish, on Gumroad</a>
          </p>
        </div>
      </div>
    </div>
  );
};

const Books: React.FC = () => (
  <section id="books" aria-labelledby="books-heading">
    <Guides />
    <Eksperimenti />
  </section>
);

export default Books;
