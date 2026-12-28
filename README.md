# Kritrim OS

Public site and downloads for Kritrim OS. The source code is private and is not in this repository.

This repository holds the landing page, the install instructions, and the install scripts. Release archives are published on this repository's Releases page.

## Build

The site is a Vite and React app. The design layer (tokens, fonts, logo, stylesheet) is generated from the Kritrim Web design system and committed under `public/assets/`.

```bash
# Regenerate the design layer from a committed checkout of a kritrim-design release
DESIGN_DIR=<path to the release checkout> npm run design
DESIGN_DIR=<same path> npm run design:check

# Leak guard (also runs in CI)
npm run guard

# Type check, build, and write each page's markup into dist/ (readable without JavaScript)
npm run build
```

`npm run build` ends with `scripts/check-address.mjs`, which fails if the contact address appears in one piece, or as a mailto link, in the source or the built site.

`npm run design` fails if a token is missing or a value is malformed, and writes nothing in that case.

## How design reaches the site

`kritrim-design` (private) is the only source for tokens, components, guides, fonts and logo masters. This repository holds only the generated output under `public/`: the compiled stylesheet, font files with their licence, logo SVGs, favicon and built JavaScript.

Flow for a design change:

1. Edit and commit in `kritrim-design`, then tag a release (for example `v0.0.6`).
2. Build the output from a checkout of that tag, not the working tree: `DESIGN_DIR=<path to the tag checkout> npm run design`.
3. Check it: `DESIGN_DIR=<same path> npm run design:check` rebuilds into a temporary folder and compares with `design.lock.json`.
4. Commit the generated output and the updated lock in this repository.

Never commit design source here (`tokens.json`, `design-system.json`, `manifest.json`, component source, `REBUILD.md`, `flow.md`, guides). CI (`scripts/leak-guard.mjs`) checks that the committed output matches the lock and that no forbidden source file is present.

Until release, every push to `main` deploys a review build (`REVIEW=1`): it adds `noindex` and a review banner. To release, run the Pages workflow by hand with **release** ticked. That builds with `RELEASE=1`: no `noindex` or banner, and the build fails on placeholder text, such as the privacy page marker. A later push to `main` deploys a review build again, so change the workflow at release time.
