import React, { useEffect, useState } from 'react';
import { scrollToTarget } from '../animations';
import { navItems } from '../data/nav';
import { ui } from '../data/ui';
import { usePage } from '../pageContext';
import { SITE_NAME, pathOf } from '../seo/site';

const CV_PATH = '/Marin_Dulja_CV.pdf';
/** The section under this line (px from the top) is the active one: just below the bar. */
const ANCHOR = 140;

const Navbar: React.FC = () => {
  const { pageId, lang } = usePage();
  const items = navItems(lang);
  const labels = ui[lang];
  const onHome = pageId === 'home';
  const homeHref = pathOf('home');

  // On the home page the item of the section in view lights up; on other pages, the page's own item.
  const pageIndex = items.findIndex((item) => pageId !== 'notFound' && item.pages?.includes(pageId));
  const [sectionIndex, setSectionIndex] = useState(-1);
  const activeIndex = onHome ? sectionIndex : pageIndex;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!onHome) return;
    // Section bounds are cached and only re-measured when the page height changes, so
    // the scroll handler never reads layout. Sections arrive in a lazy chunk.
    let bounds: { index: number; top: number; bottom: number }[] = [];
    let frame = 0;
    const measure = () => {
      bounds = items.flatMap((item, index) => {
        const el = item.section ? document.getElementById(item.section) : null;
        if (!el) return [];
        const top = el.getBoundingClientRect().top + window.scrollY;
        return [{ index, top, bottom: top + el.offsetHeight }];
      });
    };
    const update = () => {
      frame = 0;
      const line = window.scrollY + ANCHOR;
      setSectionIndex(bounds.find((b) => line >= b.top && line < b.bottom)?.index ?? -1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resizeObserver = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    resizeObserver.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
    // items only changes with lang, which is fixed for the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onHome]);

  /** On the home page the name glides to the top instead of reloading. */
  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (!onHome || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    scrollToTarget(0);
    history.replaceState(null, '', homeHref);
  };

  return (
    <header className="site-nav">
      <div className="wrap site-nav-inner">
        <a href={homeHref} className="site-name" aria-current={onHome ? 'page' : undefined} onClick={goHome}>
          {SITE_NAME}
        </a>
        <button type="button" className="btn site-nav-toggle" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          {labels.menu}
        </button>
        <nav id="site-menu" className="site-menu" data-open={open || undefined}>
          {items.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              data-active={i === activeIndex || undefined}
              aria-current={i === pageIndex ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href={CV_PATH} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            {labels.nav.cv}
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
