#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "Node.js and npm are required. Install the current Node.js LTS release, then run this script again."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Installing THE MARGIN dependencies…"
  npm install
fi

echo "Starting THE MARGIN at http://localhost:5173"
npm run dev -- --host 127.0.0.1
