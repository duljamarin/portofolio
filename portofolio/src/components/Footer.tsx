import React from 'react';
import { profiles } from '../data/contact';
import { gumroadUrl } from '../data/publications';
import { ui } from '../data/ui';
import { usePage } from '../pageContext';
import { PERSON, alternateOf, countryNameIn, guidesIn, routeById } from '../seo/site';

const LINKS = [
  { label: 'LinkedIn', href: profiles.linkedin },
  { label: 'GitHub', href: profiles.github },
  { label: 'Instagram', href: profiles.instagram },
  { label: 'Gumroad', href: gumroadUrl },
];
/** Guides in the page language; Albanian pages also list the ones that exist only in English. */
const FOOTER_GUIDES = { en: guidesIn('en'), sq: [...guidesIn('sq'), ...guidesIn('en').filter((route) => !alternateOf(route))] };
const BOOK = routeById('book');
/** Build year, so the server render and the browser always print the same year. */
const YEAR = __BUILD_DATE__.slice(0, 4);

const Footer: React.FC = () => {
  const { lang } = usePage();
  return (
    <footer className="wrap footer">
      <nav className="footer-guides" aria-label={ui[lang].guide.all}>
        <strong>{ui[lang].guide.all}</strong>
        {FOOTER_GUIDES[lang].map((route) => (
          <a key={route.id} href={route.path} className="link" lang={route.lang} hrefLang={route.lang}>{route.label}</a>
        ))}
      </nav>
      <a href={BOOK.path} className="link" lang={BOOK.lang} hrefLang={BOOK.lang}>{BOOK.label}</a>
      <p>{PERSON.name}, {PERSON.city}, {countryNameIn(lang)}. {YEAR}</p>
      {LINKS.map(({ label, href }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="link">{label}</a>
      ))}
    </footer>
  );
};

export default Footer;
