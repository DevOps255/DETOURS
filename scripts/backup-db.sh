#!/usr/bin/env sh
set -eu

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="detours_backup_${TIMESTAMP}.sql"

echo "Création de la sauvegarde PostgreSQL vers ${BACKUP_FILE}..."
docker exec detours_db pg_dump -U admin -d detours > "${BACKUP_FILE}"
echo "Sauvegarde terminée : ${BACKUP_FILE}"
