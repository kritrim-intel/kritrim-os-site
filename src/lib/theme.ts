// Two themes only. default-dark is the first-load theme; default-light is the other.
// The inline script in each page's <head> sets data-theme before first paint.
// Without JavaScript the page keeps the default (dark) and the theme control stays hidden.
export type Theme = 'default-dark' | 'default-light';

export const DEFAULT_THEME: Theme = 'default-dark';
const STORAGE_KEY = 'kritrim-theme';

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'default-light' ? 'default-light' : DEFAULT_THEME;
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Local storage can be blocked; the theme still applies for this visit.
  }
}
