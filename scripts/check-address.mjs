// Fails the build if the contact address appears in one piece, or as a mailto link to any address,
// in the source, the README or the built site. The address is assembled here for the same reason.

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const user = ['ikri', 'trim'].join('');
const domain = ['gmail', 'com'].join('.');
// The "at" sign as written, URL-encoded, as an HTML entity or as a script escape.
const address = new RegExp(`${user}\\s*(@|%40|&#0*64;|&#x0*40;|&commat;|\\\\u0040|\\\\x40)\\s*${domain.replace('.', '\\.')}`, 'i');
const mailto = /mailto:[^"'`\s<>$]*(@|%40)|href\s*=\s*\{?\s*["'`]mailto:(?!\$\{)/i;

const SKIP = new Set(['node_modules', '.git', 'Claude outputs']);
const files = (path) => {
  if (!existsSync(path)) return [];
  if (!statSync(path).isDirectory()) return [path];
  return readdirSync(path).filter((name) => !SKIP.has(name)).flatMap((name) => files(join(path, name)));
};

const problems = [];
const scanned = files(repoRoot);
for (const file of scanned) {
  const text = readFileSync(file, 'utf8');
  if (address.test(text)) problems.push(`contact address in one piece: ${relative(repoRoot, file)}`);
  if (mailto.test(text)) problems.push(`mailto link to an address: ${relative(repoRoot, file)}`);
}

if (problems.length) {
  console.error(`check-address: failed\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-address: passed (${scanned.length} files)`);
