import React from 'react';
import type { FaqItem } from '../../types';
import { ui } from '../../data/ui';
import { usePage } from '../../pageContext';
import { HOME_LABEL, alternateOf, pathOf, routeById, type RouteId } from '../../seo/site';
import { Glow } from '../fx/Glow';
import { LockIn } from '../fx/LockIn';
import { SplitReveal } from '../fx/SplitReveal';

export type HeroTitle = { before: string; highlight: string; after: string };

/** The page's one h1. Its words rise in on load; the HTML carries them in place. */
export const PageTitle: React.FC<{ title: HeroTitle; className?: string }> = ({ title, className = '' }) => (
  <h1 className={`page-title ${className}`}>
    {title.before}
    <span className="gold">{title.highlight}</span>
    {title.after}
  </h1>
);

type PageHeroProps = {
  routeId: RouteId;
  title: HeroTitle;
  titleClassName?: string;
  lede: string;
  languageSwitch?: string;
  /** Right-hand side of the hero. */
  aside: React.ReactNode;
  children: React.ReactNode;
};

/** Top of every inner page: breadcrumbs (mirroring the JSON-LD), language switch, h1 and intro. */
export const PageHero: React.FC<PageHeroProps> = ({ routeId, title, titleClassName, lede, languageSwitch, aside, children }) => {
  const { lang } = usePage();
  const other = alternateOf(routeById(routeId));
  return (
    <header className="glow-host">
      <Glow />
      <div className="wrap page-bar">
        <nav aria-label={ui[lang].breadcrumb}>
          <a href={pathOf('home')} className="link">{HOME_LABEL[lang]}</a> / <span aria-current="page">{routeById(routeId).label}</span>
        </nav>
        {languageSwitch && other && (
          <a href={other.path} className="link" hrefLang={other.lang} lang={other.lang}>{languageSwitch}</a>
        )}
      </div>
      <div className="wrap page-hero">
        <div>
          <PageTitle title={title} className={titleClassName} />
          <p className="lede">{lede}</p>
          <div className="btn-row">{children}</div>
        </div>
        {aside}
      </div>
    </header>
  );
};

type PageSectionProps = {
  id?: string;
  title: string;
  /** Words of the title to print in gold: from the start, or from the end when negative. */
  gold?: number;
  className?: string;
  children: React.ReactNode;
};

/** A titled section of an inner page; the title is an h2. */
export const PageSection: React.FC<PageSectionProps> = ({ id, title, gold = -1, className = '', children }) => {
  const words = title.split(' ');
  const cut = gold < 0 ? words.length + gold : gold;
  const start = words.slice(0, cut).join(' ');
  const end = words.slice(cut).join(' ');
  return (
    <section id={id} className={className}>
      <div className="wrap section">
        <SplitReveal
          className="narrow"
          text={gold === 0 ? title : [{ text: `${start} `, className: gold > 0 ? 'gold' : undefined }, { text: end, className: gold < 0 ? 'gold' : undefined }]}
        />
        {children}
      </div>
    </section>
  );
};

/**
 * FAQ, always expanded (no hidden answers). The FAQPage JSON-LD is built from
 * the same items, and scripts/seo-check.mjs verifies both texts match.
 */
export const FaqList: React.FC<{ items: FaqItem[] }> = ({ items }) => (
  <div className="faq">
    {items.map((item) => (
      <LockIn key={item.q}>
        <div data-faq-item="">
          <h3 data-faq-question="">{item.q}</h3>
          <p data-faq-answer="">{item.a}</p>
        </div>
      </LockIn>
    ))}
  </div>
);

type CrossLink = { href: string; label: string; hrefLang?: string };

/** Descriptive links to the other pages. */
export const CrossLinks: React.FC<{ links: CrossLink[] }> = ({ links }) => (
  <p className="link-row">
    {links.map((link) => (
      <a key={link.href} href={link.href} className="link" hrefLang={link.hrefLang}>{link.label}</a>
    ))}
  </p>
);
