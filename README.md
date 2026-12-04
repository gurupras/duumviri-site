# duumviri-site

The website of [Duumviri](https://github.com/gurupras/duumviri), <https://gurupras.github.io/duumviri-site/>.
Built with VitePress. The home page is `.vitepress/theme/components/Home.vue`.

The stills and clips in `public/media` show Caesar III artwork. Keep them few and short, showing only
the game: no player names, addresses, file paths or desktops, and never any of the game's files.

## Working on it

    npm ci
    npm run dev

`npm run icons` rewrites the bundled icons after the list in `scripts/icons.mjs` changes.

## Publishing

Push to `main`. GitHub Actions builds the site and publishes it to GitHub Pages.
