#!/usr/bin/env bash
# Rebuilds vendor/three.min.js with only the three.js classes listed in tools/three-entry.js
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
(cd "$tmp" && npm init -y >/dev/null && npm i -s three@0.170.0 esbuild@0.24 >/dev/null)
cp tools/three-entry.js "$tmp/entry.js"
"$tmp/node_modules/.bin/esbuild" "$tmp/entry.js" --bundle --minify --format=esm --legal-comments=none --outfile=vendor/three.min.js
