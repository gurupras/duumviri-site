# duumviri-site

The website of [Duumviri](https://github.com/gurupras/duumviri), <https://duumviri.gurupras.me>.
Built with VitePress. Never add screenshots or clips of the game: they show Caesar III artwork.

## Working on it

    npm ci
    npm run dev

## Publishing

Push to `main`. GitHub Actions builds the site and publishes it to GitHub Pages.

The custom domain is set in the repository's Pages settings, with a DNS `CNAME` record for
`duumviri.gurupras.me` pointing at `gurupras.github.io`.
