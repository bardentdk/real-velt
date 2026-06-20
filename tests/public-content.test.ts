import { describe, expect, it } from "vitest";
import {
  legalNavigation,
  mainNavigation,
  caseStudyPolicies,
  contactPreparation,
  faqCategories,
  localSeoPages,
  offerFamilies,
  publicPages,
  resourceTopics,
  serviceDetailPages,
  solutionAudiences,
  studioPrinciples,
  type PublicRoute
} from "@/config/public-content";

const knownRoutes = new Set<PublicRoute>([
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
  "/contact",
  "/creation-site-internet-la-reunion",
  "/developpement-application-web-la-reunion",
  "/developpeur-nextjs-la-reunion",
  "/creation-extranet-client-la-reunion",
  "/automatisation-processus-la-reunion",
  "/maintenance-site-web-la-reunion",
  "/referencement-local-la-reunion",
  "/creation-logiciel-metier-la-reunion",
  "/connexion",
  "/mentions-legales",
  "/politique-de-confidentialite",
  "/politique-de-cookies",
  "/conditions-generales",
  "/diagnostic"
]);

describe("public content", () => {
  it("keeps navigation labels unique", () => {
    const labels = mainNavigation.map((item) => item.label);

    expect(new Set(labels).size).toBe(labels.length);
  });

  it("keeps legal navigation labels unique", () => {
    const labels = legalNavigation.map((item) => item.label);

    expect(new Set(labels).size).toBe(labels.length);
  });

  it("uses known routes for public page CTAs", () => {
    const ctaRoutes = Object.values(publicPages)
      .map((page) => page.cta?.href)
      .filter((href) => Boolean(href));

    expect(ctaRoutes.every((href) => knownRoutes.has(href as PublicRoute))).toBe(true);
  });

  it("documents each service with outcomes, use cases and deliverables", () => {
    const services = Object.values(serviceDetailPages);

    expect(services).toHaveLength(6);
    expect(
      services.every(
        (service) =>
          service.outcomes.length >= 4 &&
          service.useCases.length >= 4 &&
          service.deliverables.length >= 4
      )
    ).toBe(true);
  });

  it("provides enriched content for solutions, offers and studio", () => {
    expect(solutionAudiences).toHaveLength(3);
    expect(offerFamilies).toHaveLength(4);
    expect(studioPrinciples.length).toBeGreaterThanOrEqual(4);
  });

  it("provides enriched content for portfolio, resources, faq and contact", () => {
    expect(caseStudyPolicies).toHaveLength(3);
    expect(resourceTopics.length).toBeGreaterThanOrEqual(4);
    expect(faqCategories).toHaveLength(3);
    expect(contactPreparation.length).toBeGreaterThanOrEqual(5);
  });

  it("provides unique local SEO pages", () => {
    const slugs = localSeoPages.map((page) => page.slug);
    const titles = localSeoPages.map((page) => page.title);

    expect(localSeoPages).toHaveLength(8);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(titles).size).toBe(titles.length);
    expect(localSeoPages.every((page) => page.faq.length >= 2)).toBe(true);
  });
});
