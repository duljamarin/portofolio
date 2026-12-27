import React from 'react';
import Footer from '../components/Footer';
import { CrossLinks, FaqList, PageHero, PageSection } from '../components/page/PageParts';
import { bookPage } from '../data/bookPage';
import { book } from '../data/publications';
import { pathOf } from '../seo/site';

const external = { target: '_blank', rel: 'noopener noreferrer' };

/** /sq/libri-eksperimenti/: the book, for readers searching in Albanian. */
const BookPage: React.FC = () => (
  <>
    <main>
      <div className="book-page-top">
        <PageHero
          routeId="book"
          title={bookPage.h1}
          titleClassName="page-title-guide"
          lede={bookPage.lede}
          aside={
            <div className="book-stage">
              <div className="book-3d">
                <span className="book-pages" aria-hidden="true" />
                <img {...book.cover} fetchPriority="high" decoding="async" />
              </div>
            </div>
          }
        >
          <a href={book.href} className="btn btn-gold btn-large" {...external}>{book.cta}, {book.price}</a>
          <a href="#fragment" className="btn btn-large">Lexo një fragment</a>
        </PageHero>
      </div>

      <PageSection title={bookPage.aboutHeading}>
        {bookPage.about.map((paragraph) => <p key={paragraph} className="lede">{paragraph}</p>)}
      </PageSection>

      <PageSection title={bookPage.readersHeading} className="band">
        <div className="grid-3 section-body">
          {bookPage.readers.map((reader) => (
            <div key={reader.title}>
              <h3 className="gold">{reader.title}</h3>
              <p>{reader.text}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection id="fragment" title={bookPage.excerptHeading}>
        <blockquote className="book-excerpt">
          {bookPage.excerpt.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <footer>{bookPage.excerptSource}</footer>
        </blockquote>
      </PageSection>

      <PageSection title={bookPage.reviewsHeading} className="band">
        <p className="lede">{bookPage.reviewsNote}</p>
        <div className="grid-2 section-body">
          {book.reviews.map((review) => <blockquote key={review} className="book-review">“{review}”</blockquote>)}
        </div>
      </PageSection>

      <PageSection title={bookPage.authorHeading} gold={-2}>
        {bookPage.author.map((paragraph) => <p key={paragraph} className="lede">{paragraph}</p>)}
        <CrossLinks links={[{ href: pathOf('home'), label: bookPage.authorLink, hrefLang: 'en' }, { href: pathOf('ebooks'), label: 'Ku të gjesh ebook dhe libra të tjerë në shqip' }]} />
      </PageSection>

      <PageSection title={bookPage.faqHeading} className="band">
        <FaqList items={bookPage.faq} />
        <div className="btn-row section-link">
          <a href={book.href} className="btn btn-gold btn-large" {...external}>{book.cta}, {book.price}</a>
        </div>
      </PageSection>
    </main>
    <Footer />
  </>
);

export default BookPage;
