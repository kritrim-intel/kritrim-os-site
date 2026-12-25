// Scroll-flow wiring. The drawing code is the generated script public/assets/js/bundle.js,
// which assigns window.KritrimWeb. Without it, or without JavaScript, pages stay static.
import { useEffect, useRef, type RefObject } from 'react';

type LivingLogo = {
  st: { p: number; t: number; live: number; flame: number; off: [number, number]; scale: number };
  draw: () => void;
};

declare global {
  interface Window {
    KritrimWeb?: {
      flowField: (svg: SVGSVGElement) => (u: number) => void;
      pour: (path: SVGPathElement, x: number, into: boolean) => void;
      stepStyle: (p: number, i: number) => { opacity: string; transform: string };
      livingLogo: (canvas: HTMLCanvasElement) => LivingLogo | null;
    };
  }
}

// journey: u 0 to 3 across Home. half: u 0 to 1.5. still: fixed at u 0.4.
export type FlowMode = 'journey' | 'half' | 'still';

const STILL_U = 0.4;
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

// Position on the journey. On Home, 1 is where the logo chapter begins and 2 where it ends.
function journey(mode: FlowMode): number {
  if (mode === 'still' || reducedMotion().matches) return STILL_U;
  const y = window.scrollY;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  if (mode === 'half') return 1.5 * clamp(y / max);
  const chapter = document.querySelector('.kw-chapter');
  if (!chapter) return 3 * clamp(y / max);
  const rect = chapter.getBoundingClientRect();
  const start = Math.max(1, rect.top + y);
  const end = Math.max(start + 1, start + rect.height - window.innerHeight);
  if (y <= start) return y / start;
  if (y <= end) return 1 + (y - start) / (end - start);
  return 2 + clamp((y - end) / Math.max(1, max - end));
}

export function useFlowField(mode: FlowMode): RefObject<SVGSVGElement | null> {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    const kit = window.KritrimWeb;
    if (!svg || !kit) return;
    const draw = kit.flowField(svg);
    return onChange(() => {
      draw(journey(mode));
      // The header turns void while the logo chapter is behind it.
      const header = document.querySelector('.site-header');
      const chapter = document.querySelector('.kw-chapter')?.getBoundingClientRect();
      if (header) {
        const edge = header.getBoundingClientRect().bottom;
        header.classList.toggle('is-void', !!chapter && chapter.top <= edge && chapter.bottom >= edge);
      }
    });
  }, [mode]);
  return ref;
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

    return onChange(() => {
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
      const p = clamp(-rect.top / Math.max(1, rect.height - view));
      pin.style.setProperty('--p', String(p));
      steps.forEach((step, i) => Object.assign(step.style, kit.stepStyle(p, i)));
      if (paths[0]) kit.pour(paths[0], clamp(1 - rect.top / view), true);
      if (paths[1]) kit.pour(paths[1], clamp(1 - rect.bottom / view), false);
      if (!logo || rect.bottom < 0 || rect.top > view) return;
      // The wave and aura pass through in the last quarter, then the mark settles.
      const surge = Math.sin(Math.PI * clamp((p - 0.75) / 0.25));
      const wide = window.innerWidth >= 768;
      logo.st.p = p;
      logo.st.t = p * 12;
      logo.st.live = surge;
      logo.st.flame = surge;
      logo.st.off = wide ? [-0.46, 0] : [0, 0.34];
      // Smaller on near-square screens, so the mark is not cut off beside the copy.
      logo.st.scale = !wide ? 0.92 : window.innerWidth < view * 1.2 ? 0.66 : 0.8;
      logo.draw();
    });
  }, []);
  return ref;
}
