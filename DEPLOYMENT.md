# Déploiement

## Render

Le fichier `render.yaml` décrit une base PostgreSQL et deux services Node : `detours-api` et `detours-web`. Depuis Render, créez un Blueprint relié au dépôt pour utiliser cette configuration.

L'API utilise `DATABASE_URL`, `ADMIN_TOKEN` et `WEB_ORIGIN` ; le site utilise `NEXT_PUBLIC_API_URL`. Vérifiez les valeurs effectives après création des services, en particulier que les adresses utilisées par le site et par CORS correspondent bien aux URL publiques complètes. Le jeton d'administration est généré dans la configuration Render : récupérez-le dans les paramètres du service API et conservez-le secret.

Le démarrage configuré pour l'API exécute `prisma migrate deploy`. Assurez-vous que les migrations nécessaires sont présentes et adaptées à la base cible avant de déployer : le schéma Prisma seul ne crée pas automatiquement les tables avec cette commande.

## Avant ouverture au public

- Le Blueprint active actuellement `PAIEMENT_SIMULE=1` : désactivez cette option en production. Sans intégration de paiement réelle, l'API refuse alors les demandes de paiement.
- Remplacez les images et vidéos provisoires, vérifiez les descriptions, les prix et les coordonnées.
- Prévoyez des sauvegardes régulières de PostgreSQL et testez leur restauration.
- Vérifiez les accès administrateur et ne communiquez jamais le jeton publiquement.

Les logos de paiement peuvent être placés dans `public/paiement/mixx.png` et `public/paiement/flooz.png`.