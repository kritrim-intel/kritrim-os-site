import { useEffect, useRef } from 'react';

// Scroll-linked robot assembly, ported from the old home.js.
// The effect writes transforms straight to the SVG parts; React does not re-render per scroll tick.
export function useAssembly() {
  const trackRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const stateRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const svg = svgRef.current;
    if (!track || !svg) return;
    const parts = [...svg.querySelectorAll<SVGGElement>('.part')];
    const steps = [...track.querySelectorAll<HTMLElement>('.assembly-step')];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const smooth = (value: number) => value * value * (3 - 2 * value);

    function update() {
      frame = 0;
      const rect = track!.getBoundingClientRect();
      const start = window.scrollY + rect.top - window.innerHeight * 0.3;
      const end = window.scrollY + rect.bottom - window.innerHeight * 0.76;
      const progress = reducedMotion ? 1 : clamp((window.scrollY - start) / Math.max(1, end - start));

      parts.forEach((part) => {
        const x = Number(part.dataset.x || 0);
        const y = Number(part.dataset.y || 0);
        const r = Number(part.dataset.r || 0);
        const fromScale = Number(part.dataset.scale || 0.78);
        const startAt = Number(part.dataset.start || 0);
        const span = Number(part.dataset.span || 0.2);
        const local = smooth(clamp((progress - startAt) / span));
        part.style.transform = `translate(${(1 - local) * x}px, ${(1 - local) * y}px) rotate(${(1 - local) * r}deg) scale(${fromScale + (1 - fromScale) * local})`;
        part.style.opacity = String(0.08 + 0.92 * local);
      });

      const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));
      steps.forEach((step, index) => step.classList.toggle('is-active', index === active));

      const percent = Math.round(progress * 100);
      if (fillRef.current) fillRef.current.style.width = `${percent}%`;
      if (numberRef.current) numberRef.current.textContent = `${String(percent).padStart(2, '0')}%`;
      if (stateRef.current) {
        stateRef.current.textContent =
          progress < 0.2 ? 'CORE INITIALISING'
          : progress < 0.43 ? 'INTERFACE CONNECTING'
          : progress < 0.67 ? 'SYSTEMS COMING TOGETHER'
          : progress < 0.92 ? 'FINAL COMPONENTS'
          : 'KI IS READY';
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return { trackRef, svgRef, fillRef, numberRef, stateRef };
}
