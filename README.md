# duumviri-site

The website of [Duumviri](https://github.com/gurupras/duumviri), <https://duumviri.gurupras.me>.
Built with VitePress. Never add screenshots or clips of the game: they show Caesar III artwork.

## Publishing

A push to `main` builds the site on GitHub and attaches it to the `site` release. On the web
server, in a clone of this repository:

    git pull && deploy/update.sh

## First set-up of the web server

1. A DNS record for `duumviri.gurupras.me` pointing at the server.
2. `git clone https://github.com/gurupras/duumviri-site ~/workspace/duumviri-site`, then
   `deploy/update.sh` in it.
3. As root: link `deploy/duumviri.gurupras.me.conf` into `/etc/nginx/sites-enabled/`, then
   `nginx -t && systemctl reload nginx`.
