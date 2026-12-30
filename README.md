#  Détours Togo — Tourism & Travel Platform

> A modern, full-stack web application designed for tourism discovery, trip customization, and automated bookings in Togo. Built with **Next.js 15 App Router**, **NestJS 11**, **Prisma ORM**, **PostgreSQL**, and a complete **OpenTelemetry / Prometheus / Grafana** observability stack.

---

##  System Screenshots

<div align="center">
  <img src="public/img/home1.jpg" alt="Détours Togo Hero Banner" width="800" style="border-radius: 8px; margin-bottom: 12px;" />
  <p><em>Hero Banner — Discover Togolese Landmarks at Your Own Pace</em></p>
</div>

<br />

<div align="center">
  <img src="public/img/place1.jpg" alt="Détours Togo Destination Grid" width="800" style="border-radius: 8px; margin-bottom: 12px;" />
  <p><em>Destinations Showcase — Curated Spots with Real-Time Pricing & Itineraries</em></p>
</div>

---

##  Live Demo & Deployment Links

-  **Live Website (Frontend)**: [https://detours-web.onrender.com](https://detours-web.onrender.com)
-  **REST API (Backend)**: [https://detours-api.onrender.com](https://detours-api.onrender.com)
-  **Admin Portal**: [https://detours-web.onrender.com/admin](https://detours-web.onrender.com/admin) *(Authentication Token Required)*

---

##  Architecture Overview & System Workflow

```mermaid
graph TD
    Client[" Client Browser (Next.js 15)"] -->|HTTP / REST| API[" NestJS 11 Backend API"]
    Admin[" Admin Portal (React Admin)"] -->|x-admin-token| API

    API -->|Prisma ORM| DB[(" PostgreSQL 15 Database")]

    subgraph Observability Stack
        API -->|Metrics & Traces| OTel[" OpenTelemetry Collector (4317 / 4318)"]
        OTel --> Prom[" Prometheus (9090)"]
        OTel --> Loki[" Loki Logs (3100)"]
        Prom --> Grafana[" Grafana Dashboards (3001)"]
        Loki --> Grafana
    end
```

### System Components

| Component | Directory | Technology | Description |
| :--- | :--- | :--- | :--- |
| **Frontend Web** | Root (`app/`, `components/`) | Next.js 15, React 19, Tailwind CSS | Public site, responsive UI, booking forms & Admin Portal |
| **Backend API** | `api/` | NestJS 11, Prisma 6, Express | Secure REST API, data validation, reservation engine |
| **Database** | `api/prisma/` | PostgreSQL 15 | Relational data persistence for destinations, departures & bookings |
| **Observability** | `monitoring/`, Root configs | Prometheus, Grafana, OpenTelemetry, Loki | Real-time APM metrics, logs, tracing, and automated alerts |
| **Infrastructure** | Root, `.github/` | Docker, Nginx, Render, GitHub Actions | Containerization, CI/CD pipelines, and automated cloud deployments |

---

##  Key Features

-  **Destination Exploration**: Filter destinations by region (Maritime, Plateaux, Centrale, Kara, Savanes).
-  **Automated Slot Reservation**: 15-minute temporary reservation lock engine for trip departures.
-  **Payment Gateway Integration**: Simulated mobile money flow (Mixx by Yas, Flooz).
-  **Custom Quote Requests**: Dynamic forms for tailored tourist trips.
-  **Built-In Admin Portal**: React-Admin interface to manage destinations, departures, and customer bookings.
-  **Enterprise Observability**: End-to-end metrics, tracing, and logging via OpenTelemetry, Prometheus, and Grafana.

---

##  Quick Start & Local Installation

### Prerequisites
- **Node.js**: `v22.13.0` or higher
- **npm**: `v10.0.0` or higher
- **Docker & Docker Compose**: Installed and running

### 1. Clone the Repository & Configure Environment

```bash
git clone https://github.com/DevOps255/DETOURS.git
cd DETOURS
```

Create local environment configuration files from templates:

```bash
# Copy root environment configuration
cp .env.example .env

# Copy API environment configuration
cp api/.env.example api/.env
```

Ensure your `api/.env` contains the required settings:

```env
PORT=4000
ADMIN_TOKEN=un-secret-long
WEB_ORIGIN=http://localhost:3000
PAIEMENT_SIMULE=1
DATABASE_URL="postgresql://admin:password123@localhost:5432/detours?schema=public"
```

### 2. Start PostgreSQL Database

Start local PostgreSQL container via Docker Compose:

```bash
docker compose up -d
```

### 3. Initialize & Start Backend API

```bash
cd api
npm install
npm run db:migrate
npm run dev
```

*The API server will start on `http://localhost:4000`.*

### 4. Start Frontend Application

In a new terminal window at the project root:

```bash
npm install
npm run dev
```

*The website will be available at `http://localhost:3000` and Admin Portal at `http://localhost:3000/admin`.*

---

##  REST API Documentation

### Public Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/destinations` | List all tourist destinations |
| `GET` | `/destinations/:id` | Retrieve single destination details |
| `GET` | `/departs?destination=:slug` | List available trip departures for a destination |
| `POST` | `/reservations` | Reserve departure slots (held for 15 minutes) |
| `POST` | `/reservations/:id/paiement` | Process simulated payment for a reservation |
| `POST` | `/demandes` | Submit custom quote request |
| `POST` | `/abonnes` | Subscribe to newsletter |

### Admin Endpoints *(Requires Header `x-admin-token: <ADMIN_TOKEN>`)*

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET / POST` | `/admin/destinations` | Retrieve or create destinations |
| `PATCH / DELETE` | `/admin/destinations/:id` | Update or remove a destination |
| `GET / POST` | `/admin/departs` | Manage trip departure schedules |
| `GET / PATCH` | `/admin/reservations` | Review and update booking statuses |
| `GET / PATCH` | `/admin/demandes` | Review and update custom quote requests |

---

##  Observability & Monitoring

To spin up the complete telemetry monitoring stack (Prometheus, Grafana, OpenTelemetry Collector, Loki):

```bash
npm run monitoring:up
```

- **Grafana Dashboard**: [http://localhost:3001](http://localhost:3001) *(Pre-configured "Détours Togo — Supervision Globale" panel)*
- **Prometheus Metrics**: [http://localhost:9090](http://localhost:9090)
- **Loki Log Aggregator**: [http://localhost:3100](http://localhost:3100)
- **OpenTelemetry Collector**: Ports `4317` (gRPC) & `4318` (HTTP)

---

##  Production Deployment

### Render Blueprint (1-Click Automated Deployment)

This repository includes a production-ready `render.yaml` Blueprint definition.

1. Sign in to [Render.com](https://render.com).
2. Click **New +** ➔ **Blueprint**.
3. Connect your GitHub repository.
4. Render will automatically provision:
   - **PostgreSQL Database** (`detours-db`)
   - **NestJS API Service** (`detours-api`) with automatic Prisma migrations (`prisma migrate deploy`)
   - **Next.js Web Service** (`detours-web`)

---

##  License & Credits

- **Original UI Design**: Bedimcode
- **Developed & Maintained by**: Détours Togo Engineering Team
- **License**: MIT License
