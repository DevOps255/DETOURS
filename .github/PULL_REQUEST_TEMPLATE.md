## Résumé des changements

Décrivez brièvement l'objectif de cette Pull Request.

## Périmètre impacté

- [ ] Frontend Next.js (`app/`, `components/`, `lib/`)
- [ ] Backend NestJS (`api/src/`, `api/prisma/`)
- [ ] Observabilité & Monitoring (`prometheus.yml`, `otel-collector-config.yaml`, `monitoring/`)
- [ ] Infrastructure & CI/CD (`Dockerfile`, `docker-compose*.yml`, `.github/workflows/`)

## Vérifications effectuées

- [ ] `npm run typecheck` et `npm run build` passent à la racine
- [ ] `npm --prefix api run build` passe sans erreur
- [ ] Aucune donnée sensible (`.env`, `ADMIN_TOKEN`) n'est incluse
