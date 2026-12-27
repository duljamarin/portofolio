import React from 'react';
import Footer from '../components/Footer';
import { CrossLinks, PageHero } from '../components/page/PageParts';
import type { Block, Guide } from '../data/guides/types';
import { ui } from '../data/ui';
import { usePage } from '../pageContext';
import { PERSON, pathOf, publishedOf, routeById } from '../seo/site';

const INLINE_MARKS = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

/** Text with `code`, **bold** and [label](href) turned into elements; bold can contain the others. */
const Inline: React.FC<{ text: string }> = ({ text }) =>
  text.split(INLINE_MARKS).map((part, i) => {
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <strong key={i}><Inline text={part.slice(2, -2)} /></strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const external = link[2].startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return <a key={i} href={link[2]} {...external}>{link[1]}</a>;
  });

const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
  <pre tabIndex={0}><code>{code}</code></pre>
);

const GuideBlock: React.FC<{ block: Block }> = ({ block }) => {
  switch (block.type) {
    case 'text':
      return <p><Inline text={block.text} /></p>;
    case 'code':
      return <CodeBlock code={block.code} />;
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul';
      return <List>{block.items.map((item) => <li key={item}><Inline text={item} /></li>)}</List>;
    }
    case 'table':
      return (
        <div className="guide-table" tabIndex={0}>
          <table>
            <thead><tr>{block.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>{row.map((cell, i) => <td key={i}><Inline text={cell} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'question':
      return (
        <>
          <h3>{block.question}</h3>
          {block.answer.map((paragraph) => <p key={paragraph}><Inline text={paragraph} /></p>)}
          {block.code && <CodeBlock code={block.code} />}
        </>
      );
  }
};

/** Layout of every guide: hero with contents, the article, the next step and related pages. */
const GuidePage: React.FC<{ guide: Guide }> = ({ guide }) => {
  const { lang } = usePage();
  const labels = ui[lang].guide;
  const dates = publishedOf(routeById(guide.routeId));
  const { next } = guide;
  const external = next.cta.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <>
      <main>
        <PageHero
          routeId={guide.routeId}
          title={guide.h1}
          titleClassName="page-title-guide"
          lede={guide.lede}
          languageSwitch={labels.languageSwitch}
          aside={
            <nav className="guide-contents" aria-label={labels.contents}>
              <p>{labels.contents}</p>
              <ol>
                {guide.sections.map((section) => (
                  <li key={section.id}><a href={`#${section.id}`}>{section.heading}</a></li>
                ))}
              </ol>
            </nav>
          }
        >
          <p>
            {labels.by} <a href={pathOf('home')}>{PERSON.name}</a>
            {dates && <>, {labels.updated} <time dateTime={dates.updated}>{dates.updated.split('-').reverse().join('.')}</time></>}
          </p>
        </PageHero>

        <article className="band">
          <div className="wrap section guide-body">
            {guide.sections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2>{section.heading}</h2>
                {section.blocks.map((block, i) => <GuideBlock key={i} block={block} />)}
              </section>
            ))}
          </div>
        </article>

        <section className="gold-band">
          <div className="wrap section guide-next">
            <h2>{next.heading}</h2>
            <p className="lede">{next.text}</p>
            <div className="btn-row">
              <a href={next.cta.href} className="btn btn-ink" {...external}>{next.cta.label}</a>
            </div>
          </div>
        </section>

        <div className="wrap section guide-related">
          <h2>{labels.related}</h2>
          <CrossLinks
            links={guide.related.map(({ routeId, label }) => {
              const route = routeById(routeId);
              return { href: route.path, label, hrefLang: route.lang === lang ? undefined : route.lang };
            })}
          />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default GuidePage;
