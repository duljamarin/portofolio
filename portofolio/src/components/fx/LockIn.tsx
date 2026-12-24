import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useHydratedReducedMotion } from '../../hooks/useHydrated';

type Tag = 'div' | 'article' | 'li';

type LockInProps = {
  as?: Tag;
  className?: string;
  children: React.ReactNode;
};

/**
 * Scroll-driven 3D entrance: the element tips up and rises into place on a spring.
 *
 * The prerendered HTML and the hydration render show the element in place, so its
 * text is never shipped hidden. After hydration, only an element still below the
 * viewport goes live. Under reduced motion it stays still.
 */
export const LockIn: React.FC<LockInProps> = ({ as = 'div', className, children }) => {
  const reduceMotion = useHydratedReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);

  // 0 when the top enters the viewport, 1 shortly after it is well inside.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.72'] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 26, mass: 0.4 });
  const rotateX = useTransform(progress, [0, 1], [30, 0]);
  const y = useTransform(progress, [0, 1], [90, 0]);
  const scale = useTransform(progress, [0, 1], [0.9, 1]);
  const opacity = useTransform(progress, [0, 0.6], [0, 1]);

  useEffect(() => {
    const element = ref.current;
    if (reduceMotion || !element) return;
    const below = element.getBoundingClientRect().top >= window.innerHeight;
    const frame = requestAnimationFrame(() => setLive(below));
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion]);

  const Component = motion[as];
  return (
    <Component
      ref={ref as React.Ref<never>}
      className={className}
      style={live && !reduceMotion ? { rotateX, y, scale, opacity, transformPerspective: 1100 } : undefined}
    >
      {children}
    </Component>
  );
};
