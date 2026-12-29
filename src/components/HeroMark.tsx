// The hero mark on Home: the complete logo with an aurora that circles it, at every width.
// The drawing code is the generated script (window.KritrimWeb). The layout comes from the design CSS.
// The still image shows until the script runs, and without JavaScript. Pressing the logo pauses and plays it.
import { useEffect, useRef } from 'react';

// Paths are relative to the site root, so they work under the GitHub Pages base path.
const BASE = import.meta.env.BASE_URL;

export function HeroMark() {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = button.current?.closest<HTMLElement>('.kw-hero--flow');
    const kit = window.KritrimWeb;
    if (!section || !kit) return;
    const hero = kit.heroMark(section);
    return () => hero.stop();
  }, []);

  return (
    <div className="kw-hero__art kw-hero__art--mark">
      <button ref={button} className="kw-hero__pause" type="button" aria-label="Kritrim logo: pause or play the movement" aria-pressed="false">
        <span className="kw-hero__mark" aria-hidden="true">
          <img src={`${BASE}assets/logo/kritrim-signature.svg`} alt="" />
        </span>
      </button>
    </div>
  );
}
