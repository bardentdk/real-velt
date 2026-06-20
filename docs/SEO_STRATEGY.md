# Stratégie SEO

## Positionnement

Velt vise les recherches autour du studio digital à La Réunion, de la création de site internet, du développement web, des applications métier, des extranets, de l'automatisation, de la maintenance et du référencement local.

## Règles

- Aucun contenu local dupliqué artificiellement.
- Aucun faux avis, faux chiffre, faux prix, faux horaire ou fausse adresse.
- `areaServed` doit refléter La Réunion sans inventer d'implantation.
- Les pages privées, previews, admin et extranet seront `noindex`.
- Les pages légales provisoires restent `noindex` tant que les informations réelles ne sont pas validées.
- Les contenus devront être administrables dès la phase CMS.

## Fondations techniques en place

- `app/robots.ts` et `app/sitemap.ts`.
- Exclusion des routes provisoires ou privées du sitemap.
- JSON-LD global Organization/ProfessionalService et WebSite.
- JSON-LD par page locale : WebPage, Service, FAQPage et BreadcrumbList.
- Redirections SEO centralisées dans `src/config/redirects.ts`.
- Preview CMS protégée par `CMS_PREVIEW_SECRET`.
- Page 404 utile avec liens de récupération.
- Centre SEO technique `/diagnostic/seo` en `noindex`.
- Audit testable : sitemap, robots/noindex, métadonnées, pages locales, JSON-LD, FAQ, redirections et previews.

## Fondations techniques à venir

- Canonical par route si le besoin dépasse les métadonnées actuelles.
- Open Graph enrichi et image sociale configurable.
- Générateurs JSON-LD Article, Person et Offer uniquement lorsque les données réelles existent.
- Centre SEO avancé : canonicals, liens internes cassés, images sans alt, contenus non publiés, slugs dupliqués, pages orphelines, dates de mise à jour, aperçu snippet et aperçu Open Graph.

## Pages locales utiles

- Création de site internet à La Réunion.
- Développement d'application web à La Réunion.
- Développeur Next.js à La Réunion.
- Création d'extranet client à La Réunion.
- Automatisation des processus à La Réunion.
- Maintenance de site web à La Réunion.
- Référencement local à La Réunion.
- Création de logiciel métier à La Réunion.
