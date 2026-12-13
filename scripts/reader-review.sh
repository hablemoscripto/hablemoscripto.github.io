#!/usr/bin/env bash
# From the repository root. Local classroom fonts keep the comparison offline.
set -eu
export CHROMIUM=${CHROMIUM:-$(command -v chromium)}
export CLASSROOM_FONTS="$PWD/scripts/folio"
if [ -z "${PLAYWRIGHT_CORE:-}" ]; then
  for package in node_modules/playwright-core "$HOME"/.npm/_npx/*/node_modules/playwright-core; do
    if [ -e "$package/package.json" ]; then
      export PLAYWRIGHT_CORE="$(realpath "$package")"
      break
    fi
  done
fi
if [ "$#" -eq 0 ]; then set -- --preview-reader; fi
node scripts/classroom-browser.mjs --reader "$@"
