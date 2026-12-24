import React, { useRef } from 'react';
import { useInViewAttr } from '../../hooks/useInViewAttr';

const SPARKS = Array.from({ length: 9 }, (_, i) => ({
  '--x': `${5 + i * 11}%`,
  '--delay': `${((i * 1.7) % 9).toFixed(1)}s`,
  '--dur': `${9 + (i % 4) * 2}s`,
}));

/** Slow gold light and rising sparks behind a section. The section needs `glow-host`. Paused off screen. */
export const Glow: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  useInViewAttr(ref);
  return (
    <div className="glow" ref={ref} aria-hidden="true">
      <span className="glow-light" />
      <span className="glow-light glow-light-b" />
      {SPARKS.map((style, i) => (
        <span key={i} className="glow-spark" style={style as React.CSSProperties} />
      ))}
    </div>
  );
};
