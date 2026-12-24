import { useEffect, useState, type ReactNode } from 'react';
import logo from '../assets/logo.svg';
import { currentTheme, setTheme, type Theme } from '../lib/theme';
import '../styles/styles.css';

// Nav and footer share one source so every page stays in step.
export const NAV_ITEMS = [
  { label: 'Home', href: 'index.html' },
  { label: 'Downloads', href: 'downloads.html' },
  { label: 'About', href: 'about.html' },
] as const;

export type PageHref = (typeof NAV_ITEMS)[number]['href'] | 'contact.html' | 'account.html' | 'dev-zone.html' | 'privacy.html';

function Brand() {
  return (
    <a className="brand" href="index.html" aria-label="Kritrim home">
      <img src={logo} alt="" width={42} height={42} />
      <span className="brand-word">
        Kritrim<small>Private by design</small>
      </span>
    </a>
  );
}

function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
  return (
    <button className="theme-toggle icon-button" type="button" aria-label={label} title={label} onClick={onToggle}>
      <span className="theme-glyph" aria-hidden="true">{theme === 'light' ? '☾' : '☼'}</span>
    </button>
  );
}

export function Header({ current }: { current: PageHref }) {
  const [theme, setThemeState] = useState<Theme>(currentTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    const next: Theme = currentTheme() === 'light' ? 'dark' : 'light';
    setTheme(next);
    setThemeState(next);
  };

  return (
    <header id="site-header" className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="nav-wrap container">
        <Brand />
        <button
          className="mobile-menu-toggle icon-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} aria-current={current === item.href ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
          <span className="nav-soon" aria-disabled="true" title="Discord community: coming soon">
            Discord <small>soon</small>
          </span>
          <a className="nav-contact" href="contact.html" aria-current={current === 'contact.html' ? 'page' : undefined}>
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className="nav-tools">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a className="nav-account" href="account.html" aria-current={current === 'account.html' ? 'page' : undefined}>
            <span className="account-dot" />
            <span>Sign in</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="site-footer" className="site-footer">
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
          <span className="nav-soon" aria-disabled="true">Discord <small>soon</small></span>
        </div>
        <div className="footer-links">
          <strong>Work with us</strong>
          <a href="contact.html">Contact</a>
          <a href="contact.html#build">We will build for you</a>
          <a href="account.html">Create an account</a>
        </div>
        <div className="footer-note">
          <span className="eyebrow">A small idea can become a great tool.</span>
          <h3>Let’s make it useful.</h3>
          <a className="text-link" href="contact.html">
            Start a conversation <span>↗</span>
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Kritrim Intelligence</span>
        <span>
          Built with curiosity <b>✳</b>
        </span>
        <a href="privacy.html">Privacy notice</a>
      </div>
    </footer>
  );
}

// Reveal-on-scroll: content marked data-reveal gets is-visible when it enters the viewport.
function useReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.13 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function Shell({ current, children }: { current: PageHref; children: ReactNode }) {
  useReveal();
  return (
    <>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
