import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';

// Every page HTML file has one <div id="root">; each page renders into it.
export function mountPage(page: ReactNode): void {
  createRoot(document.getElementById('root')!).render(page);
}
