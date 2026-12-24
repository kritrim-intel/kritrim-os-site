import type { ReactNode } from 'react';
import { Icon } from './icons';

// Components from docs/design/web/components, rendered with the bundle's kw-* classes.

export function Button({
  href,
  variant = 'primary',
  disabled = false,
  children,
}: {
  href?: string;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  children: ReactNode;
}) {
  const className = variant === 'secondary' ? 'kw-btn kw-btn--secondary' : 'kw-btn';
  if (disabled || !href) {
    return <button className={className} type="button" disabled>{children}</button>;
  }
  return <a className={className} href={href}>{children}</a>;
}

export function Hero({
  overline,
  headline,
  lead,
  actions,
  art,
}: {
  overline: string;
  headline: string;
  lead: string;
  actions: ReactNode;
  art: ReactNode;
}) {
  return (
    <section className="band" aria-labelledby="hero-title">
      <div className="container">
        <div className="kw-hero">
          <div>
            <p className="kw-overline">{overline}</p>
            <h1 id="hero-title" className="kw-h1">{headline}</h1>
            <p className="kw-lead">{lead}</p>
            <div className="kw-actions">{actions}</div>
          </div>
          <div className="kw-hero__art">{art}</div>
        </div>
      </div>
    </section>
  );
}

export function FeatureRow({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="kw-features">
      {items.map((item) => (
        <li key={item.title} className="kw-feature">
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function DisabledNote({ message }: { message: string }) {
  return (
    <p className="kw-note">
      <Icon name="info" />
      <span>{message}</span>
    </p>
  );
}

export function InstallCard({
  title,
  requirements,
  status,
}: {
  title: string;
  requirements: string;
  status: string;
}) {
  const id = `install-${title.toLowerCase()}`;
  return (
    <article className="kw-install" aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <p className="kw-install__req">{requirements}</p>
      <div className="kw-install__row">
        <span className="kw-install__status"><Icon name="clock" />{status}</span>
        <Button variant="secondary" disabled>
          <Icon name="copy" />
          Copy command
        </Button>
      </div>
      <DisabledNote message="Available with the first release." />
    </article>
  );
}
