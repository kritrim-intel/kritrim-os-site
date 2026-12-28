// CI check, no private access needed. Fails if private design source is in this repository,
// or if the committed design output no longer matches design.lock.json.

import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// File names that only the private design source has.
const FORBIDDEN_NAMES = [
  'tokens.json', 'design-system.json', 'manifest.json', 'rebuild.md', 'flow.md',
  'accessibility.md', 'colour.md', 'logo.md', 'motion.md', 'shape-and-space.md', 'type.md', 'voice.md', 'content.md',
];

const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: repoRoot, encoding: 'utf8' }).split('\0').filter(Boolean);
const problems = [];

for (const path of tracked) {
  const parts = path.toLowerCase().split('/');
  const name = parts.at(-1);
  const at = parts.indexOf('components');
  if (FORBIDDEN_NAMES.includes(name)) problems.push(`forbidden design file: ${path}`);
  else if (parts.slice(0, -1).includes('tokens')) problems.push(`forbidden tokens folder: ${path}`);
  // src/components holds the site's React code. A design component source has previews, notes or a bundle.
  else if (at !== -1 && (parts[0] !== 'src' || ['preview.html', 'readme.md', 'bundle.css', 'bundle.js'].includes(name))) {
    problems.push(`forbidden component source: ${path}`);
  }
}

const lockPath = join(repoRoot, 'design.lock.json');
if (!existsSync(lockPath)) {
  problems.push('design.lock.json is missing');
} else {
  const { outputs } = JSON.parse(readFileSync(lockPath, 'utf8'));
  for (const [path, hash] of Object.entries(outputs)) {
    const file = join(repoRoot, path);
    const actual = existsSync(file) ? createHash('sha256').update(readFileSync(file)).digest('hex') : null;
    if (actual !== hash) problems.push(`does not match design.lock.json: ${path}`);
  }
  const walk = (rel) => readdirSync(join(repoRoot, rel)).flatMap((n) => {
    const child = `${rel}/${n}`;
    return statSync(join(repoRoot, child)).isDirectory() ? walk(child) : [child];
  });
  for (const path of walk('public/assets')) {
    if (!(path in outputs)) problems.push(`not listed in design.lock.json: ${path}`);
  }
}

if (problems.length) {
  console.error(`leak-guard: failed\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`leak-guard: passed (${tracked.length} tracked files)`);
