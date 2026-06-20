# Cahier des charges maître Codex - Nouveau site Velt

> Document d'instructions à fournir à Codex pour concevoir et développer le nouveau site officiel de Velt.
>
> Le projet ne doit pas être traité comme un simple site vitrine. Il doit devenir un outil commercial, un espace client et un système de pilotage interne capable de centraliser une partie importante de l'activité de Velt.

---

## 1. Mission générale

Tu es Codex, responsable de l'architecture, du développement, de la documentation, des tests et de la qualité du projet.

Tu dois concevoir un site web complet, moderne, rapide, maintenable et évolutif pour **Velt**, studio digital premium basé à La Réunion.

Velt ne doit pas être présenté comme un simple freelance qui vend des sites internet à bas prix. Le positionnement attendu est celui d'un **studio digital orienté produit, automatisation et transformation numérique**, capable de concevoir :

- des sites web premium ;
- des applications web et outils métier ;
- des espaces clients et extranets ;
- des automatisations ;
- des interfaces d'administration ;
- des produits SaaS ;
- des systèmes numériques sur mesure ;
- des dispositifs de maintenance et d'amélioration continue ;
- des stratégies de visibilité et de référencement local.

Le site doit simultanément :

1. présenter Velt et renforcer sa crédibilité ;
2. générer des prospects qualifiés ;
3. valoriser les services, offres et réalisations ;
4. améliorer fortement le référencement naturel à La Réunion ;
5. permettre aux clients de suivre leurs projets et demandes ;
6. permettre aux clients de créer, modifier, compléter, annuler et consulter leurs demandes d'évolution ;
7. centraliser les prospects, clients, projets, demandes, documents et communications ;
8. générer des propositions commerciales et proformas en PDF ;
9. permettre l'envoi d'emails transactionnels et commerciaux individuels ;
10. offrir un onboarding administrateur très poussé ;
11. réduire la dépendance à plusieurs outils externes ;
12. rester suffisamment modulaire pour être enrichi après la première mise en production.

Le résultat attendu doit être utilisable en production et non une simple démonstration visuelle.

---

## 2. Identité et positionnement de Velt

### 2.1 Nom

**Velt**

### 2.2 Signature actuellement associée à la marque

**When Digital Takes Form**

La signature doit être configurable depuis l'administration.

### 2.3 Positionnement

Velt est un studio digital premium nouvelle génération à La Réunion.

La communication doit vendre :

- la transformation ;
- le gain de temps ;
- la précision ;
- la fiabilité ;
- la croissance ;
- la centralisation ;
- l'automatisation ;
- l'amélioration de l'image de marque ;
- la création d'outils réellement adaptés au métier du client.

Ne pas centrer le discours uniquement sur le fait de "faire un site".

### 2.4 Cibles prioritaires

Le site doit s'adresser en priorité à :

- PME et TPE de La Réunion ;
- centres de formation ;
- organismes d'accompagnement ;
- consultants ;
- entreprises disposant d'outils vieillissants ;
- structures qui utilisent encore trop de fichiers Excel, d'emails et de tâches manuelles ;
- entreprises qui souhaitent un extranet ou une application métier ;
- porteurs de projets SaaS ;
- marques qui souhaitent une présence numérique premium ;
- entreprises recherchant une maintenance continue.

### 2.5 Zone d'intervention

La zone principale est **La Réunion**.

Le site peut citer naturellement les principales zones de l'île lorsqu'elles sont pertinentes pour le contenu, sans créer de fausses implantations ni prétendre disposer de bureaux inexistants.

Utiliser une logique `areaServed` dans les données structurées.

Ne jamais afficher une adresse personnelle comme adresse commerciale publique sans configuration explicite de l'administrateur.

---

## 3. Contraintes absolues

Les règles suivantes sont non négociables :

- utiliser React JS avec Next.js App Router ;
- utiliser TypeScript ;
- utiliser Lucide React pour les icônes ;
- utiliser GSAP pour les animations complexes ;
- utiliser Framer Motion pour les interactions d'interface et transitions de composants ;
- utiliser Puppeteer pour la génération des PDF ;
- ne pas utiliser Tailwind CSS ;
- ne pas utiliser Bootstrap ;
- ne pas utiliser de constructeur visuel ;
- ne pas utiliser de thème acheté ;
- ne pas dépendre d'un CMS externe ;
- utiliser exclusivement la police Sora dans l'interface publique, l'extranet, l'administration et les documents PDF ;
- utiliser un CSS entièrement personnalisé ;
- privilégier les Server Components ;
- n'utiliser les Client Components que lorsque l'interactivité le nécessite ;
- ne pas mettre d'emojis dans l'interface ;
- éviter les dépendances inutiles ;
- éviter les composants gigantesques ;
- éviter les fichiers fourre-tout ;
- éviter les duplications de logique ;
- ne jamais exposer de secret côté client ;
- ne jamais simuler de données en production ;
- ne jamais inventer de témoignage, client, note, chiffre ou réalisation ;
- ne jamais garantir une première place sur Google ;
- ne jamais produire des pages locales dupliquées ou artificielles ;
- ne pas utiliser de version canary ou expérimentale pour une dépendance critique ;
- utiliser les dernières versions stables et compatibles au moment de l'initialisation ;
- verrouiller les versions exactes dans le fichier de dépendances après installation ;
- documenter chaque décision structurante.

---

## 4. Stratégie d'économie de contexte, de tokens et de quota Codex

Ce projet est important et doit rester modifiable après sa première génération.

Codex doit ménager le contexte et travailler de manière incrémentale.

### 4.1 Règles de travail

Avant de développer :

1. analyser le présent document ;
2. créer `AGENTS.md` ;
3. créer `docs/ARCHITECTURE.md` ;
4. créer `docs/ROADMAP.md` ;
5. créer `docs/DECISIONS.md` ;
6. créer `docs/DATA_MODEL.md` ;
7. créer `docs/SEO_STRATEGY.md` ;
8. créer `docs/SETUP.md` ;
9. créer une liste de tâches courte et ordonnée ;
10. définir les lots de développement.

### 4.2 Fonction de chaque fichier

#### `AGENTS.md`

Doit contenir les instructions permanentes et compactes :

- stack ;
- conventions ;
- structure du projet ;
- commandes ;
- interdictions ;
- normes de sécurité ;
- règles CSS ;
- règles d'accessibilité ;
- règles de qualité ;
- politique de modifications minimales.

#### `docs/ARCHITECTURE.md`

Doit expliquer :

- les couches de l'application ;
- les frontières entre modules ;
- les dépendances autorisées ;
- les règles de communication entre modules ;
- les choix d'hébergement ;
- les règles de rendu serveur et client.

#### `docs/ROADMAP.md`

Doit contenir :

- les phases ;
- les fonctionnalités terminées ;
- les fonctionnalités en cours ;
- les tâches suivantes ;
- les points bloquants ;
- les critères d'acceptation.

#### `docs/DECISIONS.md`

Doit enregistrer chaque décision majeure sous forme courte :

- problème ;
- décision ;
- raison ;
- conséquence.

#### `docs/DATA_MODEL.md`

Doit présenter :

- les entités ;
- les relations ;
- les statuts ;
- les contraintes ;
- les règles de suppression ;
- les règles d'audit.

### 4.3 Discipline de modification

À chaque intervention :

- lire uniquement les fichiers utiles à la tâche ;
- ne pas relire tout le dépôt sans nécessité ;
- ne pas réécrire un fichier complet si une modification localisée suffit ;
- produire des changements petits et cohérents ;
- ne pas refactoriser une zone non concernée ;
- ne pas changer la stack sans justification ;
- ne pas ajouter une bibliothèque lorsqu'une solution native claire existe ;
- ne pas régénérer le lockfile sans changement de dépendance ;
- ne pas produire de longues explications dans le terminal ;
- résumer les fichiers modifiés et les vérifications effectuées ;
- mettre à jour la documentation uniquement lorsque la structure ou le comportement change ;
- conserver une seule tâche principale active à la fois ;
- exécuter les tests ciblés avant les tests globaux ;
- ne pas lancer plusieurs implémentations concurrentes de la même fonctionnalité.

### 4.4 Stratégie par lots

Ne pas essayer de produire l'ensemble du projet en une seule réponse ou une seule modification.

Chaque lot doit :

- avoir un objectif clair ;
- contenir peu de fonctionnalités ;
- être testable ;
- ne pas casser les lots précédents ;
- se terminer par une validation `lint`, `typecheck`, tests ciblés et build lorsque pertinent ;
- mettre à jour la roadmap.

### 4.5 Format attendu après chaque lot

Codex doit répondre avec un compte rendu compact :

```text
Lot terminé :
- fonctionnalités ajoutées ;
- fichiers principaux modifiés ;
- migrations éventuelles ;
- tests exécutés ;
- résultat du build ;
- prochaine tâche recommandée ;
- risques ou éléments restant à traiter.
```

Ne pas recopier de gros fichiers dans la réponse lorsque les fichiers ont déjà été créés dans le dépôt.

---

## 5. Stack technique

### 5.1 Socle principal

- Next.js avec App Router ;
- React ;
- TypeScript en mode strict ;
- Node.js LTS ;
- Lucide React ;
- GSAP ;
- Framer Motion ;
- Puppeteer ;
- CSS Modules ;
- CSS global pour les tokens, le reset et les fondations ;
- PostgreSQL ;
- Prisma ORM ;
- Auth.js ou solution d'authentification compatible App Router ;
- Zod pour la validation ;
- React Hook Form uniquement pour les formulaires complexes ;
- Nodemailer avec transport SMTP configurable ;
- Markdown pour les contenus longs de l'administration ;
- ESLint ;
- Prettier ;
- Vitest ;
- React Testing Library.

### 5.2 Politique de dépendances

Avant toute installation :

- vérifier la compatibilité entre Next.js, React et les bibliothèques ;
- choisir uniquement des versions stables ;
- ne pas utiliser de paquet abandonné ;
- préférer les fonctions natives de Next.js ;
- préférer les Web APIs natives lorsque possible ;
- ne pas ajouter Redux si l'état local, le serveur ou le contexte React suffisent ;
- ne pas ajouter de kit UI complet ;
- ne pas ajouter de bibliothèque d'animation supplémentaire ;
- ne pas ajouter de bibliothèque CSS utilitaire ;
- documenter les dépendances importantes dans `docs/DEPENDENCIES.md`.

### 5.3 Base de données

Utiliser PostgreSQL.

Prisma doit gérer :

- le schéma ;
- les migrations ;
- les seeds de développement ;
- les accès typés ;
- les transactions ;
- les index.

La base de données ne doit pas contenir de données factices en production.

### 5.4 Hébergement cible

Le projet doit pouvoir être déployé :

- sur un VPS avec Docker ;
- sur une plateforme Node compatible ;
- avec une base PostgreSQL distante ou auto-hébergée.

Créer :

- un `Dockerfile` ;
- un `docker-compose.yml` de développement ;
- un fichier `.env.example` documenté ;
- une procédure de sauvegarde ;
- une procédure de restauration ;
- une procédure de migration.

Les routes utilisant Puppeteer doivent tourner dans un runtime Node et ne doivent pas utiliser un runtime Edge.

### 5.5 Stockage des fichiers

Créer une abstraction de stockage avec deux implémentations :

- stockage local pour le développement ;
- stockage compatible S3 pour la production.

Ne pas lier le domaine métier à un fournisseur précis.

Prévoir :

- validation du type MIME ;
- limite de taille ;
- noms de fichiers sûrs ;
- protection contre les chemins relatifs ;
- suppression contrôlée ;
- journalisation ;
- URL signées ou accès serveur pour les documents privés.

---

## 6. Architecture logicielle

Utiliser une architecture modulaire par domaine.

Exemple de structure :

```text
src/
  app/
    (public)/
    (auth)/
    (client)/
    (admin)/
    api/
  components/
    ui/
    layout/
    marketing/
    forms/
    feedback/
  features/
    auth/
    leads/
    contacts/
    clients/
    projects/
    requests/
    comments/
    documents/
    proposals/
    proformas/
    emails/
    portfolio/
    services/
    offers/
    faqs/
    testimonials/
    blog/
    seo/
    analytics/
    onboarding/
    settings/
    notifications/
    audit/
  lib/
    auth/
    db/
    email/
    pdf/
    storage/
    security/
    validation/
    seo/
    analytics/
    utils/
  styles/
    tokens.css
    reset.css
    globals.css
    typography.css
    animations.css
    utilities.css
  types/
  config/
prisma/
  schema.prisma
  migrations/
docs/
tests/
public/
```

### 6.1 Règles d'architecture

- La logique métier doit vivre dans `features`.
- Les composants génériques doivent vivre dans `components/ui`.
- Les composants ne doivent pas appeler directement Prisma.
- Les accès aux données doivent passer par des services ou repositories clairement nommés.
- Les validations doivent être partagées entre le client et le serveur lorsque possible.
- Les contrôles d'autorisation doivent toujours être refaits côté serveur.
- Les actions sensibles doivent produire une entrée d'audit.
- Les fonctions métier critiques doivent être testables sans interface.
- Les statuts doivent être centralisés dans des enums.
- Les erreurs métier doivent être explicites.
- Les composants publics ne doivent pas importer des modules d'administration.
- Les composants d'administration ne doivent pas contenir la logique de génération PDF.

---

## 7. Direction artistique

### 7.1 Principes

La direction artistique doit être :

- moderne ;
- premium ;
- lumineuse ;
- technique sans être froide ;
- expressive sans devenir décorative ;
- fluide ;
- mémorable ;
- rassurante ;
- adaptée à une clientèle professionnelle ;
- pensée pour 2026 sans tomber dans un effet de mode fragile.

### 7.2 Couleurs principales

Fond dominant :

```css
--color-background: #ffffff;
--color-surface: #f6f8f7;
--color-surface-strong: #edf3f0;
--color-text: #101513;
--color-text-muted: #5b6761;
--color-border: rgba(16, 21, 19, 0.12);
--color-primary: #00674f;
--color-primary-dark: #004d3b;
--color-primary-light: #0b8f70;
--color-mint: #8ee8cc;
```

Créer plusieurs dégradés sobres autour de l'émeraude :

```css
--gradient-primary: linear-gradient(135deg, #004d3b 0%, #00674f 45%, #0b8f70 100%);
--gradient-soft: linear-gradient(135deg, rgba(0, 103, 79, 0.12), rgba(142, 232, 204, 0.26));
--gradient-glow: radial-gradient(circle, rgba(11, 143, 112, 0.20), transparent 65%);
```

L'administration peut utiliser des surfaces plus neutres, tout en conservant la même identité.

### 7.3 Typographie

Utiliser uniquement **Sora**.

Utiliser `next/font` afin d'optimiser et d'auto-héberger la police lors du build.

Prévoir une échelle typographique fluide avec `clamp()`.

Exemples :

```css
--font-size-display: clamp(3rem, 7vw, 7.5rem);
--font-size-h1: clamp(2.5rem, 5vw, 5rem);
--font-size-h2: clamp(2rem, 3.5vw, 3.75rem);
--font-size-h3: clamp(1.35rem, 2vw, 2rem);
--font-size-body: clamp(1rem, 1.2vw, 1.125rem);
```

### 7.4 Bento boxes

Utiliser des bento grids lorsque cela améliore la compréhension.

Exemples d'utilisation :

- présentation des services ;
- chiffres clés réels ;
- fonctionnalités d'une solution ;
- étapes du processus ;
- réalisations ;
- bénéfices ;
- synthèse de l'extranet ;
- dashboard administrateur.

Ne pas transformer chaque section en bento.

Chaque carte doit avoir une fonction précise et un contenu réel.

### 7.5 Effets visuels autorisés

Créer un CSS ultra personnalisé avec notamment :

- gradients animés ;
- halos émeraude ;
- bordures lumineuses discrètes ;
- masques CSS ;
- texture légère générée en CSS ;
- grilles techniques en arrière-plan ;
- effets de profondeur ;
- spotlight contrôlé au pointeur sur desktop ;
- cartes inclinées très légèrement ;
- parallaxe limitée ;
- révélations au scroll ;
- transitions de pages ;
- boutons magnétiques modérés ;
- soulignements animés ;
- éléments décoratifs réactifs au scroll ;
- nombres ou mots en très grand format ;
- transitions entre sections ;
- effets de verre uniquement lorsque la lisibilité reste excellente ;
- animations de tracés SVG ;
- aperçu de produits ou interfaces dans des cadres premium.

Ne pas utiliser d'effet qui dégrade la lisibilité ou le référencement.

### 7.6 Architecture CSS

Utiliser :

- `tokens.css` pour les variables ;
- `reset.css` pour le reset ;
- `typography.css` pour la typographie ;
- `globals.css` pour les fondations ;
- `animations.css` pour les keyframes partagées ;
- CSS Modules pour chaque composant ;
- container queries lorsque pertinent ;
- `@supports` pour les effets progressifs ;
- `prefers-reduced-motion` ;
- `prefers-contrast` lorsque pertinent ;
- `color-mix()` uniquement avec fallback ;
- propriétés logiques CSS ;
- `clamp()` pour les espacements et tailles ;
- aucun style inline permanent sauf variable dynamique strictement nécessaire.

Créer un système d'espacement cohérent et des rayons modérés.

### 7.7 Responsive

Le site doit être impeccable sur :

- 320 px ;
- 375 px ;
- 430 px ;
- tablette portrait ;
- tablette paysage ;
- ordinateur portable ;
- grand écran.

Éviter tout scroll horizontal involontaire.

Les animations doivent être simplifiées sur mobile.

---

## 8. Expérience utilisateur publique

### 8.1 Navigation principale

Prévoir une navigation claire :

- Accueil ;
- Services ;
- Solutions ;
- Réalisations ;
- Offres ;
- Le studio ;
- Ressources ;
- FAQ ;
- Contact ;
- Espace client.

La navigation peut utiliser un mega-menu léger pour les services, sans surcharge.

Sur mobile, créer un menu plein écran ou panneau latéral fluide.

### 8.2 Appels à l'action

CTA principaux :

- Parler de votre projet ;
- Demander une étude ;
- Découvrir nos réalisations ;
- Voir les solutions ;
- Accéder à l'espace client.

Ne pas afficher dix CTA différents dans une même section.

### 8.3 Ton éditorial

Le contenu doit être :

- concret ;
- précis ;
- professionnel ;
- accessible ;
- orienté bénéfices ;
- adapté aux entreprises réunionnaises ;
- sans jargon vide ;
- sans promesse irréaliste ;
- sans répétition artificielle de mots-clés ;
- sans formules génériques du type "nous sommes passionnés".

Utiliser "nous" pour parler de Velt, même si la structure est portée par une seule personne, afin de conserver le positionnement studio. Ne pas inventer une équipe.

Lorsque la personne derrière Velt est présentée, utiliser une section authentique consacrée au fondateur.

### 8.4 Message central suggéré

Le hero doit communiquer une idée proche de :

> Velt conçoit des produits numériques précis, performants et pensés pour simplifier votre activité.

Sous-titre possible :

> Sites premium, applications métier, automatisations et espaces clients sur mesure pour les entreprises de La Réunion.

CTA :

- Parler de votre projet ;
- Explorer les réalisations.

Le texte exact doit rester administrable.

---

## 9. Arborescence publique

### 9.1 Pages principales

Créer au minimum :

```text
/
 /services
 /services/sites-web-premium
 /services/applications-web-metier
 /services/automatisation
 /services/extranet-portail-client
 /services/maintenance-evolution
 /services/referencement-local
 /solutions
 /solutions/centres-de-formation
 /solutions/pme-reunionnaises
 /solutions/processus-administratifs
 /realisations
 /realisations/[slug]
 /offres
 /studio
 /methode
 /ressources
 /ressources/[slug]
 /faq
 /contact
 /merci
 /connexion
 /mot-de-passe-oublie
 /mentions-legales
 /politique-de-confidentialite
 /politique-de-cookies
 /conditions-generales
```

### 9.2 Pages SEO locales à forte valeur

Créer des pages réellement utiles et uniques pour les intentions suivantes :

- création de site internet à La Réunion ;
- développement d'application web à La Réunion ;
- développeur Next.js à La Réunion ;
- création d'extranet client à La Réunion ;
- automatisation des processus à La Réunion ;
- maintenance de site web à La Réunion ;
- référencement local à La Réunion ;
- création de logiciel métier à La Réunion.

Ces pages ne doivent pas être des copies avec un nom de ville remplacé.

Chaque page doit contenir :

- une intention claire ;
- un problème métier ;
- la solution proposée ;
- le processus ;
- les livrables ;
- les bénéfices ;
- des exemples de cas d'usage ;
- une FAQ spécifique ;
- des liens internes ;
- un CTA ;
- des données structurées adaptées ;
- des éléments locaux sincères ;
- un contenu administrable.

### 9.3 Accueil

L'accueil doit comprendre :

1. hero ;
2. phrase de positionnement ;
3. preuve de compréhension des problèmes ;
4. bento des services ;
5. section "ce que Velt transforme" ;
6. sélection de réalisations ;
7. processus de travail ;
8. présentation de l'extranet ou du suivi client ;
9. avantages ;
10. offres ou modes d'accompagnement ;
11. témoignages réels uniquement ;
12. FAQ courte ;
13. CTA final ;
14. liens vers les pages locales importantes.

### 9.4 Services

Les services doivent être présentés autour de résultats.

Services principaux :

#### Sites web premium

- sites vitrines ;
- sites institutionnels ;
- landing pages ;
- refontes ;
- systèmes de contenu ;
- optimisation SEO ;
- intégrations.

#### Applications et outils métier

- dashboards ;
- extranets ;
- portails ;
- outils de suivi ;
- CRM spécialisés ;
- workflows ;
- applications administratives.

#### Automatisation

- automatisation de tâches ;
- génération de documents ;
- emails transactionnels ;
- synchronisation de données ;
- réduction des doubles saisies ;
- alertes et rappels ;
- intégration raisonnée de l'IA.

#### Portails clients

- demandes ;
- échanges ;
- documents ;
- validations ;
- historique ;
- suivi de projet.

#### Maintenance et évolution

- correction ;
- mise à jour ;
- évolution ;
- surveillance ;
- optimisation ;
- accompagnement mensuel.

#### Référencement local

- architecture SEO ;
- contenu ;
- performance ;
- données structurées ;
- maillage interne ;
- suivi technique ;
- visibilité à La Réunion.

### 9.5 Réalisations

Créer un système de cas d'étude administrable.

Chaque réalisation peut contenir :

- titre ;
- slug ;
- client affichable ou anonymisé ;
- secteur ;
- problématique ;
- objectifs ;
- solution ;
- fonctionnalités ;
- stack ;
- durée ;
- résultats mesurables uniquement si vérifiés ;
- galerie ;
- témoignage lié ;
- liens ;
- statut publié ;
- ordre d'affichage ;
- métadonnées SEO.

Ne pas publier un projet sans autorisation si le client doit rester confidentiel.

### 9.6 Offres

Prévoir des offres configurables, par exemple :

- Velt Launch ;
- Velt Flow ;
- Velt SaaS ;
- Velt Care.

Les noms, descriptions, prix indicatifs et inclusions doivent être modifiables.

Ne pas coder les prix en dur.

Permettre :

- prix fixe ;
- prix "à partir de" ;
- prix sur devis ;
- facturation mensuelle ;
- éléments inclus ;
- éléments exclus ;
- options ;
- ordre ;
- CTA.

### 9.7 Studio

Présenter :

- la vision ;
- la méthode ;
- les valeurs ;
- la personne derrière Velt ;
- les expertises ;
- l'expérience ;
- les outils ;
- les principes de collaboration ;
- la zone d'intervention.

Éviter l'autocélébration excessive.

### 9.8 Ressources

Créer un mini CMS de contenus.

Types de contenus :

- articles ;
- guides ;
- études de cas ;
- conseils ;
- réponses aux questions fréquentes ;
- analyses de problèmes numériques locaux.

Utiliser Markdown avec aperçu.

Prévoir :

- brouillon ;
- publication ;
- programmation ;
- auteur ;
- catégories ;
- tags ;
- image ;
- résumé ;
- temps de lecture ;
- table des matières ;
- liens internes ;
- métadonnées SEO ;
- canonical ;
- Open Graph.

### 9.9 FAQ

Créer une FAQ globale et des FAQ par service.

Fonctions :

- recherche ;
- catégories ;
- accordéons accessibles ;
- ordre administrable ;
- publication ;
- lien direct vers une question ;
- données structurées uniquement si le contenu visible et les règles d'éligibilité sont respectées.

---

## 10. Référencement naturel

### 10.1 Objectif

Améliorer durablement la visibilité de Velt sur les recherches liées au développement web, aux applications métier, aux extranets, à l'automatisation et à la maintenance numérique à La Réunion.

Le code et le contenu doivent favoriser le référencement, sans promettre une position garantie.

### 10.2 Fondations techniques

Créer et configurer :

- `app/robots.ts` ;
- `app/sitemap.ts` ;
- sitemap dynamique ;
- canonical par page ;
- metadata par route ;
- `metadataBase` ;
- titres uniques ;
- descriptions uniques ;
- Open Graph ;
- cartes sociales ;
- image Open Graph dynamique lorsque pertinent ;
- manifest ;
- icônes ;
- fil d'Ariane ;
- page 404 utile ;
- redirections permanentes ;
- contrôle des pages indexables ;
- `noindex` pour l'administration, l'extranet, les pages privées, les previews et les environnements de test ;
- en-têtes cache adaptés ;
- URLs propres ;
- slugs stables ;
- pagination indexable uniquement lorsque pertinente ;
- maillage interne ;
- sitemap séparé si le volume de contenus le nécessite.

### 10.3 Données structurées JSON-LD

Prévoir des générateurs typés pour :

- Organization ;
- LocalBusiness ou ProfessionalService ;
- WebSite ;
- WebPage ;
- BreadcrumbList ;
- Service ;
- FAQPage ;
- Article ;
- BlogPosting ;
- CreativeWork ;
- Person pour le fondateur ;
- Offer lorsque les informations sont exactes.

Les données structurées doivent être cohérentes avec le contenu visible.

Ne jamais ajouter :

- de faux avis ;
- de fausses notes ;
- de faux prix ;
- de faux horaires ;
- de fausse adresse.

### 10.4 SEO local

Prévoir dans l'administration :

- nom commercial ;
- description ;
- téléphone ;
- email ;
- URL ;
- zone desservie ;
- communes ciblées ;
- liens sociaux ;
- lien vers le profil Google Business ;
- horaires si pertinents ;
- image ;
- logo ;
- coordonnées publiques optionnelles ;
- identifiants de vérification Search Console ;
- identifiants de vérification Bing ;
- paramètres de données structurées.

Créer une stratégie éditoriale pour La Réunion :

- contenus liés aux réalités des PME locales ;
- problématiques d'organisation ;
- modernisation des processus ;
- visibilité locale ;
- accompagnement de proximité ;
- exemples concrets ;
- vocabulaire naturel ;
- pages sectorielles utiles.

### 10.5 Contenu

Chaque page stratégique doit avoir :

- un seul H1 ;
- une hiérarchie logique ;
- des paragraphes courts ;
- des listes utiles ;
- des réponses directes ;
- des liens vers des contenus complémentaires ;
- une section FAQ lorsque pertinente ;
- un CTA ;
- un texte alternatif pertinent pour les images ;
- des titres compréhensibles sans mot-clé forcé.

### 10.6 Performance SEO

Viser :

- HTML utile rendu côté serveur ;
- faible quantité de JavaScript ;
- images optimisées ;
- dimensions d'images définies ;
- chargement différé ;
- animations non bloquantes ;
- police optimisée ;
- suppression du code mort ;
- composants clients limités ;
- navigation rapide ;
- excellente stabilité visuelle ;
- bonnes métriques Web Vitals.

### 10.7 Tableau de bord SEO

Créer un module d'administration affichant :

- pages sans titre ;
- pages sans description ;
- pages sans canonical ;
- contenus trop courts à signaler sans imposer une longueur arbitraire ;
- liens cassés internes ;
- images sans texte alternatif ;
- contenus non publiés ;
- slugs dupliqués ;
- pages orphelines ;
- statut d'indexation déclaré ;
- date de dernière mise à jour ;
- aperçu du snippet ;
- aperçu Open Graph ;
- score interne explicable, non présenté comme un score Google.

---

## 11. Formulaire de contact et gestion des prospects

### 11.1 Formulaire public

Champs proposés :

- nom ;
- prénom ;
- entreprise ;
- email ;
- téléphone optionnel ;
- type de projet ;
- budget indicatif optionnel ;
- délai souhaité ;
- message ;
- source de découverte ;
- consentement ;
- pièces jointes optionnelles ;
- paramètres UTM capturés automatiquement.

### 11.2 Protection

Mettre en place :

- honeypot ;
- limitation de fréquence ;
- validation Zod ;
- validation serveur ;
- contrôle MIME ;
- limite de taille ;
- normalisation ;
- journalisation minimale ;
- message d'erreur accessible ;
- protection CSRF selon l'approche retenue ;
- captcha uniquement si nécessaire et activable depuis les paramètres.

### 11.3 Après soumission

- enregistrer le prospect ;
- créer une activité ;
- envoyer un accusé de réception ;
- notifier l'administrateur ;
- afficher une page de remerciement ;
- enregistrer la source et les UTM ;
- permettre la qualification depuis l'administration ;
- éviter les doublons par email avec stratégie claire ;
- ne pas envoyer plusieurs accusés en cas de double clic.

### 11.4 Pipeline commercial

Statuts :

```text
NEW
TO_REVIEW
QUALIFIED
DISCOVERY
PROPOSAL_PREPARATION
PROPOSAL_SENT
NEGOTIATION
WON
LOST
ARCHIVED
```

Permettre :

- changement de statut ;
- notes ;
- tâches ;
- date de relance ;
- responsable ;
- historique ;
- conversion en client ;
- conversion en projet ;
- création d'une proposition commerciale ;
- envoi d'email ;
- filtres ;
- recherche ;
- export CSV ;
- vue tableau ;
- vue kanban.

---

## 12. Authentification et autorisations

### 12.1 Rôles

Prévoir :

```text
SUPER_ADMIN
ADMIN
COLLABORATOR
CLIENT_OWNER
CLIENT_MEMBER
```

Même si une seule personne administre Velt au lancement, l'architecture doit permettre l'ajout de collaborateurs.

### 12.2 Capacités

Exemples :

- gérer les paramètres ;
- gérer les utilisateurs ;
- gérer les prospects ;
- gérer les clients ;
- gérer les projets ;
- gérer les demandes ;
- créer des documents ;
- envoyer des emails ;
- publier du contenu ;
- gérer le SEO ;
- voir les journaux ;
- exporter les données.

### 12.3 Sécurité d'authentification

Prévoir :

- vérification email ;
- invitation client ;
- mot de passe robuste ;
- hachage robuste ;
- réinitialisation de mot de passe ;
- expiration des jetons ;
- invalidation des sessions ;
- cookies sécurisés ;
- protection contre la fixation de session ;
- limitation des tentatives ;
- journaux de connexion ;
- possibilité future de 2FA ;
- fermeture de toutes les sessions ;
- changement obligatoire du mot de passe après invitation si nécessaire.

### 12.4 Autorisation

Chaque action doit vérifier :

- le rôle ;
- la permission ;
- l'appartenance au client ;
- l'appartenance au projet ;
- la visibilité du commentaire ;
- la visibilité du document ;
- l'état de la ressource.

Ne jamais se fier uniquement à l'interface pour masquer une action.

---

## 13. Extranet client

### 13.1 Objectif

Permettre à chaque client de disposer d'un espace clair et professionnel pour :

- suivre ses projets ;
- créer des demandes ;
- modifier une demande autorisée ;
- joindre des fichiers ;
- répondre aux questions ;
- valider une estimation ;
- consulter l'historique ;
- consulter les documents ;
- accéder aux propositions et proformas ;
- recevoir des notifications ;
- retrouver les échanges ;
- éviter la dispersion dans les emails.

### 13.2 Dashboard client

Afficher :

- projets actifs ;
- demandes en cours ;
- éléments en attente du client ;
- dernières activités ;
- prochains jalons ;
- documents récents ;
- propositions à valider ;
- notifications ;
- bouton de création de demande.

### 13.3 Demandes

Types :

```text
CONTENT_UPDATE
BUG
NEW_FEATURE
DESIGN_CHANGE
SEO_REQUEST
MAINTENANCE
ACCESS_REQUEST
OTHER
```

Priorités :

```text
LOW
NORMAL
HIGH
URGENT
```

L'urgence déclarée par le client doit rester soumise à validation administrative.

Statuts :

```text
DRAFT
SUBMITTED
NEEDS_INFORMATION
UNDER_REVIEW
ESTIMATING
PROPOSAL_READY
WAITING_APPROVAL
APPROVED
PLANNED
IN_PROGRESS
CLIENT_REVIEW
COMPLETED
REJECTED
CANCELLED
ARCHIVED
```

### 13.4 Champs d'une demande

- titre ;
- type ;
- projet concerné ;
- description ;
- objectif métier ;
- situation actuelle ;
- résultat attendu ;
- URL ou écran concerné ;
- priorité ;
- date souhaitée ;
- budget indicatif optionnel ;
- critères d'acceptation ;
- pièces jointes ;
- contact principal ;
- statut ;
- visibilité ;
- date de création ;
- date de soumission ;
- date de dernière modification.

### 13.5 Règles de modification

- une demande `DRAFT` peut être entièrement modifiée ;
- une demande soumise peut être complétée selon des règles contrôlées ;
- les modifications importantes doivent être historisées ;
- une demande en cours ne doit pas pouvoir être supprimée physiquement par le client ;
- le client peut demander une annulation ;
- la suppression doit être logique lorsque l'historique doit être conservé ;
- les changements de statut doivent être audités ;
- les pièces jointes privées doivent être protégées.

### 13.6 Échanges

Prévoir :

- commentaires publics ;
- notes internes invisibles au client ;
- mentions ;
- pièces jointes ;
- notifications ;
- édition limitée dans le temps si retenue ;
- historique ;
- date ;
- auteur ;
- indicateur de lecture.

### 13.7 Estimation et validation

L'administrateur peut ajouter :

- estimation de temps ;
- estimation financière ;
- délai ;
- conditions ;
- dépendances ;
- éléments inclus ;
- éléments exclus.

Le client peut :

- demander une précision ;
- approuver ;
- refuser ;
- laisser un commentaire.

L'approbation doit être horodatée et journalisée.

Ne pas présenter une simple validation comme une signature électronique qualifiée.

### 13.8 Affichages

Créer :

- vue liste ;
- vue filtrée ;
- détail ;
- timeline ;
- progression ;
- indicateurs ;
- historique.

L'interface client doit rester plus simple que l'administration.

---

## 14. Administration Velt

L'administration doit devenir le centre opérationnel de l'activité.

### 14.1 Navigation

Sections recommandées :

- Vue d'ensemble ;
- Prospects ;
- Contacts ;
- Clients ;
- Projets ;
- Demandes ;
- Propositions ;
- Proformas ;
- Emails ;
- Documents ;
- Services ;
- Offres ;
- Réalisations ;
- Contenus ;
- FAQ ;
- Témoignages ;
- Médias ;
- SEO ;
- Statistiques ;
- Notifications ;
- Utilisateurs ;
- Journal d'activité ;
- Paramètres ;
- Onboarding.

Utiliser :

- navigation latérale regroupée ;
- recherche globale ;
- palette de commandes ;
- raccourcis ;
- fil d'Ariane ;
- actions rapides ;
- favoris de navigation ;
- tables avec filtres mémorisés ;
- vues enregistrées si cela reste simple.

### 14.2 Dashboard

Afficher des données réelles :

- nouveaux prospects ;
- taux de qualification interne ;
- propositions à préparer ;
- propositions en attente ;
- demandes urgentes ;
- demandes bloquées ;
- projets actifs ;
- relances à effectuer ;
- documents récents ;
- emails en échec ;
- contenu à publier ;
- alertes SEO ;
- activité récente.

Ne pas afficher de KPI fictif.

### 14.3 Recherche globale

Permettre de rechercher :

- prospect ;
- contact ;
- client ;
- projet ;
- demande ;
- proposition ;
- proforma ;
- email ;
- contenu ;
- réalisation.

Prévoir une recherche rapide avec raccourci clavier.

### 14.4 Centre de notifications

Types :

- nouveau prospect ;
- nouvelle demande ;
- nouveau commentaire ;
- document approuvé ;
- estimation approuvée ;
- email en échec ;
- échéance ;
- relance ;
- erreur de génération PDF ;
- anomalie SEO ;
- invitation acceptée.

Permettre :

- marquer comme lu ;
- tout marquer comme lu ;
- filtrer ;
- lien vers la ressource ;
- préférences par type.

---

## 15. Onboarding administrateur avancé

### 15.1 Objectif

Au premier lancement, l'administrateur doit être guidé dans la configuration complète du site et de l'activité.

L'onboarding doit être :

- progressif ;
- sauvegardé automatiquement ;
- reprenable ;
- validé étape par étape ;
- doté d'un indicateur de progression ;
- accompagné d'un aperçu ;
- accessible à nouveau après activation ;
- capable de détecter les configurations manquantes.

### 15.2 Étapes

#### Étape 1 - Compte administrateur

- identité ;
- email ;
- mot de passe ;
- préférences ;
- fuseau horaire ;
- langue ;
- sécurité ;
- test de session.

Fuseau par défaut : `Indian/Reunion`.

#### Étape 2 - Identité de Velt

- nom ;
- signature ;
- description courte ;
- description longue ;
- logo ;
- favicon ;
- email public ;
- téléphone ;
- URL ;
- réseaux ;
- zone desservie.

#### Étape 3 - Informations légales

- nom légal ;
- forme ;
- SIREN ou SIRET ;
- adresse commerciale configurable ;
- mentions ;
- statut de TVA ;
- texte de non-application de TVA configurable ;
- conditions de paiement ;
- pénalités ;
- indemnité forfaitaire ;
- coordonnées bancaires optionnelles ;
- juridiction ou médiation si applicable.

Ne pas inventer de texte légal. Fournir des champs et des modèles explicitement modifiables.

#### Étape 4 - Identité graphique

- palette ;
- logo ;
- variantes ;
- couleur principale ;
- dégradés ;
- rayon ;
- densité ;
- aperçus ;
- image sociale ;
- modèles PDF.

Conserver Sora comme police obligatoire.

#### Étape 5 - Services

- création ;
- description ;
- bénéfices ;
- livrables ;
- icône Lucide ;
- ordre ;
- statut ;
- page SEO liée ;
- CTA.

#### Étape 6 - Offres

- nom ;
- type ;
- prix ;
- fréquence ;
- description ;
- inclusions ;
- exclusions ;
- options ;
- durée ;
- ordre ;
- publication.

#### Étape 7 - Référencement

- titre par défaut ;
- description ;
- canonical ;
- zone d'intervention ;
- communes ;
- données structurées ;
- logo ;
- image sociale ;
- vérifications ;
- robots ;
- sitemap ;
- indexation des environnements.

#### Étape 8 - Email

- hôte SMTP ;
- port ;
- sécurité ;
- utilisateur ;
- secret ;
- expéditeur ;
- Reply-To ;
- test d'envoi ;
- signature ;
- modèles ;
- journalisation.

Les secrets doivent être stockés dans les variables d'environnement ou un mécanisme chiffré prévu pour les secrets, jamais en clair dans les logs.

#### Étape 9 - Documents PDF

- format ;
- logo ;
- coordonnées ;
- mentions ;
- numérotation ;
- couleurs ;
- pied de page ;
- validité ;
- conditions ;
- modèles ;
- test de génération.

#### Étape 10 - Pipeline commercial

- étapes ;
- probabilités optionnelles ;
- délais ;
- relances ;
- modèles d'email ;
- conversion client.

#### Étape 11 - Extranet

- nom ;
- message d'accueil ;
- règles de demande ;
- types ;
- priorités ;
- statuts ;
- notifications ;
- tailles de fichiers ;
- délais indicatifs ;
- branding.

#### Étape 12 - Contenus initiaux

- accueil ;
- services ;
- offres ;
- studio ;
- FAQ ;
- contact ;
- mentions ;
- confidentialité.

#### Étape 13 - Vérifications

- test du formulaire ;
- test email ;
- test PDF ;
- test d'invitation ;
- test d'accès client ;
- test de sitemap ;
- test robots ;
- vérification des métadonnées ;
- vérification des secrets ;
- vérification des sauvegardes.

#### Étape 14 - Mise en ligne

- résumé ;
- erreurs bloquantes ;
- avertissements ;
- aperçu ;
- activation ;
- création du journal initial.

### 15.3 Centre de santé

Après l'onboarding, afficher un centre de santé :

- SMTP fonctionnel ;
- base disponible ;
- stockage disponible ;
- PDF fonctionnel ;
- tâches planifiées ;
- sauvegarde récente ;
- erreurs récentes ;
- pages SEO incomplètes ;
- utilisateurs non vérifiés ;
- documents sans mentions ;
- configuration manquante.

---

## 16. Propositions commerciales

### 16.1 Fonctions

Permettre de créer une proposition depuis :

- un prospect ;
- un client ;
- un projet ;
- une demande.

### 16.2 Composition

Une proposition contient :

- numéro ;
- titre ;
- client ;
- contact ;
- introduction ;
- contexte ;
- objectifs ;
- périmètre ;
- livrables ;
- planning ;
- lignes tarifaires ;
- quantité ;
- unité ;
- prix unitaire ;
- remise ;
- taxes configurables ;
- acompte ;
- échéancier ;
- options ;
- éléments exclus ;
- conditions ;
- durée de validité ;
- note ;
- statut ;
- version ;
- auteur ;
- historique.

### 16.3 Statuts

```text
DRAFT
READY
SENT
VIEWED
CHANGES_REQUESTED
ACCEPTED
DECLINED
EXPIRED
CANCELLED
ARCHIVED
```

### 16.4 Versionnage

- ne pas écraser une version envoyée ;
- dupliquer une version pour modification ;
- conserver les montants historiques ;
- conserver le PDF envoyé ;
- journaliser l'envoi ;
- journaliser l'acceptation ou le refus ;
- verrouiller la version acceptée.

### 16.5 Consultation client

Le client peut :

- consulter ;
- télécharger ;
- commenter ;
- demander une modification ;
- accepter ;
- refuser.

Utiliser un accès authentifié ou un lien sécurisé à durée contrôlée.

---

## 17. Proformas et génération PDF

### 17.1 Puppeteer

Utiliser Puppeteer pour transformer un template HTML dédié en PDF.

Le générateur doit :

- utiliser un runtime Node ;
- attendre le chargement de la police ;
- attendre les ressources ;
- utiliser un CSS d'impression ;
- gérer les sauts de page ;
- produire un PDF A4 ;
- inclure en-tête et pied de page ;
- prendre en charge le logo ;
- prendre en charge Sora ;
- gérer les montants ;
- afficher les mentions configurées ;
- générer un buffer ou un stream ;
- stocker le document ;
- calculer une empreinte du fichier ;
- journaliser la génération ;
- gérer les erreurs ;
- éviter les navigations vers des URLs non fiables.

### 17.2 Numérotation

Créer des séquences configurables.

Exemples :

```text
PROP-2026-0001
PRO-2026-0001
```

La numérotation doit être :

- unique ;
- atomique ;
- non réutilisée ;
- protégée contre les créations concurrentes ;
- configurable ;
- historisée.

### 17.3 Proforma

Une proforma peut être créée :

- depuis une proposition ;
- depuis un client ;
- depuis un projet.

Champs :

- numéro ;
- date ;
- validité ;
- vendeur ;
- client ;
- lignes ;
- sous-total ;
- remise ;
- taxes ;
- total ;
- acompte ;
- conditions ;
- coordonnées de paiement ;
- notes ;
- statut ;
- PDF ;
- historique.

Statuts :

```text
DRAFT
GENERATED
SENT
VIEWED
ACCEPTED
CANCELLED
ARCHIVED
```

Une proforma ne doit pas être présentée comme une facture comptable.

### 17.4 Templates

Créer un système de templates administrables avec :

- blocs fixes ;
- variables contrôlées ;
- aperçu HTML ;
- aperçu PDF ;
- version ;
- date ;
- statut actif ;
- test.

Ne pas permettre l'exécution de scripts arbitraires dans un template.

---

## 18. Emails

### 18.1 Objectif

Permettre l'envoi d'emails individuels et transactionnels depuis le site, sans transformer la première version en outil massif de campagne marketing.

### 18.2 Transport

Utiliser SMTP configurable avec Nodemailer.

Créer une interface de transport afin de pouvoir changer de fournisseur sans modifier la logique métier.

### 18.3 Types

- accusé de réception ;
- notification administrateur ;
- invitation client ;
- réinitialisation ;
- nouvelle demande ;
- commentaire ;
- changement de statut ;
- proposition disponible ;
- proforma disponible ;
- relance individuelle ;
- message commercial individuel ;
- email libre lié à un prospect, client ou projet.

### 18.4 Éditeur

Permettre :

- objet ;
- destinataires ;
- copie ;
- copie cachée ;
- Reply-To ;
- modèle ;
- variables ;
- aperçu ;
- pièce jointe ;
- envoi test ;
- brouillon ;
- envoi ;
- journal.

Utiliser un éditeur simple et fiable.

Ne pas intégrer un éditeur visuel lourd dans la première version.

### 18.5 Journal des emails

Enregistrer :

- identifiant ;
- type ;
- destinataire ;
- objet ;
- ressource liée ;
- statut ;
- date de création ;
- date de tentative ;
- date d'envoi ;
- erreur ;
- identifiant du fournisseur si disponible ;
- auteur.

Statuts :

```text
DRAFT
QUEUED
SENDING
SENT
FAILED
CANCELLED
```

Ne pas afficher "livré" ou "lu" sans information fiable du fournisseur.

### 18.6 File d'envoi

Créer une table d'outbox en base.

Un worker ou une tâche planifiée doit :

- récupérer les emails en attente ;
- verrouiller les éléments ;
- envoyer ;
- gérer les retries ;
- appliquer un backoff ;
- limiter le nombre de tentatives ;
- journaliser l'erreur ;
- éviter les doublons.

---

## 19. Gestion des projets et clients

### 19.1 Client

Champs :

- type ;
- nom ;
- nom légal ;
- SIRET ;
- email ;
- téléphone ;
- adresse ;
- contacts ;
- notes ;
- statut ;
- tags ;
- date de création ;
- source ;
- projets ;
- documents ;
- accès extranet.

### 19.2 Projet

Champs :

- nom ;
- slug interne ;
- client ;
- description ;
- objectifs ;
- services ;
- statut ;
- priorité ;
- date de début ;
- date cible ;
- budget ;
- technologies ;
- membres ;
- progression ;
- jalons ;
- documents ;
- demandes ;
- notes internes ;
- historique.

Statuts :

```text
PROSPECT
PLANNING
ACTIVE
ON_HOLD
CLIENT_REVIEW
COMPLETED
CANCELLED
ARCHIVED
```

### 19.3 Jalons

Permettre :

- titre ;
- date ;
- statut ;
- description ;
- visibilité client ;
- ordre ;
- dépendances simples ;
- notification.

### 19.4 Documents

Catégories :

- proposition ;
- proforma ;
- cahier des charges ;
- compte rendu ;
- livrable ;
- ressource ;
- pièce jointe ;
- document client ;
- autre.

Gérer la visibilité :

- interne ;
- client ;
- projet ;
- utilisateur spécifique.

---

## 20. CMS interne

### 20.1 Entités administrables

- pages ;
- services ;
- offres ;
- réalisations ;
- témoignages ;
- FAQ ;
- articles ;
- catégories ;
- tags ;
- menus ;
- CTA ;
- médias ;
- métadonnées ;
- redirections ;
- paramètres globaux.

### 20.2 Édition

Privilégier :

- champs structurés ;
- Markdown ;
- aperçu ;
- brouillon ;
- publication ;
- programmation ;
- révision ;
- autosave ;
- historique limité ;
- validation ;
- slug ;
- SEO.

Éviter un page builder généraliste dans la première version.

### 20.3 Prévisualisation

Créer un mode preview sécurisé pour :

- articles ;
- réalisations ;
- pages ;
- services ;
- offres.

Les previews doivent être `noindex`.

---

## 21. Statistiques internes

Créer un système minimal de statistiques first-party.

Événements utiles :

- page vue ;
- CTA cliqué ;
- formulaire commencé ;
- formulaire envoyé ;
- proposition consultée ;
- document téléchargé ;
- connexion client ;
- demande créée.

Règles :

- ne pas stocker l'adresse IP brute ;
- anonymiser ou hacher avec rotation si nécessaire ;
- ne pas collecter de donnée inutile ;
- ne pas créer de profil publicitaire ;
- prévoir une durée de conservation ;
- permettre la désactivation ;
- respecter le consentement lorsque requis ;
- ne pas ralentir le rendu ;
- agréger les données pour le dashboard.

Afficher :

- pages les plus consultées ;
- sources ;
- campagnes UTM ;
- conversions ;
- CTA ;
- demandes ;
- périodes ;
- tendances.

---

## 22. Modèle de données attendu

Créer au minimum les modèles ou équivalents suivants :

```text
User
Role
Permission
UserPermission
Session
VerificationToken
PasswordResetToken

Lead
Contact
Client
ClientMember
Project
ProjectMember
Milestone

Service
Offer
OfferItem

Request
RequestComment
RequestAttachment
RequestStatusHistory
RequestEstimate
RequestApproval

Proposal
ProposalVersion
ProposalSection
ProposalItem
ProposalStatusHistory

Proforma
ProformaItem
DocumentSequence
GeneratedDocument
DocumentTemplate

EmailTemplate
EmailDraft
EmailOutbox
EmailLog

Page
PortfolioProject
PortfolioMedia
Testimonial
FaqCategory
FaqItem
BlogPost
BlogCategory
BlogTag
BlogPostTag
MediaAsset
Redirect

SeoMetadata
SiteSetting
BrandSetting
LegalSetting
EmailSetting
PdfSetting
PortalSetting

Notification
NotificationPreference
Activity
AuditLog
OnboardingProgress
AnalyticsEvent
ConsentRecord
```

### 22.1 Contraintes

- utiliser des identifiants robustes ;
- ajouter les index nécessaires ;
- utiliser des contraintes uniques ;
- gérer les dates de création et modification ;
- gérer l'archivage ;
- éviter les suppressions en cascade dangereuses ;
- documenter les suppressions logiques ;
- protéger les numéros de document ;
- utiliser des transactions pour les opérations critiques ;
- séparer les notes internes des contenus visibles ;
- prévoir les relations client/projet/utilisateur ;
- prévoir l'audit.

---

## 23. API, Server Actions et mutations

### 23.1 Principes

- utiliser les Server Actions pour les mutations adaptées ;
- utiliser les Route Handlers pour les webhooks, fichiers, PDF, tâches et API explicites ;
- valider chaque entrée avec Zod ;
- contrôler les permissions côté serveur ;
- retourner des erreurs métier ;
- éviter les réponses contenant des données sensibles ;
- utiliser des transactions ;
- rendre les mutations idempotentes lorsque nécessaire ;
- journaliser les actions importantes ;
- éviter les endpoints génériques trop puissants.

### 23.2 Actions critiques

Tester particulièrement :

- conversion prospect vers client ;
- invitation client ;
- création d'une demande ;
- modification d'une demande ;
- validation d'une estimation ;
- création d'une proposition ;
- versionnage ;
- génération PDF ;
- génération de numéro ;
- envoi d'email ;
- publication ;
- suppression logique ;
- changement de rôle.

---

## 24. Sécurité

### 24.1 Obligations

- aucune clé côté client ;
- CSP ;
- en-têtes de sécurité ;
- protection XSS ;
- protection CSRF selon l'architecture ;
- validation de toutes les entrées ;
- sanitation des contenus Markdown ;
- contrôle des URLs ;
- limitation de fréquence ;
- contrôle des pièces jointes ;
- cookies `HttpOnly`, `Secure`, `SameSite` ;
- contrôles d'autorisation ;
- journal d'audit ;
- messages d'erreur non bavards ;
- secrets hors dépôt ;
- rotation possible des secrets ;
- sauvegardes ;
- dépendances surveillées ;
- aucun log de mot de passe, token ou secret ;
- aucune donnée client dans les traces de développement ;
- suppression ou anonymisation selon les règles de conservation.

### 24.2 Audit

Enregistrer :

- utilisateur ;
- action ;
- ressource ;
- identifiant ;
- date ;
- résultat ;
- métadonnées minimales ;
- adresse IP anonymisée si nécessaire ;
- contexte.

Les journaux d'audit ne doivent pas être modifiables depuis l'interface standard.

### 24.3 Fichiers

- tailles configurables ;
- extensions autorisées ;
- contrôle MIME réel ;
- antivirus via adaptateur optionnel ;
- noms générés ;
- téléchargement contrôlé ;
- pas d'exécution ;
- pas d'accès public aux documents privés.

### 24.4 Données personnelles

Prévoir :

- consentement ;
- export des données ;
- suppression ou anonymisation ;
- durée de conservation ;
- politique de confidentialité ;
- registre minimal des consentements ;
- possibilité de désactiver les statistiques ;
- suppression des données de test avant production.

---

## 25. Accessibilité

Viser une interface conforme aux principes WCAG AA :

- navigation clavier ;
- focus visible ;
- contrastes ;
- labels ;
- textes d'erreur ;
- `aria-live` ;
- structure sémantique ;
- bouton plutôt que `div` cliquable ;
- modales accessibles ;
- piège de focus ;
- fermeture au clavier ;
- formulaires compréhensibles ;
- contenu animé contrôlable ;
- `prefers-reduced-motion` ;
- alternatives textuelles ;
- tableaux lisibles ;
- pagination accessible ;
- états non communiqués uniquement par couleur.

Créer un composant `SkipLink`.

Tester les parcours sans souris.

---

## 26. Performance

### 26.1 Principes

- Server Components par défaut ;
- bundles clients réduits ;
- imports ciblés ;
- images optimisées ;
- tailles déclarées ;
- lazy loading ;
- préchargement limité ;
- GSAP chargé uniquement sur les pages concernées ;
- Framer Motion limité aux composants interactifs ;
- pas de animation permanente inutile ;
- pas de vidéo lourde en autoplay sur mobile ;
- requêtes SQL indexées ;
- pagination ;
- cache adapté ;
- revalidation ciblée ;
- streaming lorsque utile ;
- skeletons sobres ;
- pas de spinner plein écran pour chaque action.

### 26.2 Budgets

Définir des budgets raisonnables dans `docs/PERFORMANCE.md` :

- JavaScript initial ;
- images ;
- polices ;
- LCP ;
- CLS ;
- INP ;
- temps serveur ;
- nombre de requêtes.

Le site public doit rester performant malgré la direction artistique.

---

## 27. Animations

### 27.1 Répartition

Utiliser GSAP pour :

- timelines ;
- scroll animations ;
- parallaxe ;
- séquences de hero ;
- transitions complexes ;
- SVG ;
- grandes sections narratives.

Utiliser Framer Motion pour :

- apparition de composants ;
- menus ;
- modales ;
- accordéons ;
- onglets ;
- listes ;
- changements d'état ;
- micro-interactions ;
- transitions de layout.

Utiliser CSS pour :

- hover ;
- focus ;
- gradients ;
- bordures ;
- loaders simples ;
- transitions courtes ;
- effets décoratifs.

### 27.2 Contraintes

- aucune animation ne doit empêcher l'utilisation ;
- désactiver ou simplifier avec `prefers-reduced-motion` ;
- nettoyer les contextes GSAP ;
- éviter les doubles systèmes sur le même élément ;
- ne pas animer les propriétés coûteuses sans nécessité ;
- utiliser `transform` et `opacity` en priorité ;
- ne pas masquer longtemps le contenu principal ;
- le HTML doit rester lisible sans JavaScript ;
- les animations ne doivent pas provoquer de scroll horizontal.

---

## 28. Tests et assurance qualité

### 28.1 Tests unitaires

Tester :

- calculs de propositions ;
- calculs de proformas ;
- numérotation ;
- transitions de statuts ;
- permissions ;
- validations ;
- variables d'email ;
- génération de slug ;
- règles de visibilité ;
- conversions ;
- formatage monétaire ;
- règles de dates.

### 28.2 Tests d'intégration

Tester :

- prospect vers client ;
- client vers projet ;
- demande vers estimation ;
- estimation vers validation ;
- proposition vers PDF ;
- proposition acceptée vers proforma ;
- email outbox ;
- invitation client ;
- accès sécurisé ;
- publication d'un contenu.

### 28.3 Tests d'interface

Tester les parcours critiques :

1. visiteur envoie un formulaire ;
2. admin qualifie le prospect ;
3. admin crée un client ;
4. admin invite le client ;
5. client se connecte ;
6. client crée une demande ;
7. admin estime ;
8. client approuve ;
9. admin crée une proposition ;
10. client consulte ;
11. PDF généré ;
12. email envoyé.

### 28.4 Vérifications obligatoires

Avant chaque livraison importante :

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Ajouter les scripts manquants.

Ne pas déclarer un lot terminé si le build échoue.

---

## 29. États d'interface

Chaque vue importante doit gérer :

- chargement ;
- vide ;
- succès ;
- erreur ;
- permission refusée ;
- ressource absente ;
- données partielles ;
- hors ligne si pertinent ;
- action en cours ;
- double soumission.

Les empty states doivent proposer une action utile.

Les erreurs doivent indiquer quoi faire sans exposer de détail technique.

---

## 30. Contenu initial

Rédiger un contenu réel en français.

Ne pas utiliser Lorem Ipsum.

### 30.1 Axes de communication

- votre activité ne doit pas s'adapter à un logiciel générique ;
- les outils doivent épouser les processus de l'entreprise ;
- centraliser réduit les pertes d'information ;
- un site est un actif commercial ;
- l'automatisation doit retirer des tâches, pas ajouter de la complexité ;
- la maintenance assure la continuité ;
- le référencement local demande une structure, du contenu et de la régularité ;
- Velt construit des produits durables.

### 30.2 Expressions cibles à utiliser naturellement

- studio digital à La Réunion ;
- création de site internet à La Réunion ;
- développement web à La Réunion ;
- application métier sur mesure ;
- création d'extranet client ;
- automatisation des processus ;
- maintenance de site internet ;
- développeur Next.js à La Réunion ;
- référencement local à La Réunion ;
- solution numérique pour PME ;
- outil métier pour centre de formation.

Ne pas répéter ces expressions mécaniquement.

### 30.3 FAQ initiale

Prévoir des réponses à des questions telles que :

- Combien coûte un site sur mesure ?
- Quelle différence entre un site vitrine et une application métier ?
- Travaillez-vous avec les entreprises de toute La Réunion ?
- Combien de temps dure un projet ?
- Puis-je demander des évolutions après la livraison ?
- Comment fonctionne l'espace client ?
- Proposez-vous la maintenance ?
- Pouvez-vous reprendre un site existant ?
- Travaillez-vous avec WordPress ?
- Comment se déroule le paiement ?
- Le référencement est-il inclus ?
- Puis-je suivre mes demandes ?

Les réponses doivent être administrables et ne pas inventer de conditions commerciales non configurées.

---

## 31. Mentions légales et conformité documentaire

Créer des pages et champs configurables pour :

- mentions légales ;
- confidentialité ;
- cookies ;
- conditions générales ;
- politique de conservation ;
- informations de contact ;
- responsable de publication ;
- hébergeur ;
- propriété intellectuelle.

Ne pas présenter les modèles comme un conseil juridique définitif.

Le contenu légal initial doit comporter des placeholders clairement identifiés lorsqu'une donnée manque.

---

## 32. Sauvegarde et maintenance

Prévoir :

- sauvegarde PostgreSQL ;
- sauvegarde des fichiers ;
- rotation ;
- restauration documentée ;
- journal de sauvegarde ;
- test de restauration ;
- mode maintenance ;
- page de statut interne ;
- migrations documentées ;
- seed administrateur sécurisé ;
- purge des anciennes données techniques ;
- archivage des logs ;
- monitoring adaptable.

Créer des commandes documentées, par exemple :

```bash
pnpm db:migrate
pnpm db:seed
pnpm db:backup
pnpm db:restore
pnpm healthcheck
```

Ne pas inclure de secret dans les scripts.

---

## 33. Variables d'environnement

Créer `.env.example` avec des noms explicites :

```text
NODE_ENV=
APP_URL=
APP_NAME=
APP_TIMEZONE=

DATABASE_URL=

AUTH_SECRET=
AUTH_TRUST_HOST=

SMTP_HOST=
SMTP_PORT=
SMTP_SECURE=
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=
SMTP_REPLY_TO=

STORAGE_DRIVER=
STORAGE_LOCAL_PATH=
S3_ENDPOINT=
S3_REGION=
S3_BUCKET=
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
S3_FORCE_PATH_STYLE=

PDF_BASE_URL=
PDF_BROWSER_EXECUTABLE_PATH=

CRON_SECRET=
ENCRYPTION_KEY=

NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_ANALYTICS_ENABLED=
```

Documenter chaque variable dans `docs/SETUP.md`.

---

## 34. Phases de réalisation

### Phase 0 - Initialisation et architecture

Livrables :

- projet Next.js ;
- TypeScript strict ;
- dépendances ;
- structure ;
- CSS tokens ;
- Sora ;
- configuration ;
- documentation ;
- Docker ;
- Prisma ;
- modèle initial ;
- scripts ;
- page de diagnostic locale.

### Phase 1 - Design system et site public

Livrables :

- composants ;
- navigation ;
- footer ;
- accueil ;
- services ;
- solutions ;
- offres ;
- studio ;
- méthode ;
- contact ;
- FAQ ;
- réalisations ;
- responsive ;
- animations ;
- accessibilité ;
- métadonnées.

### Phase 2 - SEO et CMS

Livrables :

- sitemap ;
- robots ;
- JSON-LD ;
- pages locales ;
- CMS ;
- blog ;
- previews ;
- redirections ;
- centre SEO ;
- contenus initiaux.

### Phase 3 - Authentification et onboarding

Livrables :

- rôles ;
- sessions ;
- invitations ;
- reset ;
- onboarding ;
- paramètres ;
- centre de santé.

### Phase 4 - Prospects, clients et projets

Livrables :

- formulaire ;
- pipeline ;
- contacts ;
- clients ;
- projets ;
- jalons ;
- activités ;
- recherche.

### Phase 5 - Extranet et demandes

Livrables :

- dashboard client ;
- CRUD ;
- commentaires ;
- fichiers ;
- estimations ;
- approbations ;
- historique ;
- notifications ;
- autorisations.

### Phase 6 - Propositions et PDF

Livrables :

- constructeur ;
- calculs ;
- versions ;
- validation ;
- templates ;
- Puppeteer ;
- stockage ;
- numérotation ;
- proformas.

### Phase 7 - Emails

Livrables :

- SMTP ;
- templates ;
- brouillons ;
- outbox ;
- worker ;
- logs ;
- emails transactionnels ;
- composition individuelle.

### Phase 8 - Statistiques et pilotage

Livrables :

- événements ;
- UTM ;
- dashboard ;
- tendances ;
- rétention ;
- préférences.

### Phase 9 - Qualité et production

Livrables :

- tests ;
- sécurité ;
- performance ;
- accessibilité ;
- sauvegarde ;
- restauration ;
- guide de déploiement ;
- audit final ;
- données de démonstration uniquement en développement ;
- checklist de mise en ligne.

---

## 35. Critères d'acceptation globaux

Le projet est acceptable lorsque :

- le site public est complet ;
- le contenu n'est pas générique ;
- la DA correspond au blanc et à l'émeraude ;
- Sora est utilisée partout ;
- aucun Tailwind n'est présent ;
- les animations sont fluides et accessibles ;
- le site est responsive ;
- les pages sont rendues correctement côté serveur ;
- le sitemap fonctionne ;
- robots fonctionne ;
- les données structurées sont cohérentes ;
- l'administration est sécurisée ;
- l'onboarding est reprenable ;
- un prospect peut être créé ;
- un client peut être invité ;
- un projet peut être créé ;
- un client peut créer une demande ;
- les permissions empêchent l'accès croisé ;
- une estimation peut être approuvée ;
- une proposition peut être générée ;
- une proforma peut être générée ;
- le PDF est fidèle ;
- un email peut être envoyé ;
- les erreurs sont journalisées ;
- les actions sensibles sont auditées ;
- les sauvegardes sont documentées ;
- les tests critiques passent ;
- le build de production passe ;
- aucune donnée fictive n'est affichée comme réelle ;
- aucun secret n'est exposé ;
- la documentation permet une reprise future par Codex sans relire tout le projet.

---

## 36. Hors périmètre initial

Ne pas implémenter dans la première version, sauf nécessité validée :

- comptabilité certifiée ;
- facturation certifiée ;
- signature électronique qualifiée ;
- campagne emailing massive ;
- boîte mail complète avec réception IMAP ;
- réseau social ;
- chat temps réel complexe ;
- visioconférence ;
- application mobile native ;
- marketplace ;
- page builder universel ;
- IA autonome générant et publiant du contenu sans validation ;
- intégration de dizaines de fournisseurs ;
- microservices ;
- Kubernetes ;
- architecture multi-tenant SaaS complète.

Préparer des interfaces propres afin de permettre certaines extensions ultérieures.

---

## 37. Première action demandée à Codex

Ne commence pas immédiatement à coder toutes les fonctionnalités.

Commence par :

1. analyser ce cahier des charges ;
2. détecter les contradictions ou risques ;
3. proposer l'architecture finale ;
4. proposer le modèle de données ;
5. proposer l'arborescence ;
6. créer les documents de pilotage ;
7. créer le socle du dépôt ;
8. définir les phases et critères ;
9. implémenter uniquement la Phase 0 ;
10. exécuter les vérifications ;
11. fournir un compte rendu compact.

À la fin de la Phase 0, arrêter l'implémentation et indiquer clairement la prochaine phase recommandée.

Ne demander une clarification que si un blocage empêche réellement l'architecture. Dans les autres cas, choisir une option raisonnable, la documenter dans `docs/DECISIONS.md` et rendre le paramètre modifiable.

---

## 38. Rappel final à Codex

Le projet doit être :

- beau ;
- distinctif ;
- commercial ;
- localement pertinent ;
- performant ;
- sécurisé ;
- documenté ;
- maintenable ;
- accessible ;
- modulaire ;
- réaliste ;
- économe en dépendances ;
- économe en contexte ;
- prêt à évoluer.

La qualité du produit final est plus importante que la quantité de fonctionnalités développées dans un seul lot.

Construis un système cohérent, pas une collection de pages et de boutons.
