#!/usr/bin/env bash
# Headless end-to-end run over the static build; exits non-zero on any failed check.
# Usage: scripts/e2e-landing.sh [screenshot-folder]   (E2E_OUT=<build> to test another folder than frontend/out)
set -euo pipefail
exec node "$(cd "$(dirname "$0")" && pwd)/e2e/run.mjs" "$@"
