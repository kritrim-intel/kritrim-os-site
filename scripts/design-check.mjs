// Maintainer check (needs the private design repo). Rebuilds the design output into a
// temporary folder from the commit recorded in design.lock.json and fails on any difference.
//
//   DESIGN_DIR=<checkout of the pinned release> npm run design:check

import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const designDir = resolve(repoRoot, process.env.DESIGN_DIR ?? '../kritrim-design');
const lock = JSON.parse(readFileSync(join(repoRoot, 'design.lock.json'), 'utf8'));
const sha = (path) => (existsSync(path) ? createHash('sha256').update(readFileSync(path)).digest('hex') : 'missing');
const problems = [];

const run = (cmd, args, options) => spawnSync(cmd, args, { encoding: 'utf8', ...options });
const head = run('git', ['-C', designDir, 'rev-parse', 'HEAD']).stdout?.trim();
if (head !== lock.design.commit) problems.push(`design checkout is at ${head}, lock pins ${lock.design.commit}`);

for (const [path, hash] of Object.entries(lock.sources)) {
  if (sha(join(designDir, path)) !== hash) problems.push(`source differs from lock: ${path}`);
}

const out = mkdtempSync(join(tmpdir(), 'design-check-'));
try {
  const build = run('node', [join(repoRoot, 'scripts', 'build-design.mjs')], { env: { ...process.env, DESIGN_DIR: designDir, OUT_DIR: out } });
  if (build.status !== 0) {
    problems.push(`rebuild failed: ${build.stderr.trim()}`);
  } else {
    for (const [path, hash] of Object.entries(lock.outputs)) {
      if (sha(join(out, path)) !== hash) problems.push(`rebuild differs from lock: ${path}`);
      if (sha(join(repoRoot, path)) !== hash) problems.push(`committed file differs from lock: ${path}`);
    }
  }
} finally {
  rmSync(out, { recursive: true, force: true });
}

// The design repo's own check that shared colours match between its two token files.
const shared = join(designDir, 'tokens', 'check-shared.mjs');
if (existsSync(shared)) {
  const result = run('node', [shared], { cwd: designDir });
  if (result.status !== 0) problems.push(`shared colour check failed: ${(result.stderr || result.stdout).trim()}`);
}

if (problems.length) {
  console.error(`design-check: failed\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`design-check: output matches ${lock.design.tag ?? lock.design.commit}`);
