#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/../.."
for p in node_modules/playwright-core ~/.npm/_npx/*/node_modules/playwright-core; do
 if [[ -f $p/package.json ]]; then export PLAYWRIGHT_CORE=${PLAYWRIGHT_CORE:-$(realpath "$p")}; break; fi
done
node scripts/phase-3c2/check.mjs "$@"
