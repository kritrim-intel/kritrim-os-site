// Generates the website's design output from the private Kritrim Web design system.
//
// Run locally by the maintainer. The output is committed; CI does not run this script,
// because the design source lives in a private repository.
//
//   DESIGN_DIR=../kritrim-os/docs/design node scripts/build-design.mjs
//
// Writes:
//   public/assets/design/kritrim.css   tokens for both themes, then components/bundle.css
//   public/assets/fonts/               Montserrat 400, 500, 600, 700 (woff2) and OFL.txt
//   public/assets/logo/                kritrim-essence.svg, kritrim-signature.svg (byte copies)
//   public/favicon.svg          kritrim-app-icon.svg (byte copy)
//
// Fails with a non-zero exit if a token is missing, a value is malformed, the bundle
// drifts from tokens.json, or a source file is absent. No files are written on failure.

import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const designDir = resolve(repoRoot, process.env.DESIGN_DIR ?? '../kritrim-os/docs/design');

const THEMES = ['default-dark', 'default-light'];
const FONT_WEIGHTS = [400, 500, 600, 700];
// Brand art only: never a UI variable on the website.
const EXCLUDED_TOKEN = /^(essence-|void$|on-void)/;

function fail(message) {
  console.error(`build-design: ${message}`);
  process.exit(1);
}

function requireFile(path, label) {
  if (!existsSync(path)) fail(`missing ${label}: ${path}. Set DESIGN_DIR to the kritrim-os docs/design folder.`);
  return path;
}

const tokensPath = requireFile(join(designDir, 'web', 'tokens.json'), 'web/tokens.json');
const bundlePath = requireFile(join(designDir, 'web', 'components', 'bundle.css'), 'web/components/bundle.css');
const tokensRaw = readFileSync(tokensPath, 'utf8');
const bundle = readFileSync(bundlePath, 'utf8');
const tokensDoc = JSON.parse(tokensRaw);

// 1. Validate the token file.
if (tokensDoc.version !== 2) fail(`tokens.json version must be 2, found ${tokensDoc.version}`);
const themeIds = (tokensDoc.color?.themes ?? []).map((t) => t.id).sort();
if (JSON.stringify(themeIds) !== JSON.stringify([...THEMES].sort())) {
  fail(`tokens.json must define exactly ${THEMES.join(' and ')}; found ${themeIds.join(', ') || 'none'}`);
}
const tokens = tokensDoc.color.tokens;
const HEX = /^#[0-9a-f]{6}$/i;
const seen = new Set();
for (const token of tokens) {
  if (!token.name || seen.has(token.name)) fail(`duplicate or unnamed token: ${token.name}`);
  seen.add(token.name);
  for (const theme of THEMES) {
    const value = token.value?.[theme];
    if (value === undefined) fail(`token "${token.name}" has no value for ${theme}`);
    if (!HEX.test(value)) fail(`token "${token.name}" value for ${theme} is not #rrggbb: ${value}`);
  }
}
const uiTokens = tokens.filter((t) => !EXCLUDED_TOKEN.test(t.name)).sort((a, b) => a.name.localeCompare(b.name));
const tokenByName = new Map(tokens.map((t) => [t.name, t]));

// 2. Parse the bundle: theme blocks, declared variables and variable references.
const themeBlock = (theme) => {
  const re = theme === 'default-dark'
    ? /(?::root,\s*\[data-theme="default-dark"\]|\[data-theme="default-dark"\])\s*\{([^}]*)\}/
    : /\[data-theme="default-light"\]\s*\{([^}]*)\}/;
  const match = bundle.match(re);
  if (!match) fail(`bundle.css has no ${theme} block`);
  return match[1];
};
const declarations = (block) => {
  const out = new Map();
  for (const m of block.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)) out.set(m[1], m[2].trim().toLowerCase());
  return out;
};
const declaredByTheme = Object.fromEntries(THEMES.map((t) => [t, declarations(themeBlock(t))]));

// 3. Required tokens: every colour the bundle declares, plus the PROPOSED accent-hover.
// A token removed from tokens.json fails here, even though the bundle still declares it.
const NOT_COLOUR = /^(shadow|radius|motion)/;
const required = new Set([
  ...[...declaredByTheme['default-dark'].keys()].filter((n) => !NOT_COLOUR.test(n)),
  'accent-hover',
]);
for (const name of [...required].sort()) {
  if (!tokenByName.has(name)) fail(`required token "${name}" is missing from tokens.json`);
}

// 4. Drift check: every bundle colour that is also a token must match tokens.json.
for (const theme of THEMES) {
  for (const [name, value] of declaredByTheme[theme]) {
    const token = tokenByName.get(name);
    if (token && token.value[theme].toLowerCase() !== value) {
      fail(`bundle.css drifts from tokens.json: --${name} in ${theme} is ${value}, tokens.json says ${token.value[theme]}`);
    }
  }
}

// 4. Every var(--x) in the bundle must be a token or a variable the bundle declares.
// Declarations may sit in any block, such as the :root motion variables outside the theme blocks.
const declaredAnywhere = new Set([...bundle.matchAll(/--([a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const shapeNames = new Set(['spacing', 'radius', 'control'].flatMap((g) => (tokensDoc[g]?.tokens ?? []).map((t) => t.name)));
const referenced = new Set([...bundle.matchAll(/var\(--([a-z0-9-]+)/g)].map((m) => m[1]));
for (const name of referenced) {
  if (!tokenByName.has(name) && !declaredAnywhere.has(name) && !shapeNames.has(name)) fail(`bundle.css uses var(--${name}) but no token or declaration defines it`);
}

// 5. Source files for copies.
const fontFiles = FONT_WEIGHTS.map((w) => requireFile(join(designDir, 'fonts', `Montserrat-${w}.woff2`), `Montserrat ${w} woff2`));
const licencePath = requireFile(join(designDir, 'fonts', 'OFL.txt'), 'fonts/OFL.txt');
const logoDir = join(designDir, 'brand', 'logo', 'master');
const logoFiles = ['kritrim-essence.svg', 'kritrim-signature.svg'].map((f) => requireFile(join(logoDir, f), f));
const faviconSource = requireFile(join(logoDir, 'kritrim-app-icon.svg'), 'kritrim-app-icon.svg');

// 5b. Shared shape and space tokens (same in both themes).
const SHAPE_GROUPS = ['spacing', 'radius', 'control'];
const shapeTokens = SHAPE_GROUPS.flatMap((group) => (tokensDoc[group]?.tokens ?? []).map((t) => ({ ...t, group })));
const shapeSeen = new Set();
for (const t of shapeTokens) {
  if (!t.name || shapeSeen.has(t.name)) fail(`duplicate or unnamed ${t.group} token: ${t.name}`);
  shapeSeen.add(t.name);
  if (!/^\d+(\.\d+)?(px|em|rem)$/.test(String(t.value))) fail(`${t.group} token "${t.name}" must be a length, found ${t.value}`);
}
for (const name of ['space-1', 'space-2', 'space-3', 'space-4', 'space-5', 'space-6', 'space-8', 'radius-sm', 'radius-md', 'control-h', 'control-h-lg']) {
  if (!shapeSeen.has(name)) fail(`required shape token "${name}" is missing from tokens.json`);
}

// 6. Build the stylesheet. Output is deterministic: same inputs, same bytes.
const sourceHash = createHash('sha256').update(tokensRaw).update(bundle).digest('hex').slice(0, 16);
const tokenBlock = (theme) => {
  const lines = uiTokens.map((t) => `  --${t.name}: ${t.value[theme]};`);
  // default-dark is also the first-load theme, so it applies with no data-theme attribute.
  const selector = theme === 'default-dark' ? `:root,[data-theme="${theme}"]` : `[data-theme="${theme}"]`;
  return `${selector} {\n${lines.join('\n')}\n}`;
};
const css = [
  `/* Generated by scripts/build-design.mjs from the Kritrim Web design system. Do not edit.`,
  `   Source hash: ${sourceHash}. Re-run the script to regenerate. */`,
  '',
  tokenBlock('default-dark'),
  '',
  tokenBlock('default-light'),
  '',
  `:root {\n${shapeTokens.map((t) => `  --${t.name}: ${t.value};`).join('\n')}\n}`,
  '',
  bundle.trimEnd(),
  '',
].join('\n');

// 7. Write outputs.
const write = (rel, content) => {
  const path = join(repoRoot, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  return rel;
};
const copy = (src, rel) => {
  const path = join(repoRoot, rel);
  mkdirSync(dirname(path), { recursive: true });
  copyFileSync(src, path);
  return rel;
};

const written = [
  write('public/assets/design/kritrim.css', css),
  ...fontFiles.map((f) => copy(f, `public/assets/fonts/${f.split('/').pop()}`)),
  copy(licencePath, 'public/assets/fonts/OFL.txt'),
  ...logoFiles.map((f) => copy(f, `public/assets/logo/${f.split('/').pop()}`)),
  copy(faviconSource, 'public/favicon.svg'),
];

console.log(`build-design: ${uiTokens.length} UI tokens per theme, ${referenced.size} variables referenced by bundle.css`);
for (const rel of written) console.log(`  wrote ${rel}`);
