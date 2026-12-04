#!/bin/sh
# Pulls the latest website and builds it into .vitepress/dist, where nginx serves it from.
# Run on the web server, in a clone of this repository.
set -eu
cd "$(dirname "$0")/.."
git pull --ff-only
npm ci --no-audit --no-fund
npm run build
echo "the site is up to date"
