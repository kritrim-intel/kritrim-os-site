// The app tour on Home: three real screens of the app that slide by themselves, each with a short text.
// The sliding, waiting and swiping come from the generated script (window.KritrimWeb). The layout comes
// from the design CSS. Without JavaScript the first slide shows.
import { useEffect, useRef } from 'react';

// Paths are relative to the site root, so they work under the GitHub Pages base path.
const SCREENS = `${import.meta.env.BASE_URL}assets/content/screens/`;

const SLIDES = [
  {
    name: 'memory',
    title: 'It remembers, in plain words.',
    body: 'Kritrim notes useful facts you tell it. You decide how much it keeps in mind, and you can turn memory off.',
    alt: 'Kritrim’s Memory screen, with switches for memory and sliders for how much of a chat it keeps.',
  },
  {
    name: 'edit',
    title: 'Pin it, correct it, delete it.',
    body: 'Every fact has its own buttons. Pinned facts are used in every chat.',
    alt: 'A list of facts in Kritrim. Lives in Prague is pinned. Is learning Spanish is being corrected, with Save and Cancel. Each fact can be pinned, edited or deleted.',
  },
  {
    name: 'soul',
    title: 'Soul is how it behaves.',
    body: 'Write your own rules once. Personas give it a role for a topic, and Kritrim picks one for each chat, or you choose.',
    alt: 'Kritrim’s Soul screen, with three personas, Travel, Language tutor and Code mentor, and the rule: Keep answers short. Use metric units. No emoji.',
  },
];

// Width and height on both the source and the image keep the page from jumping while pictures load.
function Screen({ name, alt, copy }: { name: string; alt: string; copy?: boolean }) {
  return (
    <picture aria-hidden={copy || undefined}>
      <source media="(min-width: 860px)" srcSet={`${SCREENS}${name}-wide.webp`} width={1920} height={1200} />
      <img src={`${SCREENS}${name}-small.webp`} width={1280} height={1200} alt={alt} draggable={false} />
    </picture>
  );
}

export function AppTour() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    const kit = window.KritrimWeb;
    if (!element || !kit) return;
    const tour = kit.appTour(element);
    return () => tour.stop();
  }, []);

  return (
    <div ref={root} className="kw-tour kw-glass" data-glass>
      <div className="kw-tour__text">
        <span className="kw-overline">Inside Kritrim</span>
        <div className="kw-tour__says">
          {SLIDES.map((slide, i) => (
            <div key={slide.name} className={i === 0 ? 'kw-tour__say is-on' : 'kw-tour__say'}>
              <h2 className="kw-h2">{slide.title}</h2>
              <p>{slide.body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="kw-tour__view">
        <div className="kw-tour__rail">
          {SLIDES.map((slide) => <Screen key={slide.name} name={slide.name} alt={slide.alt} />)}
          {/* A copy of the first, so the show goes round without rewinding. */}
          <Screen name="memory" alt="" copy />
        </div>
      </div>
      <div className="kw-tour__dots" aria-hidden="true">
        {SLIDES.map((slide, i) => <i key={slide.name} className={i === 0 ? 'is-on' : undefined} />)}
      </div>
    </div>
  );
}
