import React, { useRef } from 'react';
import { useSeenAttr } from '../hooks/useInViewAttr';

/** A recommendation. The gold line under `highlight` draws itself the first time it is seen. */
export const Quote: React.FC<{ text: string; highlight: string; lang?: string; children: React.ReactNode }> = ({ text, highlight, lang, children }) => {
  const ref = useRef<HTMLElement>(null);
  useSeenAttr(ref);
  const at = text.indexOf(highlight);
  return (
    <figure className="quote" ref={ref}>
      <blockquote lang={lang}>
        <p>
          “{text.slice(0, at)}
          <mark>{highlight}</mark>
          {text.slice(at + highlight.length)}”
        </p>
      </blockquote>
      <figcaption>{children}</figcaption>
    </figure>
  );
};
