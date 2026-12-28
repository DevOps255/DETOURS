# Détours

Site d'agence de voyages dédié à la découverte du Togo : destinations, demandes de devis et réservations, avec un espace d'administration, une API NestJS/Prisma et une pile complète d'observabilité.

## En un coup d'œil

| Composant | Emplacement | Technologie | Rôle |
| --- | --- | --- | --- |
| Frontend Web | Racine (`app/`, `components/`, `lib/`, `public/`) | Next.js 15, React 19 | Site public et panneau d'administration |
| Backend API | `api/` | NestJS 11, Prisma | API REST, réservations et accès aux données |
| Base de données | `docker-compose.yml` | PostgreSQL 15 | Destinations, départs, réservations et demandes |
| Observabilité | `docker-compose.observability.yml`, `monitoring/` | Prometheus, Grafana, OpenTelemetry, Loki | Métriques, traces, journaux et alertes |
| CI/CD & Infra | `.github/workflows/`, `Dockerfile`, `nginx.conf` | GitHub Actions, Docker, Nginx, Render | Vérification continue et déploiement |

Le paiement est **simulé** en développement (`PAIEMENT_SIMULE=1`) : aucune transaction réelle n'est effectuée. Consultez [DEPLOYMENT.md](DEPLOYMENT.md) avant toute mise en ligne.

## Démarrage local

Prérequis : Node.js 22.13 ou supérieur, npm et Docker Compose.

1. Démarrez PostgreSQL depuis la racine :

   ```sh
   docker compose up -d
   ```

2. Copiez `api/.env.example` vers `api/.env` et `.env.local.example` vers `.env.local`. Dans `api/.env`, renseignez un `ADMIN_TOKEN` personnel et une `DATABASE_URL` compatible avec `docker-compose.yml` :

   ```text
   DATABASE_URL="postgresql://admin:password123@localhost:5432/detours?schema=public"
   ```

3. Installez et initialisez l'API :

   ```sh
   cd api
   npm install
   npm run db:migrate
   npm run dev
   ```

4. Dans un autre terminal, démarrez le site directement depuis la racine :

   ```sh
   npm install
   npm run dev
   ```

Le site est accessible sur <http://localhost:3000>, l'administration sur <http://localhost:3000/admin> et l'API sur <http://localhost:4000>. Le mot de passe de l'administration est la valeur de `ADMIN_TOKEN`.

## Observabilité (Prometheus, Grafana, OpenTelemetry, Loki)

Pour démarrer la pile d'observabilité en complément de PostgreSQL :

```sh
npm run monitoring:up
```

- **Prometheus** : <http://localhost:9090> (`prometheus.yml`, `monitoring/alerts.yml`)
- **Grafana** : <http://localhost:3001> (tableau de bord pré-provisionné *Détours Togo — Supervision Globale*)
- **OpenTelemetry Collector** : ports OTLP `4317` (gRPC) et `4318` (HTTP) (`otel-collector-config.yaml`)
- **Loki** : <http://localhost:3100> (`loki-config.yaml`)

## Documentation

- [Architecture](ARCHITECTURE.md) — organisation de la racine, de l'API et de l'observabilité.
- [Contribution](CONTRIBUTING.md) — installation, CI et bonnes pratiques.
- [Déploiement](DEPLOYMENT.md) — configuration Render, Docker Compose de production et sécurité.
- [Sécurité](SECURITY.md) — politique de sécurité et bonnes pratiques d'exploitation.
- [Changelog](CHANGELOG.md) — historique des versions.

## Crédits

Design original : Bedimcode.
