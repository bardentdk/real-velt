import type { MetadataRoute } from "next";
import {
  localSeoPages,
  type FaqItem,
  type LocalSeoPageContent,
  type PublicRoute
} from "@/config/public-content";
import { projectConfig } from "@/config/project";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

type BreadcrumbItem = {
  name: string;
  path: PublicRoute;
};

export const noindexRoutes: PublicRoute[] = [
  "/connexion",
  "/mentions-legales",
  "/politique-de-confidentialite",
  "/politique-de-cookies",
  "/conditions-generales",
  "/diagnostic"
];

export const robotsDisallowRoutes = [
  ...noindexRoutes,
  "/api/preview",
  "/api/preview/disable"
];

export const publicStaticRoutes: PublicRoute[] = [
  "/",
  "/services",
  "/services/sites-web-premium",
  "/services/applications-web-metier",
  "/services/automatisation",
  "/services/extranet-portail-client",
  "/services/maintenance-evolution",
  "/services/referencement-local",
  "/solutions",
  "/realisations",
  "/offres",
  "/studio",
  "/methode",
  "/ressources",
  "/faq",
  "/contact"
];

export const sitemapRoutes = [
  ...publicStaticRoutes,
  ...localSeoPages.map((page) => page.slug)
] satisfies PublicRoute[];

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function buildSitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes.map((route) => ({
    url: absoluteUrl(route),
    lastModified: new Date("2026-06-19"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/services") ? 0.8 : 0.7
  }));
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}#organization`,
    name: projectConfig.name,
    slogan: projectConfig.tagline,
    url: siteUrl,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "La Réunion"
    },
    description:
      "Studio digital à La Réunion pour sites premium, applications métier, automatisations et espaces clients sur mesure.",
    knowsAbout: [
      "Création de site internet",
      "Développement web",
      "Application métier",
      "Extranet client",
      "Automatisation",
      "Référencement local"
    ]
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}#website`,
    name: projectConfig.name,
    url: siteUrl,
    inLanguage: "fr-FR"
  };
}

export function webPageJsonLd(page: Pick<LocalSeoPageContent, "title" | "description" | "slug">) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(page.slug)}#webpage`,
    name: page.title,
    description: page.description,
    url: absoluteUrl(page.slug),
    inLanguage: "fr-FR",
    isPartOf: {
      "@id": `${siteUrl}#website`
    },
    about: {
      "@id": `${absoluteUrl(page.slug)}#service`
    }
  };
}

export function serviceJsonLd(page: LocalSeoPageContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(page.slug)}#service`,
    name: page.title,
    description: page.description,
    serviceType: page.title,
    url: absoluteUrl(page.slug),
    provider: {
      "@id": `${siteUrl}#organization`
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "La Réunion"
    }
  };
}

export function faqPageJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export function breadcrumbListJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function localSeoPageJsonLd(page: LocalSeoPageContent) {
  return [
    webPageJsonLd(page),
    serviceJsonLd(page),
    faqPageJsonLd(page.faq),
    breadcrumbListJsonLd([
      { name: "Accueil", path: "/" },
      { name: page.title, path: page.slug }
    ])
  ];
}
