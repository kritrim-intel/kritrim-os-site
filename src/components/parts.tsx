import type { ReactNode } from 'react';

export function PageHero({
  crumb,
  eyebrow,
  title,
  lead,
}: {
  crumb: string;
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumb" data-bare>
          <span>Kritrim</span>
          <span aria-hidden="true">/</span>
          <span>{crumb}</span>
        </div>
        <span className="kw-overline">{eyebrow}</span>
        <h1 className="kw-h1">{title}</h1>
        <p className="kw-lead">{lead}</p>
      </div>
    </section>
  );
}

// Purple text for emphasis. Uses the accent text token, never a fixed colour.
export function Accent({ children }: { children: ReactNode }) {
  return <span className="accent-text">{children}</span>;
}

export const BASE = import.meta.env.BASE_URL;
