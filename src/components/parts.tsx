import type { ReactNode } from 'react';

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="kw-overline">{eyebrow}</span>
        <h1 className="kw-h1">{title}</h1>
        {lead && <p className="kw-lead">{lead}</p>}
      </div>
    </section>
  );
}

// A section's heading card: overline, headline, and optional text. Home uses the large headline size.
export function Heading({ eyebrow, title, large, children }: { eyebrow: string; title: ReactNode; large?: boolean; children?: ReactNode }) {
  return (
    <div className="section-head kw-glass">
      <span className="kw-overline">{eyebrow}</span>
      <h2 className={large ? 'section-title kw-h2' : 'section-title'}>{title}</h2>
      {children}
    </div>
  );
}

export function Cards({ items, className = 'feature-card' }: { items: [string, string][]; className?: string }) {
  return (
    <div className="feature-grid">
      {items.map(([title, body]) => (
        <article key={title} className={className} data-glass>
          <h3>{title}</h3>
          <p>{body}</p>
        </article>
      ))}
    </div>
  );
}

// Purple text for emphasis. Uses the accent text token, never a fixed colour.
export function Accent({ children }: { children: ReactNode }) {
  return <span className="accent-text">{children}</span>;
}

export const BASE = import.meta.env.BASE_URL;
