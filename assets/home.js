(() => {
  const track = document.querySelector('#assembly-track');
  const svg = document.querySelector('#robot-svg');
  if (!track || !svg) return;
  const parts = [...svg.querySelectorAll('.part')];
  const steps = [...document.querySelectorAll('.assembly-step')];
  const fill = document.querySelector('#robot-progress-fill');
  const number = document.querySelector('#robot-progress-number');
  const state = document.querySelector('#robot-state');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;

  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => value * value * (3 - 2 * value);
  function update() {
    frame = 0;
    const rect = track.getBoundingClientRect();
    const start = window.scrollY + rect.top - window.innerHeight * 0.30;
    const end = window.scrollY + rect.bottom - window.innerHeight * 0.76;
    const progress = reducedMotion ? 1 : clamp((window.scrollY - start) / Math.max(1, end - start));
    parts.forEach(part => {
      const x = Number(part.dataset.x || 0);
      const y = Number(part.dataset.y || 0);
      const r = Number(part.dataset.r || 0);
      const fromScale = Number(part.dataset.scale || .78);
      const startAt = Number(part.dataset.start || 0);
      const span = Number(part.dataset.span || .2);
      const local = smooth(clamp((progress - startAt) / span));
      part.style.transform = `translate(${(1 - local) * x}px, ${(1 - local) * y}px) rotate(${(1 - local) * r}deg) scale(${fromScale + (1 - fromScale) * local})`;
      part.style.opacity = String(.08 + .92 * local);
    });
    const active = Math.min(steps.length - 1, Math.floor(progress * steps.length));
    steps.forEach((step, index) => step.classList.toggle('is-active', index === active));
    if (fill) fill.style.width = `${Math.round(progress * 100)}%`;
    if (number) number.textContent = `${String(Math.round(progress * 100)).padStart(2, '0')}%`;
    if (state) state.textContent = progress < .2 ? 'CORE INITIALISING' : progress < .43 ? 'INTERFACE CONNECTING' : progress < .67 ? 'SYSTEMS COMING TOGETHER' : progress < .92 ? 'FINAL COMPONENTS' : 'KI IS READY';
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
})();
