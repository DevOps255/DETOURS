# Détours Togo: Tourism & Travel Platform

Détours Togo is a full-stack web platform designed for tourism discovery, trip customization, and automated bookings in Togo. Built with Next.js 15 App Router, NestJS 11, Prisma 6 ORM, PostgreSQL 15, and an OpenTelemetry, Prometheus, Grafana, and Loki observability stack.

## Live Deployment Links

Public Website: https://detours-web.onrender.com
REST API: https://detours-api.onrender.com
Admin Portal: https://detours-web.onrender.com/admin

## System Architecture

```mermaid
graph TD
    Client["Client Browser (Next.js 15)"] -->|HTTP / REST| API["NestJS 11 Backend API"]
    Admin["Admin Portal (React Admin)"] -->|x-admin-token| API

    API -->|Prisma ORM| DB[("PostgreSQL 15 Database")]

    subgraph Observability Stack
        API -->|Metrics & Traces| OTel["OpenTelemetry Collector (4317 / 4318)"]
        OTel --> Prom["Prometheus (9090)"]
        OTel --> Loki["Loki Logs (3100)"]
        Prom --> Grafana["Grafana Dashboards (3001)"]
        Loki --> Grafana
    end
```

### Components Summary

| Component | Directory | Technology | Function |
| :--- | :--- | :--- | :--- |
| Frontend Web | Root (`app/`, `components/`) | Next.js 15, React 19, CSS | Public site, responsive pages, booking flows, Admin Portal |
| Backend API | `api/` | NestJS 11, Prisma 6, Express | REST API, data validation, departure & booking logic |
| Database | `api/prisma/` | PostgreSQL 15 | Persistent storage for destinations, departures, and reservations |
| Observability | `monitoring/`, Root configs | Prometheus, Grafana, OpenTelemetry, Loki | Real-time metrics, tracing, logging, and alerting |
| Infrastructure | Root, `.github/` | Docker, Nginx, Render, GitHub Actions | Containerization, CI/CD pipelines, and cloud hosting |

## Features

Destination Catalog: Browse destinations filtered by region (Maritime, Plateaux, Centrale, Kara, Savanes).
Automated Slot Locking: Temporary 15-minute slot reservation mechanism for trip departures.
Payment Flow Simulation: Mobile money simulation (Mixx by Yas, Flooz).
Custom Quotes: Dynamic forms for personalized tourist inquiries.
Admin Dashboard: Built-in React-Admin interface for managing destinations, departures, and reservations.
Full Observability: Native APM metrics, logs, and trace collection.

## Local Installation

### Prerequisites

Node.js: v22.13.0 or higher
npm: v10.0.0 or higher
Docker & Docker Compose: Installed and running

### 1. Repository Setup & Environment Configuration

Clone the repository:

```bash
git clone https://github.com/DevOps255/DETOURS.git
cd DETOURS
```

Initialize environment configuration files:

```bash
cp .env.example .env
cp api/.env.example api/.env
```

Verify your `api/.env` settings:

```env
PORT=4000
ADMIN_TOKEN=un-secret-long
WEB_ORIGIN=http://localhost:3000
PAIEMENT_SIMULE=1
DATABASE_URL="postgresql://admin:password123@localhost:5432/detours?schema=public"
```

### 2. Start PostgreSQL Container

```bash
docker compose up -d
```

### 3. Initialize & Launch Backend API

```bash
cd api
npm install
npm run db:migrate
npm run dev
```

The API server runs at http://localhost:4000.

### 4. Launch Frontend Web Application

Open a new terminal at the project root:

```bash
npm install
npm run dev
```

The website runs at http://localhost:3000 and the Admin Portal at http://localhost:3000/admin.

## REST API Reference

### Public Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/destinations` | List all tourist destinations |
| `GET` | `/destinations/:id` | Retrieve single destination details |
| `GET` | `/departs?destination=:slug` | List available trip departure dates |
| `POST` | `/reservations` | Reserve departure slots (held for 15 minutes) |
| `POST` | `/reservations/:id/paiement` | Process simulated payment |
| `POST` | `/demandes` | Submit custom quote request |
| `POST` | `/abonnes` | Subscribe to newsletter |

### Admin Endpoints (Header: `x-admin-token: <ADMIN_TOKEN>`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET / POST` | `/admin/destinations` | Retrieve or create destinations |
| `PATCH / DELETE` | `/admin/destinations/:id` | Update or delete a destination |
| `GET / POST` | `/admin/departs` | Create and manage departure schedules |
| `GET / PATCH` | `/admin/reservations` | Retrieve and update customer reservations |
| `GET / PATCH` | `/admin/demandes` | Retrieve and update custom quote requests |

## Observability Stack

To launch Prometheus, Grafana, OpenTelemetry Collector, and Loki:

```bash
npm run monitoring:up
```

Grafana Dashboards: http://localhost:3001
Prometheus Metrics: http://localhost:9090
Loki Log Aggregator: http://localhost:3100
OpenTelemetry Collector: Ports 4317 (gRPC) & 4318 (HTTP)

## Cloud Deployment

### Render Blueprint

The repository contains a production `render.yaml` Blueprint specification.

1. Connect repository on Render.com.
2. Select New Blueprint.
3. Render automatically provisions PostgreSQL (`detours-db`), API (`detours-api`), and Web (`detours-web`).

## License

Original UI Design: Bedimcode
Project: Détours Togo
License: MIT
