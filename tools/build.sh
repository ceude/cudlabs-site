#!/usr/bin/env bash
# Builds the deployable site into _site/: this repo's pages plus a copy of every
# mini app (tools/minis.txt) under /mini/<slug>/. Each app keeps living in its own
# repository; this only copies what a browser needs.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf _site _src && mkdir -p _site _src
tar -cf - --exclude ./.git --exclude ./.github --exclude ./tools --exclude ./_site --exclude ./_src . | tar -C _site -xf -
: > _site/mini/versions.txt
grep -vE '^\s*(#|$)' tools/minis.txt | while read -r slug repo; do
  git clone -q --depth 1 "https://github.com/$repo" "_src/$slug"
  echo "$slug $(git -C "_src/$slug" rev-parse HEAD)" >> _site/mini/versions.txt
  mkdir -p "_site/mini/$slug"
  tar -C "_src/$slug" -cf - --exclude ./.git --exclude ./.github --exclude './README*' --exclude '*.py' --exclude '*.sql' \
    --exclude ./supabase --exclude ./scan --exclude ./scripts --exclude ./test.html --exclude ./requirements.txt . \
    | tar -C "_site/mini/$slug" -xf -
  # cud.labs top bar on every mini app except Ninni (full-screen app)
  if [ "$slug" != "ninni" ]; then
    perl -0pi -e 's{(<body\b[^>]*>)}{$1<script src="/mini/cudbar.js"></script>}i' "_site/mini/$slug/index.html"
    grep -q 'mini/cudbar.js' "_site/mini/$slug/index.html" || { echo "cudbar not inserted in $slug" >&2; exit 1; }
  fi
done
rm -rf _src
cat _site/mini/versions.txt
