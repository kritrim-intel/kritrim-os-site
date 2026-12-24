// Runs after the prerender step. Two modes, chosen by the environment:
//
//   npm run build              production: fails if "noindex" appears anywhere in dist/
//   REVIEW=1 npm run build     review build: adds <meta name="robots" content="noindex">
//                              and a review banner to every page
//
// The production build never adds either. The check keeps a review tag from shipping.

import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const distDir = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'dist');
const PAGES = ['index.html', 'about.html', 'downloads.html', 'privacy.html', 'contact.html'];
const REVIEW = process.env.REVIEW === '1';

function fail(message) {
  console.error(`finish-build: ${message}`);
  process.exit(1);
}

function allFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? allFiles(path) : [path];
  });
}

const ROOT_TAG = '<div id="root">';
const HEAD_CLOSE = '</head>';
const BANNER = '<div class="review-banner" role="note">Review build. Not for release.</div>';

if (REVIEW) {
  for (const file of PAGES) {
    const path = join(distDir, file);
    let html = readFileSync(path, 'utf8');
    if (!html.includes(HEAD_CLOSE) || !html.includes(ROOT_TAG)) fail(`${file} has no </head> or root element`);
    if (!html.includes('noindex')) {
      html = html.replace(HEAD_CLOSE, '<meta name="robots" content="noindex, nofollow" />' + HEAD_CLOSE);
    }
    if (!html.includes('review-banner')) {
      html = html.replace(ROOT_TAG, BANNER + ROOT_TAG);
    }
    writeFileSync(path, html);
  }
  console.log(`finish-build: review build written (${PAGES.length} pages, noindex and banner added)`);
} else {
  const hits = allFiles(distDir).filter((path) => readFileSync(path, 'utf8').includes('noindex'));
  if (hits.length) fail(`production build contains "noindex" in: ${hits.map((p) => p.replace(distDir + '/', '')).join(', ')}`);
  console.log('finish-build: production check passed (no "noindex" in dist/)');
}
