#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Bootstrapping Compliance Auditor"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js is not installed. Install Node.js 18+ and rerun." >&2
  exit 1
fi

NODE_MAJOR="$(node -p "process.versions.node.split('.')[0]")"
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "Error: Node.js 18+ is required (found $(node -v))." >&2
  exit 1
fi

if [ -f ".env.local" ]; then
  echo "==> Keeping existing .env.local"
else
  cp .env.example .env.local
  echo "==> Created .env.local from .env.example"
fi

echo "==> Installing dependencies"
npm install

echo
echo "Bootstrap complete."
echo "Next steps:"
echo "  1) Fill in your keys in .env.local"
echo "  2) Run Supabase schema from supabase/schema.sql"
echo "  3) Start the app with: npm run dev"
