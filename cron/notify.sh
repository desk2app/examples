#!/usr/bin/env bash
# Usage: DESK2APP_API_KEY=... ./notify.sh "Title" "Body"
# Example cron: 0 3 * * * /usr/local/bin/backup.sh || /path/notify.sh "Backup failed" "Check the server"
set -euo pipefail
curl -sS --fail-with-body -X POST https://desk2app.digeo.nl/v1/notifications \
  -H "Authorization: Bearer ${DESK2APP_API_KEY:?set DESK2APP_API_KEY}" \
  -H "Content-Type: application/json" \
  -d "$(python3 -c 'import json,sys; print(json.dumps({"title": sys.argv[1], "body": sys.argv[2] if len(sys.argv) > 2 else ""}))' "$1" "${2:-}")"
echo
