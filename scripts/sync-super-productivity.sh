#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MANIFEST="$ROOT/.gemini/super-productivity.json"
SYNC="/var/home/fernando/.gemini/antigravity-cli/sp_sync.py"

if [[ ! -f "$MANIFEST" ]]; then
  echo "Manifesto não encontrado: $MANIFEST" >&2
  exit 1
fi

python3 "$SYNC" --manifest "$MANIFEST" --prune "$@"
