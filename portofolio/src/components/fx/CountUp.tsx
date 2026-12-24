import React, { useEffect, useRef } from 'react';
import { animateCountText } from '../../animations';

const COUNT_UP_MS = 1300;

/** A number that counts up once, when it first scrolls in. The HTML always carries the final value. */
export const CountUp: React.FC<{ value: string; className?: string }> = ({ value, className }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancel = () => {};
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      cancel = animateCountText(el, value, COUNT_UP_MS);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancel();
    };
  }, [value]);

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">{value}</span>
    </span>
  );
};
