# Contribuer

## Préparer son environnement

Suivez les instructions du [README](README.md) pour démarrer PostgreSQL, configurer les variables locales et lancer les deux applications. Ne publiez jamais de jetons, mots de passe ou fichiers d'environnement personnels.

## Avant de proposer une modification

1. Identifiez si le changement concerne le site à la racine (`app/`, `components/`, `lib/`), l'API (`api/`), l'observabilité (`monitoring/`) ou l'infrastructure.
2. Gardez les modifications ciblées et respectez les conventions du code existant.
3. Vérifiez le parcours concerné localement et précisez les étapes de reproduction dans la description de votre changement.
4. Pour une modification du modèle de données, examinez le schéma Prisma et prévoyez la migration ainsi que l'impact sur les données existantes.

## Vérifications disponibles

À la racine, `npm run typecheck` vérifie le typage TypeScript et `npm run build` construit le site Next.js. Depuis `api/` (ou via `npm run api:build` à la racine), la commande génère le client Prisma et compile l'API. Ces mêmes vérifications sont exécutées automatiquement dans `.github/workflows/ci.yml`.

Documentez les nouvelles variables d'environnement et les changements de comportement visibles dans les fichiers concernés.