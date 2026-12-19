# Détours
Site d’agence de voyage au Togo : Next.js (`web`) et NestJS (`api`). Node 22.13 ou plus.

## Lancement local
1. Lancez la base de données PostgreSQL :
   ```bash
   docker-compose up -d
   ```

2. Configurez les variables d’environnement :
   - Dans `api/`, créez un fichier `.env` (copiez `.env.example`). Assurez-vous que `DATABASE_URL` pointe vers votre instance PostgreSQL.
   - Dans `web/`, créez un fichier `.env.local` (copiez `.env.local.example`).

3. Initialisez la base de données :
   ```bash
   cd api
   npm install
   npm run db:migrate
   # Optionnel : importer les données depuis l'ancien fichier SQLite
   npm run db:import-sqlite
   ```

4. Lancez les serveurs :
   - API : `cd api && npm run dev`
   - Web : `cd web && npm install && npm run dev`

Site : http://localhost:3000. Panel Admin : http://localhost:3000/admin.
Le mot de passe par défaut est celui défini dans `ADMIN_TOKEN`.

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
- **Base de données :** PostgreSQL (géré via Prisma).
- **Conteneurisation :** Docker Compose pour le développement local, Render Blueprint pour la production.
- **Migration :** Script `api/src/migrate.ts` inclus pour faciliter le passage de SQLite à PostgreSQL.

## Avant la mise en ligne
- Remplacer les photos de `web/public/img` (ce sont celles du modèle). Les destinations gérées dans l'admin acceptent des noms de fichiers (ex: `ma_photo.jpg`) ou des URLs complètes.
- Choisir le nom et les prix (`web/lib/data.ts`), inventés pour l’instant ; remplacer la vidéo (`web/public/video`), faire valider les textes des destinations, ajouter les vrais contacts.
- Sauvegarder régulièrement la base de données PostgreSQL.

Design d’origine : Bedimcode.

## Paiement
Simulé : aucun argent ne circule. Ne pas définir `PAIEMENT_SIMULE` en production. Placer les logos officiels dans `web/public/paiement/mixx.png` et `flooz.png`.
