# duumviri-site

The website of [Duumviri](https://github.com/gurupras/duumviri), <https://duumviri.gurupras.me>.
Built with VitePress. Never add screenshots or clips of the game: they show Caesar III artwork.

## Working on it

    npm ci
    npm run dev

## Publishing

Push to `main`, then on the web server run `~/workspace/duumviri/site/deploy/update.sh`. It pulls
and builds the site into `.vitepress/dist`, which nginx serves.

## First set-up of the web server

1. A DNS record for `duumviri.gurupras.me` pointing at the server.
2. `git clone https://github.com/gurupras/duumviri-site ~/workspace/duumviri/site`, then
   `deploy/update.sh` in it.
3. As root: link `deploy/duumviri.gurupras.me.conf` into `/etc/nginx/sites-enabled/`, then
   `nginx -t && systemctl reload nginx`.
