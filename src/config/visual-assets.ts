import type { LocalSeoPageContent, ServiceDetailContent } from "@/config/public-content";

export type VisualAsset = {
  src: string;
  alt: string;
};

export const visualAssets = {
  services: {
    src: "/images/velt-site-premium.png",
    alt: "Illustration d'un site web responsive conçu comme un actif commercial."
  },
  method: {
    src: "/images/velt-method.png",
    alt: "Illustration d'une méthode projet en quatre étapes reliées."
  },
  clientPortal: {
    src: "/images/velt-extranet.png",
    alt: "Illustration d'un espace client avec suivi des demandes et documents."
  },
  sitePremium: {
    src: "/images/velt-site-premium.png",
    alt: "Illustration d'un site premium responsive avec interface desktop et mobile."
  },
  businessApp: {
    src: "/images/velt-application-metier.png",
    alt: "Illustration d'une application métier avec tableaux de bord et cartes de suivi."
  },
  automation: {
    src: "/images/velt-automation-flow.png",
    alt: "Illustration d'un workflow d'automatisation reliant documents, validations et notifications."
  },
  extranet: {
    src: "/images/velt-extranet.png",
    alt: "Illustration d'un extranet client avec espace sécurisé et suivi centralisé."
  },
  maintenance: {
    src: "/images/velt-maintenance.png",
    alt: "Illustration d'une maintenance web avec contrôle, correction et suivi technique."
  },
  localSeo: {
    src: "/images/velt-local-seo.png",
    alt: "Illustration d'un référencement local avec progression, structure et visibilité."
  },
  solutions: {
    src: "/images/velt-solutions.png",
    alt: "Illustration de solutions numériques structurées autour de besoins métiers."
  },
  offers: {
    src: "/images/velt-offers.png",
    alt: "Illustration de familles d'offres digitales présentées en cartes."
  },
  studio: {
    src: "/images/velt-studio.png",
    alt: "Illustration du studio Velt avec interface produit et ancrage local discret."
  },
  realisations: {
    src: "/images/velt-realisations.png",
    alt: "Illustration de cas d'étude présentés sous forme de cartes vérifiables."
  },
  ressources: {
    src: "/images/velt-ressources.png",
    alt: "Illustration de ressources éditoriales et guides numériques."
  },
  faq: {
    src: "/images/velt-faq.png",
    alt: "Illustration d'une FAQ structurée en questions et réponses."
  },
  contact: {
    src: "/images/velt-contact.png",
    alt: "Illustration d'un échange projet avec message et fiche de qualification."
  },
  legal: {
    src: "/images/velt-legal.png",
    alt: "Illustration d'un document légal à compléter et valider."
  },
  notFound: {
    src: "/images/velt-not-found.png",
    alt: "Illustration d'une page introuvable avec chemins de retour."
  }
} satisfies Record<string, VisualAsset>;

export function visualForService(service: ServiceDetailContent): VisualAsset {
  const key = service.eyebrow.toLowerCase();

  if (key.includes("application")) {
    return visualAssets.businessApp;
  }

  if (key.includes("automatisation")) {
    return visualAssets.automation;
  }

  if (key.includes("extranet")) {
    return visualAssets.extranet;
  }

  if (key.includes("maintenance")) {
    return visualAssets.maintenance;
  }

  if (key.includes("référencement")) {
    return visualAssets.localSeo;
  }

  return visualAssets.sitePremium;
}

export function visualForLocalSeoPage(page: LocalSeoPageContent): VisualAsset {
  const title = page.title.toLowerCase();

  if (title.includes("application") || title.includes("logiciel")) {
    return visualAssets.businessApp;
  }

  if (title.includes("automatisation")) {
    return visualAssets.automation;
  }

  if (title.includes("extranet")) {
    return visualAssets.extranet;
  }

  if (title.includes("maintenance")) {
    return visualAssets.maintenance;
  }

  if (title.includes("référencement") || title.includes("next.js")) {
    return visualAssets.localSeo;
  }

  return visualAssets.sitePremium;
}
