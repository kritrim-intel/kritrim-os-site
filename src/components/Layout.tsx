import { useEffect, useRef, useState, type ReactNode } from 'react';
import { currentTheme, setTheme, type Theme } from '../lib/theme';
import { Icon } from './icons';
import { useFlowField, type FlowMode } from './flow';

// Paths are relative to the site root, so they work under the GitHub Pages base path.
const BASE = import.meta.env.BASE_URL;

export type PageId = 'index.html' | 'downloads.html' | 'about.html' | 'contact.html' | 'privacy.html';

// Nav and footer share one source so every page stays in step.
const NAV_ITEMS: { label: string; href: PageId }[] = [
  { label: 'Home', href: 'index.html' },
  { label: 'Downloads', href: 'downloads.html' },
  { label: 'About', href: 'about.html' },
];

function Brand() {
  return (
    <a className="brand" href="index.html" aria-label="Kritrim home">
      <img src={`${BASE}assets/logo/kritrim-essence.svg`} alt="" width={32} height={32} />
      <span className="brand-word">
        Kritrim<small>Private by design</small>
      </span>
    </a>
  );
}

// Light and Dark only. Hidden until the page has loaded in JavaScript.
function ThemeControl({ theme, ready, onChoose }: { theme: Theme; ready: boolean; onChoose: (next: Theme) => void }) {
  return (
    <div className="theme-control" role="group" aria-label="Theme" hidden={!ready}>
      <button type="button" className="theme-option" aria-pressed={theme === 'default-light'} onClick={() => onChoose('default-light')}>
        <Icon name="sun" />
        <span>Light</span>
      </button>
      <button type="button" className="theme-option" aria-pressed={theme === 'default-dark'} onClick={() => onChoose('default-dark')}>
        <Icon name="moon" />
        <span>Dark</span>
      </button>
    </div>
  );
}

export function Header({ current }: { current: PageId }) {
  const [theme, setThemeState] = useState<Theme>('default-dark');
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setThemeState(currentTheme());
    setReady(true);
  }, []);

  // Escape closes the menu and returns focus to its button.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const choose = (next: Theme) => {
    setTheme(next);
    setThemeState(next);
  };

  return (
    <header className="site-header kw-bar">
      <a className="skip-link kw-skip" href="#main">Skip to content</a>
      <div className="container header-row">
        <Brand />
        <div className="header-tools">
          <ThemeControl theme={theme} ready={ready} onChoose={choose} />
          <button
            ref={menuButton}
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} />
            <span>Menu</span>
          </button>
        </div>
        <nav id="site-nav" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} aria-current={current === item.href ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
          <a className="nav-contact" href="contact.html" aria-current={current === 'contact.html' ? 'page' : undefined}>
            Let’s talk <Icon name="arrow-up-right" className="inline-icon" />
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer kw-over">
      <div className="container footer-main">
        <div className="footer-brand-column">
          <Brand />
          <p className="maker-line">Kritrim by KILabs</p>
        </div>
        <div className="footer-links">
          <strong>Explore</strong>
          <a href="index.html">Home</a>
          <a href="downloads.html">Downloads</a>
          <a href="about.html">About Kritrim</a>
        </div>
        <div className="footer-links">
          <strong>Work with us</strong>
          <a href="contact.html">Contact</a>
        </div>
        <div className="footer-note">
          <span className="kw-overline">A small idea can become a great tool.</span>
          <h2 className="footer-title">Let’s make it useful.</h2>
          <a className="text-link" href="contact.html">
            Start a conversation <Icon name="arrow-up-right" className="inline-icon" />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Kritrim Intelligence</span>
        <span className="built-with">
          Built with curiosity <Icon name="sparkles" className="inline-icon" />
        </span>
        <a href="privacy.html">Privacy notice</a>
      </div>
    </footer>
  );
}

const FLOW: Record<PageId, FlowMode> = {
  'index.html': 'journey',
  'downloads.html': 'half',
  'about.html': 'half',
  'contact.html': 'still',
  'privacy.html': 'still',
};

export function Shell({ current, children }: { current: PageId; children: ReactNode }) {
  const field = useFlowField(FLOW[current]);
  return (
    <>
      <Header current={current} />
      <svg ref={field} className="kw-flow" aria-hidden="true" />
      <main id="main" className="kw-over" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
