#!/usr/bin/env bash
# Nightly backup of the IGCC 2.0 database (enquiries, courses, admin users).
# Cron: 30 1 * * * /opt/igcc/deploy/backup.sh >> /var/log/igcc-backup.log 2>&1
# Copy the backup folder off the server too (e.g. rclone to cloud storage).
set -euo pipefail
cd "$(dirname "$0")"
DIR=${BACKUP_DIR:-/var/backups/igcc}
KEEP_DAYS=${KEEP_DAYS:-30}
mkdir -p "$DIR"
FILE="$DIR/igcc-$(date +%Y%m%d-%H%M).sql.gz"
# No -f: compose uses docker-compose.yml, or COMPOSE_FILE from .env (igcc-one setup).
docker compose --env-file .env exec -T db pg_dump -U igcc --no-owner igcc | gzip > "$FILE"
find "$DIR" -name 'igcc-*.sql.gz' -mtime +"$KEEP_DAYS" -delete
echo "Backup written: $FILE"
