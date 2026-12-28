.PHONY: help install dev build typecheck db-up db-down db-migrate monitoring-up monitoring-down prod-up prod-down health

help:
	@echo "Commandes disponibles pour Détours Togo :"
	@echo "  make install         - Installer les dépendances Web (racine) et API (api/)"
	@echo "  make dev             - Lancer le frontend Next.js en développement"
	@echo "  make build           - Compiler le frontend Next.js et le backend NestJS"
	@echo "  make typecheck       - Vérifier le typage TypeScript"
	@echo "  make db-up           - Démarrer PostgreSQL via Docker Compose"
	@echo "  make db-down         - Arrêter PostgreSQL"
	@echo "  make db-migrate      - Exécuter les migrations Prisma"
	@echo "  make monitoring-up   - Démarrer Prometheus, Grafana, Loki et OpenTelemetry"
	@echo "  make monitoring-down - Arrêter la pile d'observabilité"
	@echo "  make prod-up         - Démarrer l'environnement complet de production"
	@echo "  make health          - Vérifier l'état de santé des services"

install:
	npm install
	npm --prefix api install

dev:
	npm run dev

build:
	npm run build
	npm --prefix api run build

typecheck:
	npm run typecheck

db-up:
	docker compose up -d

db-down:
	docker compose down

db-migrate:
	npm --prefix api run db:migrate

monitoring-up:
	docker compose -f docker-compose.yml -f docker-compose.observability.yml up -d

monitoring-down:
	docker compose -f docker-compose.yml -f docker-compose.observability.yml down

prod-up:
	docker compose -f docker-compose.prod.yml up -d --build

prod-down:
	docker compose -f docker-compose.prod.yml down

health:
	node scripts/healthcheck.mjs
