# CLAUDE.md

## Project overview

Personal website for Jeremias Erbs (jerryerbs.de, badabam.de redirects here). Static one-page site built with Vite.

## Commands

- `npm start`: dev server
- `npm run build`: production build to `docs/` (served by GitHub Pages, commit it)
- `npm run lint`: ESLint (flat config) + Prettier check
- `npm run format`: Prettier write

## Architecture

- **HTML**: everything in `src/index.html`
- **CSS**: native CSS with nesting, design tokens (colors, light/dark) in `src/css/_tokens.css`, partials in `src/css/_*.css`, entry `src/css/styles.css` (imported from JS). Font: Manrope via `@fontsource-variable/manrope` (self-hosted, no Google requests)
- **JS**: `src/js/main.js`, IntersectionObserver adds `.is-visible` to `[data-animate]` elements; `--delay` and `--duration` set per element
- **Static files**: `public/` (CNAME, icons, manifest, service-worker kill switch `sw.js`)

## Code style

- Prettier: no semicolons, single quotes, 2-space indent, print width 100
