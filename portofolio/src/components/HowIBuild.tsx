import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { END, LEGS, LEG_IDS, NODES, STEPS, TALL, WIDE, legPath, stepEnd, type LegId } from '../data/howIBuild';
import { useHydratedReducedMotion } from '../hooks/useHydrated';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Glow } from './fx/Glow';
import { SplitReveal } from './fx/SplitReveal';

const TAIL_DOTS = 22;
const TAIL_GAP = 0.013; // s between two dots of the tail
/** A long pause (hidden tab, busy page) never makes the packet jump. */
const MAX_FRAME = 0.05; // s

const DOTS = Array.from({ length: TAIL_DOTS + 1 }, (_, i) =>
  i === 0 ? { r: 9, opacity: 1 } : { r: 8 - (6.5 * i) / TAIL_DOTS, opacity: 0.17 * (1 - i / TAIL_DOTS) + 0.02 }
);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (p: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(p));

/** What React renders: changes a dozen times per loop. Everything per frame goes straight to the DOM. */
type View = { step: number; lit: number };
const viewAt = (t: number): View => ({
  step: STEPS.filter((step) => t >= step.start).length - 1,
  lit: NODES.filter((node) => t >= node.litAt).length,
});
const FINAL_VIEW = viewAt(END);

/**
 * One request travels through a system. It runs on its own clock, not on scroll, so
 * scrolling stays free and the motion is always even. The packet passes behind the
 * nodes, and the step text never changes the height of the section.
 */
const HowIBuild: React.FC = () => {
  const reduceMotion = useHydratedReducedMotion();
  const geometry = useMediaQuery('(max-width: 820px)') ? TALL : WIDE;
  const paths = useMemo(() => Object.fromEntries(LEG_IDS.map((id) => [id, legPath(geometry, id)])) as Record<LegId, string>, [geometry]);

  const figureRef = useRef<HTMLDivElement>(null);
  const clock = useRef(0);
  const lineRefs = useRef<Partial<Record<LegId, SVGPathElement | null>>>({});
  const packetRefs = useRef<(SVGGElement | null)[]>([]);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [playing, setPlaying] = useState(true);
  const [liveView, setView] = useState<View>(() => viewAt(0));
  const view = reduceMotion ? FINAL_VIEW : liveView;

  const paint = useCallback((t: number) => {
    LEGS.forEach((leg) => {
      const line = lineRefs.current[leg.id];
      if (line && !leg.back) line.style.strokeDashoffset = String(1 - ease((t - leg.from) / (leg.to - leg.from)));
    });
    packetRefs.current.forEach((group, packet) => {
      const leg = LEGS.find((l) => l.packet === packet && t >= l.from && t <= l.to + TAIL_GAP * DOTS.length);
      const line = leg && lineRefs.current[leg.id];
      group?.setAttribute('opacity', line ? '1' : '0');
      if (!group || !leg || !line) return;
      const length = line.getTotalLength();
      Array.from(group.children).forEach((dot, i) => {
        const p = ease((t - i * TAIL_GAP - leg.from) / (leg.to - leg.from));
        const point = line.getPointAtLength((leg.back ? 1 - p : p) * length);
        dot.setAttribute('cx', String(point.x));
        dot.setAttribute('cy', String(point.y));
      });
    });
    barRefs.current.forEach((bar, i) => {
      if (bar) bar.style.transform = `scaleX(${clamp01((t - STEPS[i].start) / (stepEnd(i) - STEPS[i].start))})`;
    });
  }, []);

  const show = useCallback(
    (t: number) => {
      clock.current = t;
      paint(t);
      const next = viewAt(t);
      setView((prev) => (prev.step === next.step && prev.lit === next.lit ? prev : next));
    },
    [paint]
  );

  // Repaint when the layout switches; reduced motion shows the finished picture.
  useEffect(() => paint(reduceMotion ? END : clock.current), [paint, reduceMotion, geometry]);

  // The clock runs only while the diagram is on screen.
  useEffect(() => {
    const figure = figureRef.current;
    if (!figure || reduceMotion || !playing) return;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const delta = last ? Math.min(MAX_FRAME, (now - last) / 1000) : 0;
      last = now;
      show((clock.current + delta) % END);
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        last = 0;
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      },
      { threshold: 0.15 }
    );
    observer.observe(figure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [playing, reduceMotion, show]);

  const goToStep = (i: number) => {
    if (reduceMotion) return;
    show(STEPS[i].start);
    setPlaying(true);
  };

  const latest = NODES[view.lit - 1]?.litAt;
  const percent = (value: number, of: number) => `${(value / of) * 100}%`;

  return (
    <section id="how" className="glow-host" aria-labelledby="how-heading">
      <Glow />
      <div className="wrap section">
        <div className="section-bar">
          <SplitReveal
            id="how-heading"
            text={[{ text: 'Follow one ' }, { text: 'request', className: 'gold' }, { text: ' through a system I would build.' }]}
          />
          {!reduceMotion && (
            <button type="button" className="btn flow-toggle" onClick={() => setPlaying(!playing)}>
              {playing ? 'Pause' : 'Play'}
            </button>
          )}
        </div>

        <div className="flow">
          <div
            className="flow-figure"
            ref={figureRef}
            style={{ aspectRatio: `${geometry.width} / ${geometry.height}` }}
            role="img"
            aria-label="A request goes from the client to the API gateway and Service A, is committed in PostgreSQL, then an event goes through the queue to Services B and C."
          >
            <svg viewBox={`0 0 ${geometry.width} ${geometry.height}`} aria-hidden="true">
              {LEG_IDS.map((id) => (
                <path key={id} className="flow-wire" d={paths[id]} />
              ))}
              {LEG_IDS.map((id) => (
                <path
                  key={id}
                  className="flow-wire-lit"
                  d={paths[id]}
                  pathLength={1}
                  ref={(el) => {
                    lineRefs.current[id] = el;
                  }}
                />
              ))}
              {[0, 1].map((packet) => (
                <g
                  key={packet}
                  className="flow-packet"
                  opacity={0}
                  ref={(el) => {
                    packetRefs.current[packet] = el;
                  }}
                >
                  {DOTS.map((dot, i) => (
                    <circle key={i} r={dot.r} opacity={dot.opacity} />
                  ))}
                </g>
              ))}
            </svg>
            {NODES.map((node, i) => (
              <div
                key={node.id}
                className="flow-node"
                data-lit={i < view.lit || undefined}
                data-latest={(i < view.lit && node.litAt === latest) || undefined}
                style={{
                  left: percent(geometry.at[node.id][0], geometry.width),
                  top: percent(geometry.at[node.id][1], geometry.height),
                  width: percent(geometry.nodeW, geometry.width),
                  height: percent(geometry.nodeH, geometry.height),
                }}
              >
                <b>{node.name}</b>
                <span className="flow-node-sub">
                  <span>{node.sub}</span>
                  <span>{node.done}</span>
                </span>
              </div>
            ))}
          </div>

          <ol className="flow-steps">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <button type="button" aria-label={step.title} aria-current={i === view.step ? 'step' : undefined} onClick={() => goToStep(i)}>
                  <span className="flow-track">
                    <span
                      className="flow-bar"
                      ref={(el) => {
                        barRefs.current[i] = el;
                      }}
                    />
                  </span>
                  <span className="flow-step-title">{step.title}</span>
                </button>
              </li>
            ))}
          </ol>
          {/* All texts share one grid cell, so the tallest one sets the height and nothing jumps. */}
          <div className="flow-texts">
            {STEPS.map((step, i) => (
              <p key={step.title} data-active={i === view.step || undefined}>{step.text}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowIBuild;
