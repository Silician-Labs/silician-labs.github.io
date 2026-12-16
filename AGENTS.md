# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.
`CLAUDE.md` imports it, so edit only this file.

## What this is

Website of Silician Labs, https://silicianlabs.com: Astro 7 static HTML, with React only for the contact
form. It also hosts the privacy and support pages used by the store listings.

## Commands

Use the Node version in `.nvmrc`.

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # types, including missing translations
npm run build
npm run preview
```

There are no tests. **Every push to `main` deploys the site** through GitHub Pages, so run `check` and
`build` first.

## Architecture

- **Languages:** English is the default without a prefix, and Spanish is under `/es/`. Every page must exist
  in both `src/pages/` and `src/pages/es/`, because the language switcher and `hreflang` link to the other
  version. Interface text is in `src/i18n/ui.ts`; long legal text is written in each page. Keep
  `src/i18n/index.ts` in sync with `astro.config.mjs`.
- **Projects:** one Markdown file per app in `src/content/projects/`, validated by
  `src/content.config.ts`. Spanish fields (`*_es`) fall back to English.
- **Styles:** plain CSS with the design tokens in `src/styles/global.css`.
- **Contact form:** `ContactForm.tsx` posts to Web3Forms with `PUBLIC_WEB3FORMS_KEY`, set in `.env` locally
  and as a GitHub repository variable for deploys. The key is public by design.

## Constraints

- Do not move or rename URLs under `/apps/<slug>/`: they are registered in Google Play and App Store Connect.
- The repository must stay public, or GitHub Pages stops serving the site.
- Read `DESIGN.md` before visual changes and `PRODUCT.md` before changing copy. The blue `#007fff` is fixed.
- `PENDING.md` tracks open work. Update it when an item is finished.
