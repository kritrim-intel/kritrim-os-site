# Kritrim OS

Public site and downloads for Kritrim OS. The source code is private and is not in this repository.

This repository holds the landing page, the install instructions, and the install scripts. Release archives are published on this repository's Releases page.

## Build

The site is a Vite and React app. The design layer (tokens, fonts, logo, stylesheet) is generated from the Kritrim Web design system and committed under `public/assets/`.

```bash
# Regenerate the design layer (needs a kritrim-design checkout at v0.0.5 beside this repo)
DESIGN_DIR=../kritrim-design npm run design

# Type check, build, and write each page's markup into dist/ (readable without JavaScript)
npm run build
```

`npm run design` fails if a token is missing or a value is malformed, and writes nothing in that case.

## How design reaches the site

`kritrim-design` (private) is the only source for tokens, components, guides, fonts and logo masters. This repository holds only the generated output under `public/`: the compiled stylesheet, font files with their licence, logo SVGs, favicon and built JavaScript.

Flow for a design change:

1. Edit and commit in `kritrim-design`, then tag a release (for example `v0.0.6`).
2. Build the output from a checkout of that tag, not the working tree: `DESIGN_DIR=<path to the tag checkout> npm run design`.
3. Check the output against `design.lock.json` (planned: `design:check`).
4. Commit the generated output and the updated lock in this repository.

Never commit design source here (`tokens.json`, `design-system.json`, `manifest.json`, component source, `REBUILD.md`, `flow.md`, guides). Planned CI checks: the committed output matches the lock, and no forbidden source file is present.

The review deploy is a build with `REVIEW=1`. It adds `noindex` and a review banner. The production build fails if `noindex` or placeholder text is present.
