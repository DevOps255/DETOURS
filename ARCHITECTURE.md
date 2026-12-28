# Architecture

## Vue d'ensemble

```text
Navigateur ──> Nginx (nginx.conf) ──> Site Next.js (racine) ──> API NestJS (api/) ──> PostgreSQL
                                              │                         │
                                       Administration           Prisma / schéma
                                              │                         │
                                              └──> OpenTelemetry / Prometheus / Loki / Grafana
```

Le site affiche les destinations et permet de demander un devis ou de réserver un départ. L'administration utilise la même API pour gérer les données ; ses requêtes protégées utilisent l'en-tête `x-admin-token`.

## Organisation du dépôt

| Chemin | Contenu |
| --- | --- |
| `app/` | Pages publiques Next.js, réservation et administration |
| `components/` | Composants d'interface React |
| `lib/` | Client API et données utilisées par le site |
| `public/` | Images, vidéos et ressources statiques |
| `api/src/` | Contrôleurs, validation, services et accès à la base |
| `api/prisma/schema.prisma` | Modèles PostgreSQL et génération du client Prisma |
| `.github/workflows/` | Pipelines CI (`ci.yml`), CD (`cd.yml`) et audit de sécurité (`security.yml`) |
| `monitoring/` | Règles d'alerte Prometheus et tableaux de bord Grafana |
| `prometheus.yml`, `otel-collector-config.yaml`, `loki-config.yaml` | Configurations d'observabilité (métriques, traces, logs) |
| `docker-compose.yml`, `docker-compose.observability.yml`, `docker-compose.prod.yml` | Orchestration locale, observabilité et production |
| `Dockerfile`, `api/Dockerfile`, `nginx.conf`, `render.yaml` | Conteneurisation, reverse proxy et déploiement Render |

## Parcours de réservation

1. Le site charge les destinations et les départs disponibles auprès de l'API.
2. Une réservation en attente bloque des places pendant 15 minutes.
3. Le paiement disponible dans le projet est une simulation activée par `PAIEMENT_SIMULE=1` ; il ne traite pas d'argent réel.

## Données

Prisma décrit les destinations, départs, réservations, demandes et abonnés. Au démarrage, l'API crée des destinations et des départs d'exemple lorsque les tables correspondantes sont vides. Le script `api/src/migrate.ts` permet l'import depuis une ancienne base SQLite ; consultez son contenu et sauvegardez vos données avant de l'utiliser.