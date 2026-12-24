/**
 * animations.ts: smooth scroll (Lenis), cursor spotlight, counter animations,
 * scroll progress and the console easter egg.
 * Kept lightweight: Framer Motion handles component-level animations.
 */
import Lenis from 'lenis';

/* ============================================
   MOTION TOKENS (scroll story redesign)
   EASE_OUT mirrors --ease-out in src/styles/main.css: change both together.
   ============================================ */
export const DUR_REVEAL = 0.6;                                        // s
export const EASE_OUT: [number, number, number, number] = [0.2, 0.7, 0.2, 1]; // --ease-out

export const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================
   ANIMATED COUNTER
   ============================================ */
/** A display value split around its number: "10,000+" -> "" | 10000 | "+". */
export type CountParts = {
  prefix: string;
  value: number;
  decimals: number;
  grouped: boolean;
  suffix: string;
};

export function parseCount(raw: string): CountParts | null {
  const match = raw.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, number, suffix] = match;
  return {
    prefix,
    value: parseFloat(number.replace(/,/g, '')),
    decimals: (number.split('.')[1] ?? '').length,
    grouped: number.includes(','),
    suffix,
  };
}

export function formatCount(parts: CountParts, value: number): string {
  const number = value.toLocaleString('en-US', {
    minimumFractionDigits: parts.decimals,
    maximumFractionDigits: parts.decimals,
    useGrouping: parts.grouped,
  });
  return `${parts.prefix}${number}${parts.suffix}`;
}

/**
 * Counts el's text from 0 up to `raw` (ease-out cubic), keeping prefix,
 * suffix, decimals and thousands separators. Returns a cancel function.
 * Under reduced motion the final value is written at once.
 */
export function animateCountText(el: HTMLElement, raw: string, durationMs: number): () => void {
  const parts = parseCount(raw);
  if (!parts || prefersReducedMotion()) {
    el.textContent = raw;
    return () => {};
  }
  const start = performance.now();
  let rafId = 0;
  const step = (now: number) => {
    const t = Math.min((now - start) / durationMs, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = t < 1 ? formatCount(parts, parts.value * eased) : raw;
    if (t < 1) rafId = requestAnimationFrame(step);
  };
  el.textContent = formatCount(parts, 0);
  rafId = requestAnimationFrame(step);
  return () => cancelAnimationFrame(rafId);
}

/* ============================================
   SMOOTH SCROLL (Lenis)
   One instance for the whole app. Components scroll through
   scrollToTarget() so they work with or without Lenis.
   ============================================ */
const LENIS_LERP = 0.1;
let lenis: Lenis | null = null;

/**
 * Scrolls to a y position or an element, honoring the element's scroll-margin-top.
 * `immediate` jumps without animation (used for deep links on page load).
 */
export function scrollToTarget(
  target: string | HTMLElement | number,
  offset = 0,
  { immediate = false }: { immediate?: boolean } = {}
): void {
  let top: number;
  if (typeof target === 'number') {
    top = target;
  } else {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    top = el.getBoundingClientRect().top + window.scrollY - margin;
  }
  if (lenis) {
    // Lenis clamps to the page height it last measured; the page may have just grown.
    if (immediate) lenis.resize();
    lenis.scrollTo(top + offset, { immediate });
    return;
  }
  const behavior: ScrollBehavior = immediate || prefersReducedMotion() ? 'instant' : 'smooth';
  window.scrollTo({ top: top + offset, behavior });
}

/* ============================================
   DEEP LINKS (/#mentoring)
   The page is prerendered, so the browser already jumps to the hash before any
   JS runs. This re-aligns once Lenis exists, and keeps the target aligned while
   images and pinned sections settle the page height. Any user input ends the
   alignment so it never fights the visitor.
   ============================================ */
const HASH_WAIT_MS = 5000;   // give up if the target never appears
const HASH_SETTLE_MS = 1500; // stop aligning after this long without a layout change
const USER_INPUT_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;

export function scrollToInitialHash(): () => void {
  const id = decodeURIComponent(window.location.hash.slice(1));
  // No hash: leave the scroll position alone. The content is already in the
  // HTML, so the visitor may have started scrolling before hydration.
  if (!id) return () => {};

  let target: HTMLElement | null = null;
  let settleTimer = 0;
  let waitTimer = 0;
  let mutationObserver: MutationObserver | null = null;
  let resizeObserver: ResizeObserver | null = null;

  const stop = () => {
    window.clearTimeout(settleTimer);
    window.clearTimeout(waitTimer);
    mutationObserver?.disconnect();
    resizeObserver?.disconnect();
    USER_INPUT_EVENTS.forEach((type) => window.removeEventListener(type, stop));
  };

  const align = () => {
    if (!target) return;
    scrollToTarget(target, 0, { immediate: true });
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(stop, HASH_SETTLE_MS);
  };

  const startAligning = (el: HTMLElement) => {
    target = el;
    mutationObserver?.disconnect();
    window.clearTimeout(waitTimer);
    align();
    resizeObserver = new ResizeObserver(align);
    resizeObserver.observe(document.body);
  };

  USER_INPUT_EVENTS.forEach((type) => window.addEventListener(type, stop, { passive: true }));

  const existing = document.getElementById(id);
  if (existing) {
    startAligning(existing);
  } else {
    mutationObserver = new MutationObserver(() => {
      const el = document.getElementById(id);
      if (el) startAligning(el);
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    waitTimer = window.setTimeout(stop, HASH_WAIT_MS);
  }

  return stop;
}

export function initSmoothScroll(): () => void {
  // In-page anchors ("#about", and "/#about" while on the home page) go through
  // scrollToTarget in both modes, so hash links behave the same with Lenis on
  // (smooth) and off (reduced motion). Links to other pages load normally.
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!link || link.target === '_blank') return;
    const url = new URL(link.href, window.location.href);
    const samePage = url.origin === window.location.origin && url.pathname === window.location.pathname;
    if (!samePage || url.hash.length < 2) return;
    const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!el) return;
    e.preventDefault();
    scrollToTarget(el);
    history.replaceState(null, '', url.hash);
  };
  document.addEventListener('click', onClick);

  if (!prefersReducedMotion()) {
    lenis = new Lenis({
      lerp: LENIS_LERP,
      autoRaf: true,
      // The gallery locks the page; let its events scroll natively.
      prevent: (node) => !!node.closest('.gallery-modal-overlay'),
    });
  }

  return () => {
    document.removeEventListener('click', onClick);
    lenis?.destroy();
    lenis = null;
  };
}

/* ============================================
   CURSOR SPOTLIGHT
   A single fixed layer that follows the pointer with inertia.
   Its size and color live in .cursor-spotlight in main.css.
   The rAF loop only runs while the layer is catching up to the pointer.
   ============================================ */
const SPOTLIGHT_LERP = 0.12;
const SPOTLIGHT_SETTLE = 0.1; // px; below this distance the loop stops

export function initCursorSpotlight(): (() => void) | null {
  if (window.matchMedia('(hover: none)').matches || prefersReducedMotion()) return null;

  const layer = document.createElement('div');
  layer.className = 'cursor-spotlight';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let x = targetX;
  let y = targetY;
  let rafId = 0;

  const frame = () => {
    x += (targetX - x) * SPOTLIGHT_LERP;
    y += (targetY - y) * SPOTLIGHT_LERP;
    layer.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    if (Math.abs(targetX - x) > SPOTLIGHT_SETTLE || Math.abs(targetY - y) > SPOTLIGHT_SETTLE) {
      rafId = requestAnimationFrame(frame);
    } else {
      rafId = 0;
    }
  };

  const onMove = (e: PointerEvent) => {
    targetX = e.clientX;
    targetY = e.clientY;
    layer.dataset.active = 'true';
    if (!rafId) rafId = requestAnimationFrame(frame);
  };
  const onLeave = () => {
    layer.dataset.active = 'false';
  };

  document.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);

  return () => {
    cancelAnimationFrame(rafId);
    document.removeEventListener('pointermove', onMove);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    layer.remove();
  };
}

/* ============================================
   SCROLL PROGRESS
   ============================================ */
export function initScrollProgress(el: HTMLElement): () => void {
  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    el.style.transform = `scaleX(${progress})`;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();

  return () => window.removeEventListener('scroll', update);
}

/* ============================================
   CONSOLE EASTER EGG
   ============================================ */
export function printConsoleEasterEgg(): void {
  const styles = [
    'color: #D8A22A',
    'font-size: 14px',
    'font-family: monospace',
    'font-weight: bold',
  ].join(';');

  const art = `
%c
   __  __            _         ____        _ _
  |  \\/  | __ _ _ __(_)_ __   |  _ \\ _   _| (_) __ _
  | |\\/| |/ _\` | '__| | '_ \\  | | | | | | | | |/ _\` |
  | |  | | (_| | |  | | | | | | |_| | |_| | | | (_| |
  |_|  |_|\\__,_|_|  |_|_| |_| |____/ \\__,_|_| |\\__,_|
                                            |__/

  Thanks for inspecting! 👋
  GitHub: https://github.com/duljamarin
  Email: duljamarin@gmail.com

  Built with React + TypeScript + Framer Motion
  `;

  console.log(art, styles);
}
