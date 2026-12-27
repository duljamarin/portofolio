import React from 'react';
import Footer from '../components/Footer';
import { InterviewScene } from '../components/InterviewScene';
import { MentorBook, MentorOffers } from '../components/Mentoring';
import { Quote } from '../components/Quote';
import { Glow } from '../components/fx/Glow';
import { LockIn } from '../components/fx/LockIn';
import { SplitReveal } from '../components/fx/SplitReveal';
import { CrossLinks, FaqList, PageHero, PageSection } from '../components/page/PageParts';
import { mentoringCopy } from '../data/mentoring';
import { menteeTestimonial } from '../data/testimonials';
import { usePage } from '../pageContext';
import { PERSON, guidesIn, pathOf } from '../seo/site';

const SCENE_LABEL = {
  en: 'Two chairs facing each other across an interview table',
  sq: 'Dy karrige përballë njëra-tjetrës në një tryezë interviste',
};

/** /mentoring/ (English) and /sq/mentorim-java/ (Albanian): same layout, copy from mentoring.ts. */
const MentoringPage: React.FC = () => {
  const { lang } = usePage();
  const copy = mentoringCopy[lang];
  const page = copy.page;
  const [mockOffer, trainingOffer] = copy.offers;
  const linkLang = lang === 'sq' ? 'en' : undefined;

  return (
    <>
      <PageHero
        routeId={lang === 'sq' ? 'mentoringSq' : 'mentoring'}
        title={page.h1(PERSON)}
        lede={page.lede}
        languageSwitch={page.languageSwitch}
        aside={
          <div>
            <div className="questions">
              {page.questions.map((question) => <p key={question}>{question}</p>)}
            </div>
            <InterviewScene label={SCENE_LABEL[lang]} left="#D8A22A" right="#F3F5F5" glass="#9FB0B6" glassLine="#080C10" />
            <div className="scene-floor" />
          </div>
        }
      >
        <a href={mockOffer.cta.href} className="btn btn-gold">{mockOffer.cta.label}</a>
        <a href={trainingOffer.cta.href} className="btn">{trainingOffer.cta.label}</a>
      </PageHero>

      <PageSection title={page.whoHeading} className="band">
        <div className="grid-3 section-body">
          {page.who.map((group) => (
            <LockIn key={group.title}>
              <h3 className="gold">{group.title}</h3>
              <p>{group.text}</p>
            </LockIn>
          ))}
        </div>
      </PageSection>

      <PageSection title={page.offersHeading} gold={1}>
        <MentorOffers lang={lang} />
        <div className="grid-2 section-body">
          <LockIn>
            <h3>{page.mockHeading}</h3>
            <p>{page.mockText}</p>
          </LockIn>
          <LockIn>
            <h3>{page.trainingHeading}</h3>
            <p>{page.trainingText}</p>
          </LockIn>
        </div>
      </PageSection>

      <PageSection id={copy.book.id} title={page.bookHeading} gold={0} className="gold-band">
        <MentorBook lang={lang} />
      </PageSection>

      <section className="glow-host">
        <Glow />
        <div className="wrap section mentor">
          <div>
            <SplitReveal text={[{ text: page.mentorHeading, className: 'gold' }]} />
            {page.mentorText(PERSON).map((paragraph) => <p key={paragraph} className="lede">{paragraph}</p>)}
            <Quote text={menteeTestimonial.pullQuote} highlight={menteeTestimonial.highlight} lang={linkLang}>
              <strong>{menteeTestimonial.name}</strong>, {page.quoteCite}
            </Quote>
            <CrossLinks
              links={[
                { href: pathOf('home'), label: page.links.home, hrefLang: linkLang },
                { href: pathOf('freelance'), label: page.links.freelance, hrefLang: linkLang },
              ]}
            />
          </div>
          <img src="/portrait.webp" srcSet="/portrait-766.webp 766w, /portrait.webp 1448w" sizes="(max-width: 820px) 100vw, 40vw" alt={PERSON.name} width={1448} height={1448} loading="lazy" decoding="async" className="mentor-photo" />
        </div>
      </section>

      <PageSection title={page.faqHeading} gold={1}>
        <FaqList items={page.faq} />
        <CrossLinks links={guidesIn(lang).filter((route) => route.id !== 'developerRates' && route.id !== 'ebooks').map((route) => ({ href: route.path, label: route.primary }))} />
      </PageSection>

      <Footer />
    </>
  );
};

export default MentoringPage;
