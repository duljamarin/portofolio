import React from 'react';
import { profiles } from '../data/contact';
import { gumroadUrl } from '../data/publications';
import { usePage } from '../pageContext';
import { PERSON, countryNameIn } from '../seo/site';

const LINKS = [
  { label: 'LinkedIn', href: profiles.linkedin },
  { label: 'GitHub', href: profiles.github },
  { label: 'Instagram', href: profiles.instagram },
  { label: 'Gumroad', href: gumroadUrl },
];
/** Build year, so the server render and the browser always print the same year. */
const YEAR = __BUILD_DATE__.slice(0, 4);

const Footer: React.FC = () => {
  const { lang } = usePage();
  return (
    <footer className="wrap footer">
      <p>{PERSON.name}, {PERSON.city}, {countryNameIn(lang)}. {YEAR}</p>
      {LINKS.map(({ label, href }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="link">{label}</a>
      ))}
    </footer>
  );
};

export default Footer;
