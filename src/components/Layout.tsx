import type { ReactNode } from 'react';
import essence from '../../assets/logo/kritrim-essence.svg';
import '../../assets/design/kritrim.css';
import '../styles/site.css';
import { Icon } from './icons';

// Nav and footer share one source so the four pages stay in step.
export const PAGES = [
  { label: 'Home', href: 'index.html', id: 'home' },
  { label: 'Downloads', href: 'downloads.html', id: 'downloads' },
  { label: 'Privacy', href: 'privacy.html', id: 'privacy' },
  { label: 'About', href: 'about.html', id: 'about' },
] as const;

export type PageId = (typeof PAGES)[number]['id'];

function ThemeControl() {
  // Hidden unless JavaScript runs (see site.css). Dark is the first-load theme.
  return (
    <div className="kw-seg theme-control" role="group" aria-label="Theme">
      <button type="button" data-theme-choice="default-light" aria-pressed="false">
        <Icon name="sun" />
        Light
      </button>
      <button type="button" data-theme-choice="default-dark" aria-pressed="true">
        <Icon name="moon" />
        Dark
      </button>
    </div>
  );
}

function Brand() {
  return (
    <a className="kw-brand" href="index.html" aria-label="Kritrim home">
      <img src={essence} alt="" width={32} height={32} />
      <span className="kw-brand__word">Kritrim</span>
    </a>
  );
}

export function Header({ current }: { current: PageId }) {
  return (
    <header className="kw-header">
      <div className="container header-row">
        <Brand />
        <nav className="kw-nav" id="main-nav" aria-label="Main">
          {PAGES.map((page) => (
            <a key={page.id} href={page.href} aria-current={page.id === current ? 'page' : undefined}>
              {page.label}
            </a>
          ))}
          <span className="soon" aria-disabled="true">Discord <small>soon</small></span>
        </nav>
        <div className="header-controls">
          <ThemeControl />
          <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">
            <Icon name="menu" className="icon-open" />
            <Icon name="x" className="icon-close" />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="kw-footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p className="footer-maker">Kritrim by KILabs</p>
          <p>Private by design.</p>
        </div>
        <nav aria-label="Footer">
          {PAGES.map((page) => (
            <a key={page.id} href={page.href}>{page.label}</a>
          ))}
          <span className="soon" aria-disabled="true">Discord <small>soon</small></span>
        </nav>
      </div>
      <div className="container">
        <p>© 2026 Kritrim</p>
      </div>
    </footer>
  );
}

export function Shell({ current, children }: { current: PageId; children: ReactNode }) {
  return (
    <>
      <a className="kw-skip" href="#main">Skip to content</a>
      <Header current={current} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}
