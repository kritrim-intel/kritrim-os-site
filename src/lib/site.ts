// Progressive enhancement only: theme toggle and the mobile menu. Every page works without it.
// Theme is dark on first load; the choice is remembered in local storage.

export type Theme = 'default-dark' | 'default-light';
const STORAGE_KEY = 'kritrim-theme';

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'default-light' ? 'default-light' : 'default-dark';
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Local storage can be blocked; the theme still applies for this visit.
  }
}

export function initSite(): void {
  document.documentElement.classList.add('js');

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'default-light' || saved === 'default-dark') {
      document.documentElement.dataset.theme = saved;
    }
  } catch {
    // Keep the default theme.
  }

  const themeButton = document.querySelector<HTMLButtonElement>('.theme-toggle');
  const labelButton = () => {
    const label = `Switch to ${currentTheme() === 'default-dark' ? 'light' : 'dark'} theme`;
    themeButton?.setAttribute('aria-label', label);
    themeButton?.setAttribute('title', label);
  };
  labelButton();
  themeButton?.addEventListener('click', () => {
    setTheme(currentTheme() === 'default-dark' ? 'default-light' : 'default-dark');
    labelButton();
  });

  const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle');
  const nav = document.getElementById('main-nav');
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
  });
}
