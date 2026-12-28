# Politique de Sécurité

## Versions prises en charge

| Version | Prise en charge |
| --- | --- |
| `1.x` (branche `main`) | Oui |

## Bonnes pratiques d'exploitation

- Ne commitez jamais de fichiers `.env` ou `.env.local`.
- Renouvelez régulièrement la variable `ADMIN_TOKEN` utilisée pour protéger les routes d'administration (`x-admin-token`).
- Assurez-vous que `PAIEMENT_SIMULE` est désactivé (`0`) sur tout environnement de production exposé au public.
- Surveillez les alertes Prometheus (`monitoring/alerts.yml`) et les rapports d'audit automatisés (`.github/workflows/security.yml`).
