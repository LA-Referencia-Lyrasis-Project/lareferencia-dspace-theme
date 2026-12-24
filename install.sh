#!/usr/bin/env bash

set -euo pipefail

theme_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
if ! command -v node >/dev/null 2>&1; then
    echo "Install the Node.js version required by your DSpace Angular checkout first." >&2
    exit 1
fi

exec node "$theme_dir/scripts/install.cjs" "$theme_dir"
