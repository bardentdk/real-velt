# Dépendances

Versions vérifiées depuis le registre npm le 19 juin 2026.

## Runtime

- `next@16.2.9` : App Router et rendu serveur.
- `react@19.2.7` / `react-dom@19.2.7` : interface.
- `@prisma/client@7.8.0` : accès typé PostgreSQL.
- `@prisma/adapter-pg@7.8.0` et `pg@8.22.0` : connexion PostgreSQL directe avec Prisma 7.
- `dotenv@17.4.2` : chargement local des variables dans `prisma.config.ts`.
- `next-auth@4.24.14` et `@auth/prisma-adapter@2.11.2` : fondation d'authentification pour Phase 3.
- `zod@4.4.3` : validation.
- `lucide-react@1.21.0` : icônes.
- `gsap@3.15.0` : animations complexes futures.
- `framer-motion@12.40.0` : interactions d'interface futures.
- `puppeteer@25.1.0` : génération PDF future.
- `nodemailer@7.0.13` : SMTP futur, compatible avec Auth.js.
- `react-hook-form@7.79.0` : formulaires complexes futurs.

## Développement

- `typescript@6.0.3`, strict.
- `eslint@9.39.4` et `eslint-config-next@16.2.9`.
- `prettier@3.8.4`.
- `vitest@4.1.9`, `@testing-library/react@16.3.2`, `jsdom@29.1.1`.
- `prisma@7.8.0`.
- `tsx@4.22.4` pour les scripts TypeScript.

## Politique

- Pas de dépendance de design system complet.
- Pas de bibliothèque CSS utilitaire.
- Pas de Redux tant que l'état serveur, local ou React suffit.
- Toute nouvelle dépendance doit être justifiée dans ce fichier.
