// Scroll-flow wiring. The drawing code is the generated script public/assets/js/bundle.js,
// which assigns window.KritrimWeb. Without it, or without JavaScript, pages stay static.
import { useEffect, useRef, type RefObject } from 'react';

type LivingLogo = {
  st: { p: number; t: number; live: number; flame: number; tilt: [number, number]; off: [number, number]; scale: number };
  draw: () => void;
};

declare global {
  interface Window {
    KritrimWeb?: {
      flowField: (svg: SVGSVGElement) => (u: number) => void;
      particles: (canvas: HTMLCanvasElement) => (y: number) => void;
      pour: (path: SVGPathElement, x: number, into: boolean) => void;
      stepStyle: (p: number, i: number) => { opacity: string; transform: string };
      livingLogo: (canvas: HTMLCanvasElement) => LivingLogo | null;
      headerMark: (host: HTMLElement) => { wake: () => void; stop: () => void };
    };
  }
}

const REDUCED_MOTION_U = 0.4;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)');

// Calls frame() once per animation frame after scroll, resize, theme or motion changes.
// Nothing runs while nothing changes.
function onChange(frame: () => void): () => void {
  let id = 0;
  const schedule = () => {
    if (!id) id = requestAnimationFrame(() => { id = 0; frame(); });
  };
  const motion = reducedMotion();
  const theme = new MutationObserver(schedule);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const size = new ResizeObserver(schedule);
  size.observe(document.body);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  schedule();
  return () => {
    cancelAnimationFrame(id);
    theme.disconnect();
    size.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    motion.removeEventListener('change', schedule);
  };
}

// Position on the journey, u 0 to 3 from top to foot on every page.
// On Home, 1 is where the logo chapter begins and 2 where it ends.
function journey(): number {
  if (reducedMotion().matches) return REDUCED_MOTION_U;
  const y = window.scrollY;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const chapter = document.querySelector('.kw-chapter');
  if (!chapter) return 3 * clamp(y / max);
  const rect = chapter.getBoundingClientRect();
  const start = Math.max(1, rect.top + y);
  const end = Math.max(start + 1, start + rect.height - window.innerHeight);
  if (y <= start) return y / start;
  if (y <= end) return 1 + (y - start) / (end - start);
  return 2 + clamp((y - end) / Math.max(1, max - end));
}

// Glass cards rise into place as they enter the screen, later columns a little behind.
// The position decides, not the clock. One column has no stagger, so cards never overlap.
function rise() {
  const still = reducedMotion().matches;
  const view = window.innerHeight;
  const cards = [...document.querySelectorAll<HTMLElement>('.feature-card')];
  const first = cards[0]?.offsetLeft ?? 0;
  cards.forEach((card) => {
    const grid = card.parentElement!;
    const top = grid.getBoundingClientRect().top + card.offsetTop - grid.offsetTop;
    const column = Math.round((card.offsetLeft - first) / Math.max(1, card.offsetWidth));
    const left = 1 - clamp((view - top - column * 40) / (view * 0.35));
    card.style.transform = still || !left ? '' : `translateY(${(left * 76).toFixed(1)}px)`;
  });
}

// The background of every page: the flow field and the particles, drawn in the same frame.
export function useBackground(): { field: RefObject<SVGSVGElement | null>; dust: RefObject<HTMLCanvasElement | null> } {
  const field = useRef<SVGSVGElement>(null);
  const dust = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const svg = field.current;
    const canvas = dust.current;
    const kit = window.KritrimWeb;
    if (!svg || !canvas || !kit) return;
    const draw = kit.flowField(svg);
    const particles = kit.particles(canvas);
    // The header mark builds once per visit, then wakes while the page scrolls.
    const host = document.querySelector<HTMLElement>('.site-header .kw-mark');
    const mark = host ? kit.headerMark(host) : null;
    let lastY = window.scrollY;
    const stop = onChange(() => {
      if (window.scrollY !== lastY) {
        lastY = window.scrollY;
        mark?.wake();
      }
      draw(journey());
      rise();
      // Particles follow the scroll position and stay still under reduced motion.
      // They are drawn after the cards move, so they fade behind where each card now is.
      particles(reducedMotion().matches ? 0 : window.scrollY);
      // The header turns void while the logo chapter is behind it.
      const header = document.querySelector('.site-header');
      const chapter = document.querySelector('.kw-chapter')?.getBoundingClientRect();
      if (header) {
        const edge = header.getBoundingClientRect().bottom;
        header.classList.toggle('is-void', !!chapter && chapter.top <= edge && chapter.bottom >= edge);
      }
    });
    return () => {
      stop();
      mark?.stop();
    };
  }, []);
  return { field, dust };
}

// The logo chapter pins and builds only with the script loaded and motion allowed.
// Otherwise the section keeps its static layout: the official Signature and all four steps.
export function useLogoChapter(): RefObject<HTMLElement | null> {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const chapter = ref.current;
    const kit = window.KritrimWeb;
    const pin = chapter?.querySelector<HTMLElement>('.kw-pin');
    const canvas = pin?.querySelector('canvas');
    if (!chapter || !kit || !pin || !canvas) return;
    const steps = [...pin.querySelectorAll<HTMLElement>('.kw-step')];
    const paths = [...chapter.querySelectorAll<SVGPathElement>('.kw-pour path')];
    let logo: LivingLogo | null = null;
    let tried = false;

    let raf = 0;
    let last = 0;
    let moved = 0;
    let p = -1;
    let drag: { x: number; y: number } | null = null;
    const tilt: [number, number] = [0, 0];

    const frame = (now: number) => {
      raf = 0;
      if (!logo) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const scrolling = now - moved < 150;
      const ease = (value: number, to: number) => value + (to - value) * (1 - Math.exp(-dt * (to > value ? 6 : 1.7)));
      const view = window.innerHeight;
      const wide = window.innerWidth >= 768;
      const st = logo.st;
      st.p = Math.max(0, p);
      st.live = ease(st.live, scrolling ? 0.8 : 0);
      st.flame = ease(st.flame, scrolling ? (st.p > 0.75 ? 0.9 : 0.35) : 0);
      st.t += dt;
      if (!scrolling && st.live < 0.006) st.live = st.flame = 0;
      if (!drag) { tilt[0] = ease(tilt[0], 0); tilt[1] = ease(tilt[1], 0); }
      if (Math.abs(tilt[0]) < 0.004 && Math.abs(tilt[1]) < 0.004) tilt[0] = tilt[1] = 0;
      st.tilt = tilt;
      st.off = wide ? [-0.46, 0] : [0, 0.34];
      // Smaller on near-square screens, so the mark is not cut off beside the copy.
      st.scale = !wide ? 0.92 : window.innerWidth < view * 1.2 ? 0.66 : 0.8;
      logo.draw();
      // Run only while something is still moving.
      if (scrolling || drag || st.live || tilt[0] || tilt[1]) wake();
    };
    const wake = () => {
      if (logo && !raf) raf = requestAnimationFrame(frame);
    };
    const start = () => { last = performance.now(); wake(); };

    const down = (event: PointerEvent) => { drag = { x: event.clientX, y: event.clientY }; start(); };
    const move = (event: PointerEvent) => {
      if (!drag) return;
      tilt[0] = Math.max(-0.6, Math.min(0.6, (event.clientX - drag.x) / 260));
      tilt[1] = Math.max(-0.4, Math.min(0.4, (event.clientY - drag.y) / 320));
      start();
    };
    const up = () => { drag = null; start(); };
    canvas.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);

    const stop = onChange(() => {
      const live = !reducedMotion().matches;
      chapter.classList.toggle('is-live', live);
      if (!live) {
        steps.forEach((step) => step.removeAttribute('style'));
        return;
      }
      if (!tried) {
        tried = true;
        try { logo = kit.livingLogo(canvas); } catch { logo = null; }
        pin.classList.toggle('is-plain', !logo);
      }
      const rect = chapter.getBoundingClientRect();
      const view = window.innerHeight;
      const next = clamp(-rect.top / Math.max(1, rect.height - view));
      if (p >= 0 && next !== p) moved = performance.now();
      p = next;
      pin.style.setProperty('--p', String(p));
      steps.forEach((step, i) => Object.assign(step.style, kit.stepStyle(p, i)));
      if (paths[0]) kit.pour(paths[0], clamp(1 - rect.top / view), true);
      if (paths[1]) kit.pour(paths[1], clamp(1 - rect.bottom / view), false);
      if (rect.bottom >= 0 && rect.top <= view) start();
    });

    return () => {
      stop();
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, []);
  return ref;
}
