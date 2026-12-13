#!/usr/bin/env bash
set -eu
export CHROMIUM=${CHROMIUM:-$(command -v chromium)}
if [ -z "${PLAYWRIGHT_CORE:-}" ]; then
 for package in node_modules/playwright-core "$HOME"/.npm/_npx/*/node_modules/playwright-core; do
   if [ -e "$package/package.json" ]; then export PLAYWRIGHT_CORE="$(realpath "$package")"; break; fi
 done
fi
node scripts/lectura/start.mjs "$@"
