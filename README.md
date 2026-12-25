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
