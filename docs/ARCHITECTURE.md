# Architecture

## Objectif

Velt est conçu comme une application modulaire : site public, extranet client, administration, CMS interne, documents PDF, emails, analytics first-party et pilotage commercial. La Phase 0 ne livre que le socle.

## Couches

- `src/app` : routes App Router, Server Components par défaut, Route Handlers pour PDF, fichiers, webhooks et API explicites.
- `src/components` : composants visuels sans accès direct aux données.
- `src/features` : logique métier par domaine, services applicatifs, schémas Zod et tests ciblés.
- `src/lib` : adaptateurs techniques isolés pour base, email, PDF, stockage, sécurité, SEO et analytics.
- `prisma` : schéma PostgreSQL, migrations, seed de développement.
- `docs` : décisions, modèle cible, roadmap, SEO, installation et reprise Codex.

## Frontières

- Les composants ne parlent pas à Prisma.
- Les modules publics ne doivent pas importer l'administration.
- La génération PDF reste dans `src/lib/pdf` et les features documents/proposals/proformas.
- Les emails passent par une interface de transport, pas par Nodemailer directement depuis les vues.
- Le stockage expose un contrat commun entre local et S3 compatible.
- Les permissions et l'appartenance client/projet sont revérifiées côté serveur.

## Rendu

- Server Components par défaut.
- Client Components pour menus, modales, formulaires interactifs, animations d'interface et états locaux.
- GSAP sera chargé uniquement sur les pages narratives complexes.
- Framer Motion sera limité aux micro-interactions et transitions de composants.
- Les routes Puppeteer et fichiers utiliseront le runtime Node.

## Hébergement

- Cible : VPS Docker ou plateforme Node compatible.
- Base : PostgreSQL distante ou conteneurisée.
- Fichiers : stockage local en développement, adaptateur S3 compatible en production.
- Secrets : variables d'environnement ou stockage chiffré applicatif, jamais côté client.

## Arborescence cible

```text
src/
  app/
    (public)/
    (auth)/
    (client)/
    (admin)/
    api/
  components/
  features/
  lib/
  styles/
  types/
  config/
prisma/
docs/
tests/
public/
```
