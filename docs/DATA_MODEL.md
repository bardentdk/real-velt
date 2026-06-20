# Modèle de données

## Principes

- Identifiants robustes en `cuid`.
- Dates `createdAt`, `updatedAt`, archivage et suppression logique sur les ressources métier.
- Pas de cascade dangereuse pour les données client, documents, emails et audit.
- Notes internes séparées des contenus visibles par les clients.
- Actions sensibles journalisées dans `AuditLog`.
- Numérotation des documents protégée par séquence atomique.

## Domaines

- Identité et accès : `User`, `Role`, `Permission`, `UserPermission`, `Session`, `VerificationToken`, `PasswordResetToken`.
- Commercial : `Lead`, `Contact`, `Client`, `ClientMember`, `Project`, `ProjectMember`, `Milestone`.
- Catalogue : `Service`, `Offer`, `OfferItem`.
- Demandes : `Request`, `RequestComment`, `RequestAttachment`, `RequestStatusHistory`, `RequestEstimate`, `RequestApproval`.
- Documents commerciaux : `Proposal`, `ProposalVersion`, `ProposalSection`, `ProposalItem`, `ProposalStatusHistory`, `Proforma`, `ProformaItem`, `DocumentSequence`, `GeneratedDocument`, `DocumentTemplate`.
- Emails : `EmailTemplate`, `EmailDraft`, `EmailOutbox`, `EmailLog`.
- CMS : `Page`, `PortfolioProject`, `PortfolioMedia`, `Testimonial`, `FaqCategory`, `FaqItem`, `BlogPost`, `BlogCategory`, `BlogTag`, `BlogPostTag`, `MediaAsset`, `Redirect`.
- SEO et paramètres : `SeoMetadata`, `SiteSetting`, `BrandSetting`, `LegalSetting`, `EmailSetting`, `PdfSetting`, `PortalSetting`.
- Pilotage : `Notification`, `NotificationPreference`, `Activity`, `AuditLog`, `OnboardingProgress`, `AnalyticsEvent`, `ConsentRecord`.

## Statuts structurants

- Lead : `NEW`, `TO_REVIEW`, `QUALIFIED`, `DISCOVERY`, `PROPOSAL_PREPARATION`, `PROPOSAL_SENT`, `NEGOTIATION`, `WON`, `LOST`, `ARCHIVED`.
- Projet : `PROSPECT`, `PLANNING`, `ACTIVE`, `ON_HOLD`, `CLIENT_REVIEW`, `COMPLETED`, `CANCELLED`, `ARCHIVED`.
- Demande : `DRAFT`, `SUBMITTED`, `NEEDS_INFORMATION`, `UNDER_REVIEW`, `ESTIMATING`, `PROPOSAL_READY`, `WAITING_APPROVAL`, `APPROVED`, `PLANNED`, `IN_PROGRESS`, `CLIENT_REVIEW`, `COMPLETED`, `REJECTED`, `CANCELLED`, `ARCHIVED`.
- Proposition : `DRAFT`, `READY`, `SENT`, `VIEWED`, `CHANGES_REQUESTED`, `ACCEPTED`, `DECLINED`, `EXPIRED`, `CANCELLED`, `ARCHIVED`.
- Proforma : `DRAFT`, `GENERATED`, `SENT`, `VIEWED`, `ACCEPTED`, `CANCELLED`, `ARCHIVED`.
- Email : `DRAFT`, `QUEUED`, `SENDING`, `SENT`, `FAILED`, `CANCELLED`.

## Relations clés

- Un `Client` possède plusieurs contacts, membres, projets, documents et demandes.
- Un `Project` appartient à un client et regroupe jalons, membres, demandes et documents.
- Une `Request` peut être liée à un projet, des commentaires, pièces jointes, estimations et approbations.
- Une `Proposal` peut venir d'un prospect, client, projet ou demande.
- Une `Proforma` peut venir d'une proposition, d'un client ou d'un projet.
- Un `GeneratedDocument` conserve l'empreinte, le stockage et la visibilité.

## Suppression et audit

- Suppression logique par défaut pour clients, projets, demandes, documents, propositions, proformas et contenus publiés.
- Suppression physique réservée aux brouillons sans dépendance et aux fichiers temporaires.
- `AuditLog` append-only, non modifiable depuis l'interface standard.
- Les exports et anonymisations RGPD seront ajoutés par lot dédié.
