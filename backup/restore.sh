#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
SNAPSHOT="$SCRIPT_DIR/pre-comic-ui-snapshot.tar.gz"

if [ ! -f "$SNAPSHOT" ]; then
  echo "ERROR: Backup snapshot not found at $SNAPSHOT"
  exit 1
fi

echo "Restoring Compound Awesome Co. from pre-comic-UI backup..."
cd "$REPO_ROOT"
tar -xzf "$SNAPSHOT" --no-same-owner

echo "Restore complete!"
echo ""
echo "Next steps to restart the site:"
echo "  1. npm install"
echo "  2. npm run build"
echo "  3. npm start   (or push to main to trigger Vercel redeploy)"
