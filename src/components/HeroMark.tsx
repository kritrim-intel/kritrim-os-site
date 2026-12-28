// The hero mark on Home: the complete logo with a moving aurora, from 1024px wide.
// The drawing code is the generated script (window.KritrimWeb). The layout comes from the design CSS.
import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons';

export function HeroMark() {
  const host = useRef<HTMLDivElement>(null);
  const mark = useRef<{ play: (on: boolean) => void; stop: () => void } | null>(null);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);

  // Starts the first time the screen is wide enough. The script itself stops drawing
  // while the mark is off screen or hidden.
  useEffect(() => {
    const element = host.current;
    const kit = window.KritrimWeb;
    if (!element || !kit) return;
    const wide = window.matchMedia('(min-width: 1024px)');
    const start = () => {
      if (mark.current || !wide.matches) return;
      mark.current = kit.headerMark(element, { state: 'idle', active: true });
      setStarted(true);
    };
    start();
    wide.addEventListener('change', start);
    return () => {
      wide.removeEventListener('change', start);
      mark.current?.stop();
      mark.current = null;
      element.replaceChildren();
    };
  }, []);

  const label = paused ? 'Play the movement' : 'Pause the movement';
  return (
    <div className="kw-hero__art kw-hero__art--mark">
      <div ref={host} className="kw-hero__mark" aria-hidden="true" />
      <button
        type="button"
        className="kw-theme"
        aria-label={label}
        title={label}
        hidden={!started}
        onClick={() => {
          mark.current?.play(paused);
          setPaused(!paused);
        }}
      >
        <Icon name={paused ? 'play' : 'pause'} />
      </button>
    </div>
  );
}
