# Personal website of Jeremias Erbs

Static one-page site, built with [Vite](https://vite.dev). Plain HTML, native CSS (with nesting) and a few lines of JavaScript.

## Setup

Requires Node 22 (see `.nvmrc`).

```shell
npm install
npm start        # dev server with live reload
npm run build    # production build into docs/
npm run lint     # ESLint + Prettier check
```

## Deploy

GitHub Pages serves `docs/` from `master`. Run `npm run build`, commit `docs/` and push.

## Structure

- `src/index.html`: the whole page
- `src/css/`: CSS partials, entry is `styles.css`
- `src/js/main.js`: scroll-in animations and contact tabs
- `public/`: copied as-is (CNAME, icons, manifest, `sw.js`)

`public/sw.js` only exists to remove the service worker that older versions of the site installed. It can be deleted in a year or so.
