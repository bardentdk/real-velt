import { describe, expect, it } from "vitest";
import { localSeoPages } from "@/config/public-content";
import { buildSeoAudit } from "@/features/seo/audit";
import {
  buildSitemap,
  breadcrumbListJsonLd,
  faqPageJsonLd,
  localSeoPageJsonLd,
  noindexRoutes,
  robotsDisallowRoutes,
  serviceJsonLd,
  sitemapRoutes,
  webPageJsonLd
} from "@/lib/seo/site";

describe("seo foundations", () => {
  it("includes local SEO pages in the sitemap routes", () => {
    const localRoutes = localSeoPages.map((page) => page.slug);

    expect(localRoutes.every((route) => sitemapRoutes.includes(route))).toBe(true);
  });

  it("keeps noindex routes out of sitemap", () => {
    expect(noindexRoutes.some((route) => sitemapRoutes.includes(route))).toBe(false);
  });

  it("keeps previews and noindex routes disallowed from robots", () => {
    expect(noindexRoutes.every((route) => robotsDisallowRoutes.includes(route))).toBe(true);
    expect(robotsDisallowRoutes).toContain("/api/preview");
    expect(robotsDisallowRoutes).toContain("/api/preview/disable");
  });

  it("builds absolute sitemap URLs", () => {
    const sitemap = buildSitemap();

    expect(sitemap.length).toBe(sitemapRoutes.length);
    expect(sitemap.every((entry) => entry.url.startsWith("http"))).toBe(true);
  });

  it("builds local SEO JSON-LD entities per page", () => {
    const page = localSeoPages[0];
    const entities = localSeoPageJsonLd(page);

    expect(entities.map((entity) => entity["@type"])).toEqual([
      "WebPage",
      "Service",
      "FAQPage",
      "BreadcrumbList"
    ]);
    expect(webPageJsonLd(page)["@id"]).toContain("#webpage");
    expect(serviceJsonLd(page)["@id"]).toContain("#service");
    expect(faqPageJsonLd(page.faq).mainEntity).toHaveLength(page.faq.length);
    expect(
      breadcrumbListJsonLd([
        { name: "Accueil", path: "/" },
        { name: page.title, path: page.slug }
      ]).itemListElement
    ).toHaveLength(2);
  });

  it("builds an SEO audit without failing controls", () => {
    const audit = buildSeoAudit();
    const ids = audit.checks.map((check) => check.id);

    expect(audit.summary.fail).toBe(0);
    expect(audit.summary.total).toBe(audit.checks.length);
    expect(ids).toEqual([
      "sitemap-unique-indexable",
      "robots-noindex-preview",
      "metadata-foundations",
      "local-pages-coverage",
      "local-jsonld",
      "faq-coverage",
      "redirects-safe",
      "preview-paths"
    ]);
  });
});
