# Détours
Travel agency website for Togo: Next.js (`web`) and NestJS (`api`). Node 22.13 or higher.

## Local Development
1. Start the PostgreSQL database:
   ```bash
   docker-compose up -d
   ```

2. Configure environment variables:
   - In `api/`, create a `.env` file (copy from `.env.example`). Ensure `DATABASE_URL` points to your PostgreSQL instance.
   - In `web/`, create a `.env.local` file (copy from `.env.local.example`).

3. Initialize the database:
   ```bash
   cd api
   npm install
   npm run db:migrate
   # Optional: import data from the old SQLite file
   npm run db:import-sqlite
   ```

4. Launch the servers:
   - API: `cd api && npm run dev`
   - Web: `cd web && npm install && npm run dev`

Site: http://localhost:3000. Admin Panel: http://localhost:3000/admin.
The default password is the one defined in `ADMIN_TOKEN`.

## Deployment on Render
This project is configured for one-click deployment on **Render** via the `render.yaml` file.

1. Push your code to GitHub or GitLab.
2. On Render, go to **Blueprints** and connect your repository.
3. Render will automatically create:
   - A PostgreSQL database.
   - The Backend service (API) running NestJS.
   - The Frontend service (Web) running Next.js.
4. Environment variables (`DATABASE_URL`, `NEXT_PUBLIC_API_URL`, etc.) are configured automatically.
5. Once deployed, retrieve the `ADMIN_TOKEN` value from the `detours-api` service settings on Render to log into the admin panel.

## Déploiement sur Render
Ce projet est configuré pour être déployé en un clic sur **Render** via le fichier `render.yaml`.

1. Poussez votre code sur GitHub ou GitLab.
2. Sur Render, allez dans **Blueprints** et connectez votre dépôt.
3. Render créera automatiquement :
   - Une base de données PostgreSQL.
   - Le service Backend (API) sous NestJS.
   - Le service Frontend (Web) sous Next.js.
4. Les variables d'environnement (`DATABASE_URL`, `NEXT_PUBLIC_API_URL`, etc.) sont configurées automatiquement.
5. Une fois déployé, récupérez la valeur de `ADMIN_TOKEN` dans les réglages du service `detours-api` sur Render pour vous connecter à l'admin.

## Architecture
- **Database:** PostgreSQL (managed via Prisma).
- **Containerization:** Docker Compose for local development, Render Blueprint for production.
- **Migration:** `api/src/migrate.ts` script included to facilitate the transition from SQLite to PostgreSQL.

## Before Going Live
- Replace photos in `web/public/img` (they are currently placeholders). Destinations managed in the admin accept filenames (e.g., `my_photo.jpg`) or full URLs.
- Choose names and prices (`web/lib/data.ts`), currently invented; replace the video (`web/public/video`), validate destination texts, add real contact info.
- Regularly backup the PostgreSQL database.

Original Design: Bedimcode.

## Payment
Simulated: no real money is processed. Do not set `PAIEMENT_SIMULE` in production. Place official logos in `web/public/paiement/mixx.png` and `flooz.png`.
