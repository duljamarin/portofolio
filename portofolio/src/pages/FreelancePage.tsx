import React from 'react';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { LiveClock } from '../components/LiveClock';
import { OfferGrid } from '../components/Offer';
import { TechList } from '../components/TechIcon';
import { CountUp } from '../components/fx/CountUp';
import { LockIn } from '../components/fx/LockIn';
import { CrossLinks, FaqList, PageHero, PageSection } from '../components/page/PageParts';
import { contact, emailHref } from '../data/contact';
import { certifications } from '../data/education';
import { freelance } from '../data/freelance';
import { projects } from '../data/projects';
import { skillGroups } from '../data/skills';
import { PERSON, pathOf } from '../seo/site';

const featuredProjects = projects.filter((project) => project.featured);
const external = { target: '_blank', rel: 'noopener noreferrer' };

const FreelancePage: React.FC = () => (
  <>
    <PageHero
      routeId="freelance"
      title={freelance.h1(PERSON)}
      titleClassName="page-title-long"
      lede={freelance.lede(PERSON)}
      aside={<LiveClock />}
    >
      <a href={emailHref} className="btn btn-gold" {...external}>{contact.ctaLabel}</a>
      <a href={contact.whatsapp.href} className="btn" {...external}>{contact.whatsapp.label}</a>
    </PageHero>

    <PageSection title={freelance.servicesHeading} className="band">
      <p className="lede">{freelance.servicesIntro}</p>
      <OfferGrid />
    </PageSection>

    <PageSection title={freelance.domainsHeading} gold={1}>
      <div className="grid-3 section-body">
        {freelance.domains.map((domain) => (
          <LockIn key={domain.title} as="article">
            <p className="big-stat">
              <CountUp value={domain.stat.value} className="big-stat-value" /> <strong>{domain.stat.label}</strong>
            </p>
            <h3>{domain.title}</h3>
            <p>{domain.text}</p>
          </LockIn>
        ))}
      </div>
    </PageSection>

    <PageSection title={freelance.projectsHeading} className="flush">
      <div className="grid-2 section-body project-grid">
        {featuredProjects.map((project) => {
          const image = project.gallery?.[0];
          return (
            <LockIn key={project.name} as="article">
              {image && (
                <div className="project-shot">
                  <img src={image.src} alt={`Screenshot of ${project.name}`} width={image.width} height={image.height} loading="lazy" decoding="async" />
                </div>
              )}
              <p className="deck-role">{project.role}</p>
              <h3>{project.name}</h3>
              <p>{project.short ?? project.description}</p>
              <p className="link-row">
                {project.links.map((link) => (
                  <a key={link.url} href={link.url} className="link" {...external}>{link.label}</a>
                ))}
              </p>
            </LockIn>
          );
        })}
      </div>
    </PageSection>

    <PageSection title={freelance.stackHeading} gold={1} className="band">
      <p className="lede">{freelance.stackIntro}</p>
      <div className="stack section-body">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <h3>{group.label}</h3>
            <TechList names={group.skills} />
          </div>
        ))}
        <div>
          <h3>{freelance.certificationsLabel}</h3>
          <ul className="plain-list">
            {certifications.map((cert) => {
              const name = cert.code ? `${cert.title} (${cert.code})` : cert.title;
              return <li key={cert.title}>{cert.verifyUrl ? <a href={cert.verifyUrl} className="link" {...external}>{name}</a> : name}</li>;
            })}
          </ul>
        </div>
      </div>
    </PageSection>

    <PageSection title={freelance.termsHeading} gold={-3}>
      <dl className="terms section-body">
        {freelance.terms.map((item) => (
          <div key={item.term}>
            <dt>{item.term}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </PageSection>

    <PageSection title={freelance.faqHeading} gold={1} className="flush">
      <FaqList items={freelance.faq} />
      <CrossLinks
        links={[
          { href: pathOf('developerRates'), label: freelance.links.rates },
          { href: pathOf('mentoring'), label: freelance.links.mentoring },
          { href: pathOf('home'), label: freelance.links.home },
        ]}
      />
    </PageSection>

    <Contact />
    <Footer />
  </>
);

export default FreelancePage;
