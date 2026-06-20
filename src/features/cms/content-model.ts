import type { PublicRoute } from "@/config/public-content";

export type CmsFieldType =
  | "boolean"
  | "date"
  | "list"
  | "reference"
  | "richText"
  | "route"
  | "select"
  | "slug"
  | "text";

export type CmsField = {
  key: string;
  label: string;
  type: CmsFieldType;
  required: boolean;
  help: string;
};

export type CmsCollection = {
  key: string;
  label: string;
  purpose: string;
  draftable: boolean;
  previewBasePath?: PublicRoute;
  fields: CmsField[];
};

const editorialFields = [
  {
    key: "title",
    label: "Titre",
    type: "text",
    required: true,
    help: "Titre public ou interne du contenu."
  },
  {
    key: "slug",
    label: "Slug",
    type: "slug",
    required: true,
    help: "Identifiant d'URL validé avant publication."
  },
  {
    key: "description",
    label: "Description",
    type: "text",
    required: true,
    help: "Résumé court pour les pages, cartes et métadonnées."
  },
  {
    key: "status",
    label: "Statut",
    type: "select",
    required: true,
    help: "Brouillon, en relecture, publié ou archivé."
  }
] satisfies CmsField[];

export const cmsCollections = [
  {
    key: "resources",
    label: "Ressources",
    purpose:
      "Préparer les guides et analyses sans publier de contenus artificiels pour remplir le blog.",
    draftable: true,
    previewBasePath: "/ressources",
    fields: [
      ...editorialFields,
      {
        key: "category",
        label: "Catégorie",
        type: "select",
        required: true,
        help: "Guide, analyse, SEO ou note de méthode."
      },
      {
        key: "body",
        label: "Corps",
        type: "richText",
        required: true,
        help: "Contenu éditorial vérifié avant publication."
      }
    ]
  },
  {
    key: "caseStudies",
    label: "Réalisations",
    purpose:
      "Publier uniquement les projets autorisés, avec anonymisation possible et preuves validées.",
    draftable: true,
    previewBasePath: "/realisations",
    fields: [
      ...editorialFields,
      {
        key: "isAnonymized",
        label: "Anonymisé",
        type: "boolean",
        required: true,
        help: "Indique si le client doit rester masqué publiquement."
      },
      {
        key: "proofs",
        label: "Preuves validées",
        type: "list",
        required: false,
        help: "Captures, résultats ou liens autorisés."
      }
    ]
  },
  {
    key: "offers",
    label: "Offres",
    purpose:
      "Administrer les familles Launch, Flow, SaaS et Care sans figer les prix dans le code.",
    draftable: true,
    previewBasePath: "/offres",
    fields: [
      ...editorialFields,
      {
        key: "includes",
        label: "Inclus",
        type: "list",
        required: true,
        help: "Livrables et périmètre annoncés."
      },
      {
        key: "excludes",
        label: "Exclusions",
        type: "list",
        required: true,
        help: "Limites explicites pour éviter les attentes floues."
      }
    ]
  },
  {
    key: "faqs",
    label: "FAQ",
    purpose:
      "Centraliser les questions fréquentes avant génération de FAQPage par page ou catégorie.",
    draftable: true,
    previewBasePath: "/faq",
    fields: [
      {
        key: "question",
        label: "Question",
        type: "text",
        required: true,
        help: "Question courte formulée côté client."
      },
      {
        key: "answer",
        label: "Réponse",
        type: "richText",
        required: true,
        help: "Réponse factuelle, sans engagement commercial inventé."
      },
      {
        key: "category",
        label: "Catégorie",
        type: "reference",
        required: true,
        help: "Regroupement éditorial de la FAQ."
      }
    ]
  },
  {
    key: "redirects",
    label: "Redirections",
    purpose:
      "Préparer les anciennes URLs, aliases et chemins SEO sans disperser les règles dans les routes.",
    draftable: false,
    fields: [
      {
        key: "source",
        label: "Source",
        type: "route",
        required: true,
        help: "Ancien chemin à rediriger."
      },
      {
        key: "destination",
        label: "Destination",
        type: "route",
        required: true,
        help: "Page publique canonique."
      },
      {
        key: "permanent",
        label: "Permanent",
        type: "boolean",
        required: true,
        help: "Passage en permanent uniquement après validation de production."
      }
    ]
  }
] satisfies CmsCollection[];

export const draftableCmsCollections = cmsCollections.filter((collection) => collection.draftable);
