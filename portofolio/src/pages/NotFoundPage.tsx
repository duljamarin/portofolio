import React from 'react';
import Footer from '../components/Footer';
import { Glow } from '../components/fx/Glow';
import { PageTitle } from '../components/page/PageParts';
import { pathOf } from '../seo/site';

// Netlify serves dist/404.html (noindex) for any unknown path.
const LINKS = [
  { href: pathOf('home'), label: 'Java developer in Albania: projects and experience' },
  { href: pathOf('freelance'), label: 'Freelance Java developer for remote B2B contracts' },
  { href: pathOf('mentoring'), label: 'Java mentoring: mock interviews and 1:1 training' },
  { href: pathOf('mentoringSq'), label: 'Mentorim Java në shqip', hrefLang: 'sq' },
];

const NotFoundPage: React.FC = () => (
  <>
    <main className="glow-host">
      <Glow />
      <div className="wrap not-found">
        <p className="not-found-code" aria-hidden="true">404</p>
        <PageTitle title={{ before: 'This request got ', highlight: 'lost.', after: '' }} className="page-title-small" />
        <p className="lede">This page does not exist. The link may be old or mistyped. Here is where you can go instead:</p>
        <ul className="grid-2 not-found-links">
          {LINKS.map((link) => (
            <li key={link.href}><a href={link.href} hrefLang={link.hrefLang} lang={link.hrefLang}>{link.label}</a></li>
          ))}
        </ul>
      </div>
    </main>
    <Footer />
  </>
);

export default NotFoundPage;
