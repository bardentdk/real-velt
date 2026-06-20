# Roadmap

## Phase 0 - Initialisation et architecture

Statut : terminée.

Critères d'acceptation :

- Projet Next.js App Router initialisé.
- TypeScript strict actif.
- Dépendances obligatoires déclarées en versions exactes.
- Structure modulaire créée.
- CSS tokens, reset, typographie et fondations en place.
- Sora configurée via import CSS temporaire.
- Docker, `.env.example`, Prisma et modèle initial présents.
- Page locale de diagnostic disponible.
- Scripts `lint`, `typecheck`, `test`, `build`, Prisma et maintenance présents.
- Vérifications exécutées : `prisma:validate`, `lint`, `typecheck`, `test`, `build`, `healthcheck`.

## Phase 1 - Design system et site public

Statut : terminée.

Objectif : composants UI, navigation, footer, accueil, pages publiques principales, responsive, accessibilité et premières métadonnées.

Lot 1 terminé :

- Primitives UI `ButtonLink` et `SectionHeading`.
- Header public, footer public et layout `(public)`.
- Accueil public structuré : hero, services, transformation, méthode, teaser extranet et CTA.
- Pages publiques principales statiques : services, solutions, réalisations, offres, studio, méthode, ressources, FAQ, contact, connexion.
- Métadonnées de base par page.
- Tests de cohérence du contenu public.

Lot 2 terminé :

- Pages services détaillées : sites web premium, applications métier, automatisation, extranet client, maintenance, référencement local.
- Composant `ServiceDetailPage` avec résultats attendus, cas d'usage, livrables et méthode.
- Pages légales provisoires : mentions légales, confidentialité, cookies, conditions générales.
- Footer légal séparé de la navigation commerciale.
- Pages légales en `noindex` tant que les informations réelles ne sont pas validées.
- Tests de cohérence enrichis pour les routes et contenus services.

Lot 3 terminé :

- Pages solutions, offres et studio remplacées par des versions dédiées.
- Solutions enrichies par cible : PME, centres de formation, processus administratifs.
- Offres enrichies avec onglets accessibles : Launch, Flow, SaaS, Care.
- Studio enrichi avec positionnement, ancrage local, note fondateur et principes.
- Composants interactifs initiaux : `AccessibleTabs` et `AccessibleAccordion`.
- Tests React Testing Library pour clic, clavier et attributs ARIA.

Lot 4 terminé :

- Pages réalisations, ressources, FAQ et contact remplacées par des versions dédiées.
- Réalisations enrichies avec règles de publication, confidentialité et validation des preuves.
- Ressources enrichies avec ligne éditoriale et intentions de contenus.
- FAQ enrichie avec catégories et accordéons accessibles.
- Contact enrichi avec checklist client-side sans soumission serveur.
- Animation progressive légère ajoutée via `Reveal` et Framer Motion, avec respect de `prefers-reduced-motion`.

Lot 5 terminé :

- Header public resserré : navigation affichée réduite aux entrées commerciales principales.
- CTA header raccourci pour éviter la saturation en desktop et tablette.
- Home page recentrée sur le contexte Velt : PME réunionnaises, sites, applications métier et automatisations.
- Hero, sections, cartes et paddings rendus plus compacts et plus stables sur mobile.
- Échelle typographique globale adoucie pour éviter les titres surdimensionnés.
- Images contextuelles ajoutées sur la home : visuel hero, site premium, application métier et automatisation.

Lot 6 terminé :

- Registre visuel centralisé créé pour les images publiques (`visual-assets.ts`).
- Images contextuelles ajoutées aux pages principales, services, pages locales, pages légales, 404 et diagnostics.
- Gabarits `SimplePublicPage`, `ServiceDetailPage`, `LocalSeoPage`, pages dédiées et diagnostics rendus compatibles avec un hero illustré responsive.
- Test ajouté pour vérifier l'existence locale des images, les textes alternatifs et les mappings services/local SEO.

Lot 7 terminé :

- Registre de photos réelles distantes ajouté (`photo-assets.ts`) avec sources Unsplash centralisées.
- Composant `PhotoFeature` ajouté pour insérer des sections photo responsive et accessibles.
- Mix visuel appliqué à toutes les pages rendues : illustrations explicatives dans les héros et photos réelles dans des sections contextualisées.
- `next/image` configuré pour `images.unsplash.com`.
- Test ajouté pour vérifier les URLs photo, les crédits, les textes alternatifs et les mappings public/services/local SEO.

## Phase 2 - SEO et CMS

Statut : en cours.

Objectif : robots, sitemap, JSON-LD, pages locales utiles, CMS interne, blog, previews, redirections et centre SEO.

Lot 1 terminé :

- `robots.ts` et `sitemap.ts` créés.
- Routes privées/provisoires exclues du sitemap.
- JSON-LD Organization/ProfessionalService et WebSite ajouté au layout public.
- Huit pages locales utiles : création site internet, développement application web, développeur Next.js, création extranet client, automatisation de processus, maintenance, référencement local et logiciel métier à La Réunion.
- JSON-LD par page locale : WebPage, Service, FAQPage et BreadcrumbList.
- Build libéré du fetch `next/font/google` en passant Sora par lien stylesheet temporaire.

Lot 2 terminé :

- Modèle de collections CMS préparé : ressources, réalisations, offres, FAQ et redirections.
- Routes de preview préparées via `draftMode`, protégées par `CMS_PREVIEW_SECRET`.
- Chemins de preview limités aux contenus publics administrables.
- Redirections SEO centralisées dans `src/config/redirects.ts` et branchées à `next.config.ts`.
- Tests ajoutés pour collections CMS, preview paths et redirections.

Lot 3 terminé :

- Page 404 utile ajoutée avec liens de récupération vers l'accueil et les services.
- Route `/ressources/[slug]` préparée sans contenu fictif et non indexable.
- Test de rendu ajouté pour la page 404.

Lot 4 terminé :

- Centre SEO technique ajouté sur `/diagnostic/seo`, avec métadonnée `noindex`.
- Audit SEO testable ajouté : sitemap, robots/noindex, métadonnées, pages locales, JSON-LD, FAQ, redirections et previews.
- Routes preview ajoutées aux exclusions `robots.txt`.
- Tests SEO enrichis pour les contrôles internes.

Reste à faire :

- Brancher les routes détaillées ressources sur le CMS quand les contenus seront administrables.
- Ajouter l'interface CMS interne après authentification et permissions.
- Ajouter les contrôles SEO avancés après disponibilité du CMS : slugs, images, liens internes et dates de mise à jour.

## Phase 3 - Authentification et onboarding

Statut : non démarrée.

Objectif : rôles, sessions, invitations, reset, onboarding administrateur avancé, paramètres et centre de santé.

## Phase 4 - Prospects, clients et projets

Statut : non démarrée.

Objectif : formulaire, pipeline, contacts, clients, projets, jalons, activités et recherche.

## Phase 5 - Extranet et demandes

Statut : non démarrée.

Objectif : dashboard client, CRUD des demandes, commentaires, fichiers, estimations, approbations, historique, notifications et autorisations.

## Phase 6 - Propositions et PDF

Statut : non démarrée.

Objectif : constructeur, calculs, versions, templates, Puppeteer, stockage, numérotation, propositions et proformas.

## Phase 7 - Emails

Statut : non démarrée.

Objectif : SMTP, templates, brouillons, outbox, worker, logs, emails transactionnels et composition individuelle.

## Phase 8 - Statistiques et pilotage

Statut : non démarrée.

Objectif : événements first-party, UTM, dashboard, tendances, rétention et préférences.

## Phase 9 - Qualité et production

Statut : non démarrée.

Objectif : tests critiques, sécurité, performance, accessibilité, sauvegarde, restauration, déploiement et audit final.

## Tâches suivantes

1. Vérifier visuellement responsive et accessibilité clavier en navigateur.
2. Préparer l'interface CMS interne après authentification.
3. Brancher les routes détaillées ressources sur les contenus CMS réels.

## Points bloquants

- Aucun blocage architectural à ce stade.
- Les contenus commerciaux réels, prix, coordonnées publiques et informations légales devront être fournis ou configurés avant production.
