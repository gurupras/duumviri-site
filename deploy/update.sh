#!/bin/sh
# Puts the latest published build of the website into ../site, where nginx serves it from.
# Run on the web server, in a clone of this repository.
set -eu
base=$(cd "$(dirname "$0")/.." && pwd)
url=https://github.com/gurupras/duumviri-site/releases/download/site/site.tar.gz
new=$(mktemp -d "$base/site-XXXXXX")
trap 'rm -rf "$new"' EXIT
curl -fsSL -o "$new/site.tar.gz" "$url"
tar -xzf "$new/site.tar.gz" -C "$new"
rm "$new/site.tar.gz"
[ -f "$new/index.html" ]
chmod 755 "$new"
old=$(readlink "$base/site" || true)
ln -sfn "$(basename "$new")" "$base/site"
trap - EXIT
case $old in site-??????) rm -rf "${base:?}/$old" ;; esac
echo "the site is up to date"
