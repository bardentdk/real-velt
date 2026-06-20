# Instructions permanentes Velt

## Socle

- Stack obligatoire : Next.js App Router, React, TypeScript strict, Prisma, PostgreSQL, CSS Modules, CSS global maison, Sora via `next/font`.
- Dépendances imposées : Lucide React, GSAP, Framer Motion, Puppeteer, Zod, Nodemailer, Vitest, React Testing Library.
- Interdits : Tailwind, Bootstrap, thème acheté, CMS externe, données fictives présentées comme réelles, secrets côté client, garantie de première position Google.
- Paquetage : `pnpm` uniquement, versions exactes, pas de régénération du lockfile sans changement de dépendance.

## Structure

- Routes : `src/app`.
- UI générique : `src/components/ui`.
- Layouts et blocs spécialisés : `src/components/layout`, `src/components/marketing`, `src/components/forms`, `src/components/feedback`.
- Logique métier : `src/features/<domaine>`.
- Services techniques : `src/lib/<service>`.
- Styles globaux : `src/styles`.
- Modèle et migrations : `prisma`.
- Documentation de reprise : `docs`.

## Qualité

- Privilégier les Server Components.
- Client Components uniquement pour interaction réelle.
- Aucun composant ne doit appeler Prisma directement.
- Les validations partagées utilisent Zod.
- Les actions sensibles devront vérifier les permissions côté serveur et produire un audit.
- Les changements doivent rester petits, localisés et documentés dans `docs/DECISIONS.md` lorsqu'ils structurent le projet.

## CSS et accessibilité

- Utiliser Sora partout.
- Garder un fond blanc/émeraude premium, lisible et performant.
- CSS personnalisé, tokens dans `src/styles/tokens.css`, reset dans `reset.css`, typographie dans `typography.css`.
- Prévoir `prefers-reduced-motion`, focus visible, navigation clavier, structure sémantique et états accessibles.

## Commandes

- `pnpm dev`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm prisma:validate`
- `pnpm db:migrate`
- `pnpm db:seed`
- `pnpm healthcheck`

## Discipline de contexte

- Lire uniquement les fichiers utiles à la tâche en cours.
- Ne pas relire tout le cahier des charges : utiliser les documents de `docs/`.
- Avancer par lots testables.
- Mettre à jour la roadmap après chaque lot.
- Arrêter l'implémentation au périmètre annoncé.
