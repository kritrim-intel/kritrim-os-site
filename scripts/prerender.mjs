// Writes each page's markup into its built HTML file, so the site reads and navigates
// with JavaScript off. Uses Vite's SSR loader on the same page components the client hydrates.
//
// Run after `vite build` (see the build script). Fails if a page's root marker is missing.

import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(repoRoot, 'dist');

const PAGES = {
  'index.html': 'home',
  'about.html': 'about',
  'downloads.html': 'downloads',
  'privacy.html': 'privacy',
  'contact.html': 'contact',
};

const MARKER = '<div id="root"></div>';

const server = await createServer({
  root: repoRoot,
  appType: 'custom',
  logLevel: 'warn',
  server: { middlewareMode: true, hmr: false },
});

try {
  for (const [file, name] of Object.entries(PAGES)) {
    const { default: Page } = await server.ssrLoadModule(`/src/pages/${name}.tsx`);
    const markup = renderToString(createElement(Page));
    const path = join(distDir, file);
    const html = readFileSync(path, 'utf8');
    if (!html.includes(MARKER)) {
      throw new Error(`prerender: ${file} has no ${MARKER} in the built output`);
    }
    writeFileSync(path, html.replace(MARKER, `<div id="root">${markup}</div>`));
    console.log(`prerender: wrote ${file} (${markup.length} bytes of markup)`);
  }
} finally {
  await server.close();
}
