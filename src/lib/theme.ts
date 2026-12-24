// Theme is dark by default. The choice is remembered in local storage.
// The inline script in each page's <head> sets the attribute before first paint.
export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'kritrim-theme';

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Local storage can be blocked; the theme still applies for this visit.
  }
}
