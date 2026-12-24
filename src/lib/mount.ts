import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { initSite } from './site';

// The page must be in the DOM before initSite looks for the theme and menu buttons.
export function mount(page: ReactNode): void {
  const root = createRoot(document.getElementById('root')!);
  flushSync(() => root.render(page));
  initSite();
}
