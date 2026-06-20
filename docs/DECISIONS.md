# Décisions

## 0001 - Gestionnaire de paquets

- Problème : le cahier demande des validations `pnpm` et des dépendances verrouillées.
- Décision : utiliser `pnpm@11.8.0` via Corepack.
- Raison : installation reproductible, lockfile compact, cohérence avec les commandes attendues.
- Conséquence : toutes les commandes projet passent par `pnpm`.

## 0002 - Versions initiales

- Problème : utiliser des versions stables et compatibles au moment de l'initialisation.
- Décision : résoudre les versions depuis le registre npm le 19 juin 2026, puis ajuster les paquets aux contraintes peer réelles.
- Raison : éviter les plages flottantes, les versions canary et les incompatibilités de plugins.
- Conséquence : toute mise à jour future doit être volontaire et documentée.

## 0003 - Authentification

- Problème : le cahier demande Auth.js ou compatible App Router, mais l'auth complète relève de la Phase 3.
- Décision : déclarer `next-auth` et l'adaptateur Prisma en Phase 0, sans implémenter les flux.
- Raison : préparer le modèle et les dépendances sans ouvrir une fonctionnalité hors phase.
- Conséquence : la configuration réelle d'authentification sera faite en Phase 3.

## 0004 - Prisma et modèle initial

- Problème : le modèle cible est vaste et couvre tout le futur produit.
- Décision : créer un schéma Prisma initial orienté fondations, avec les entités critiques et les enums structurants.
- Raison : permettre les validations et migrations futures sans prétendre livrer toutes les fonctionnalités métier.
- Conséquence : `docs/DATA_MODEL.md` reste la référence complète pour enrichir le schéma par lots.

## 0005 - Page de diagnostic

- Problème : la Phase 0 demande une page de diagnostic locale.
- Décision : créer `/diagnostic` avec métadonnée `noindex` et des statuts non sensibles.
- Raison : vérifier le socle sans exposer de secrets.
- Conséquence : cette page devra être protégée ou retirée avant mise en production publique.

## 0006 - Puppeteer

- Problème : Puppeteer peut télécharger un navigateur lors de l'installation.
- Décision : conserver `puppeteer` comme dépendance obligatoire et documenter `PDF_BROWSER_EXECUTABLE_PATH`.
- Raison : respecter le cahier tout en gardant les routes PDF pour une phase ultérieure.
- Conséquence : l'environnement de production devra fournir les dépendances système du navigateur.

## 0007 - Prisma 7 et PostgreSQL

- Problème : Prisma 7 ne lit plus l'URL de connexion depuis `schema.prisma` et demande un adapter pour les connexions directes.
- Décision : déplacer `DATABASE_URL` dans `prisma.config.ts` et utiliser `@prisma/adapter-pg` avec `pg`.
- Raison : rester sur la version stable récente sans contourner le changement de configuration.
- Conséquence : le client Prisma est instancié avec un adapter PostgreSQL.

## 0008 - Scripts de build pnpm

- Problème : pnpm 11 bloque les scripts d'installation natifs sans approbation explicite.
- Décision : autoriser Prisma, esbuild, sharp et unrs-resolver, mais refuser le script Puppeteer en Phase 0.
- Raison : les premiers sont nécessaires au build ou à la validation, tandis que Puppeteer téléchargerait un navigateur hors périmètre immédiat.
- Conséquence : la phase PDF devra fournir ou configurer le navigateur via `PDF_BROWSER_EXECUTABLE_PATH`.

## 0009 - Phase 1 par tranche

- Problème : la Phase 1 contient beaucoup de pages, composants et animations.
- Décision : livrer d'abord le layout public, les primitives UI, l'accueil et des pages principales statiques.
- Raison : valider la structure et le ton avant de détailler chaque page ou d'ajouter des animations.
- Conséquence : les pages créées sont volontairement sobres et devront être enrichies par lots.

## 0010 - Pages légales provisoires

- Problème : le site doit prévoir les pages légales sans inventer les informations manquantes.
- Décision : créer des pages placeholders explicites, reliées au footer, avec `noindex`.
- Raison : préparer la structure tout en évitant de publier un contenu juridique incomplet comme définitif.
- Conséquence : ces pages devront être complétées via l'onboarding ou le CMS avant production.

## 0011 - Interactions accessibles avant animations

- Problème : la Phase 1 prévoit interactions et animations, mais les comportements accessibles doivent rester prioritaires.
- Décision : créer d'abord des onglets et un accordéon accessibles, testés au clavier et aux attributs ARIA.
- Raison : disposer de primitives fiables avant d'ajouter des animations GSAP ou Framer Motion.
- Conséquence : les animations futures devront respecter ces comportements et `prefers-reduced-motion`.

## 0012 - Animation progressive

- Problème : la Phase 1 demande des animations, mais elles ne doivent pas dégrader l'accessibilité ni précéder la structure.
- Décision : ajouter un composant `Reveal` léger avec Framer Motion après enrichissement des pages, sans animer les contrôles eux-mêmes.
- Raison : conserver les onglets, accordéons et checklists stables tout en améliorant l'entrée visuelle des sections.
- Conséquence : les animations complexes GSAP restent hors de ce lot et devront être validées visuellement.

## 0013 - Chargement Sora sans `next/font`

- Problème : `next/font/google` bloque le build en environnement sandboxé sans accès à Google Fonts.
- Décision : charger Sora via `@import` CSS temporaire.
- Raison : permettre les builds hors réseau tout en conservant Sora dans l'interface.
- Conséquence : l'auto-hébergement optimisé par `next/font` devra être revu plus tard avant production.

## 0014 - Pages locales et JSON-LD par page

- Problème : les pages locales doivent couvrir les intentions utiles sans duplication artificielle ni promesse SEO.
- Décision : centraliser les contenus locaux dans `public-content.ts`, créer huit routes dédiées et générer WebPage, Service, FAQPage et BreadcrumbList depuis des helpers typés.
- Raison : garantir des pages cohérentes, testables et maintenables sans copier le balisage structuré dans chaque route.
- Conséquence : toute nouvelle page locale devra ajouter son contenu source, sa route, ses métadonnées et les tests de cohérence.

## 0015 - Préparation CMS, preview et redirections

- Problème : la Phase 2 demande CMS, blog, previews et redirections, mais l'admin authentifiée relève des phases suivantes.
- Décision : préparer les modèles de collections, les routes de preview protégées par `CMS_PREVIEW_SECRET` et les redirections centralisées sans créer d'interface admin.
- Raison : poser les contrats techniques avant l'authentification, les permissions et les écrans de gestion.
- Conséquence : les previews restent limitées aux chemins publics administrables, et les redirections initiales restent temporaires jusqu'à validation production.

## 0016 - 404 et route ressource sans contenu factice

- Problème : la Phase 2 doit préparer les ressources détaillées, mais aucun article réel n'est encore administrable.
- Décision : ajouter une page 404 utile et créer `/ressources/[slug]` avec `generateStaticParams()` vide, `dynamicParams = false` et `noindex`.
- Raison : préparer le routage sans publier de contenu inventé ni ouvrir une indexation prématurée.
- Conséquence : les ressources détaillées devront être branchées au CMS avant publication.

## 0017 - Centre SEO diagnostic

- Problème : le centre SEO ne doit pas dépendre d'une future interface admin pour valider les fondations actuelles.
- Décision : créer `/diagnostic/seo` en `noindex`, alimenté par un module d'audit testable.
- Raison : contrôler sitemap, robots, métadonnées, JSON-LD, pages locales, redirections et previews sans exposer de données sensibles.
- Conséquence : les contrôles avancés liés au CMS, aux images et aux liens internes seront ajoutés après les contenus administrables.

## 0018 - Header compact et home orientée contexte

- Problème : le header et le hero de la page d'accueil occupaient trop d'espace et diluaient le message principal.
- Décision : limiter la navigation visible aux entrées commerciales principales, raccourcir le CTA et réduire la densité texte du hero.
- Raison : rendre la première vue plus responsive, plus lisible et plus adaptée à un studio digital réunionnais orienté PME, outils métier et automatisations.
- Conséquence : les entrées secondaires restent accessibles via les pages et le footer, tandis que l'en-tête privilégie la conversion et la compréhension rapide.

## 0019 - Images locales pour les pages publiques

- Problème : le site manquait de visuels concrets pour soutenir le positionnement.
- Décision : ajouter des illustrations bitmap générées localement dans `public/images`, centraliser leur registre et les intégrer avec `next/image` sur les pages publiques rendues.
- Raison : disposer d'images adaptées au sujet de l'application sans dépendre d'un CDN, d'assets externes ou de contenus client inventés.
- Conséquence : les images sont sobres, sans texte incrusté, avec alt texts descriptifs, testées comme fichiers locaux, et pourront être remplacées plus tard par des visuels de marque définitifs.

## 0020 - Mix illustrations et photos réelles

- Problème : les illustrations seules donnaient un rendu trop abstrait et manquaient d'incarnation.
- Décision : conserver les illustrations pour expliquer les offres et ajouter des sections photo réelles via Unsplash, centralisées dans `photo-assets.ts`.
- Raison : obtenir un site plus crédible, plus vivant et plus proche des situations de travail visées, sans inventer de clients ni de réalisations.
- Conséquence : les pages combinent désormais héros illustrés et sections photo contextuelles ; la production devra remplacer ou valider ces sources avant un lancement définitif si une charte photo propriétaire est prévue.
