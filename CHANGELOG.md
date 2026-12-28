# Journal des modifications (Changelog)

## [1.0.0] - 2026-12-27

### Ajouté
- Remontée de l'application Next.js (`app/`, `components/`, `lib/`, `public/`) directement à la racine du dépôt.
- Pipeline CI/CD GitHub Actions (`.github/workflows/ci.yml`, `cd.yml`, `security.yml`) et configuration Dependabot.
- Pile d'observabilité complète (`docker-compose.observability.yml`, `prometheus.yml`, `otel-collector-config.yaml`, `loki-config.yaml`, `monitoring/`).
- Conteneurisation de production multi-étapes (`Dockerfile`, `api/Dockerfile`, `docker-compose.prod.yml`, `nginx.conf`).
- Outillage développeur et automatisation (`Makefile`, `scripts/healthcheck.mjs`, `scripts/backup-db.sh`).
