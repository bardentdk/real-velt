import {
  faqCategories,
  localSeoPages,
  publicPages,
  serviceDetailPages
} from "@/config/public-content";
import { redirectRules } from "@/config/redirects";
import { previewBasePaths } from "@/features/cms/preview";
import {
  localSeoPageJsonLd,
  noindexRoutes,
  robotsDisallowRoutes,
  sitemapRoutes
} from "@/lib/seo/site";

export type SeoAuditStatus = "pass" | "warning" | "fail";

export type SeoAuditCheck = {
  id: string;
  label: string;
  status: SeoAuditStatus;
  detail: string;
};

export type SeoAuditSummary = {
  total: number;
  pass: number;
  warning: number;
  fail: number;
};

type MetadataSource = {
  title: string;
  description: string;
};

const expectedLocalJsonLdTypes = ["WebPage", "Service", "FAQPage", "BreadcrumbList"];

function countStatuses(checks: SeoAuditCheck[]): SeoAuditSummary {
  return checks.reduce(
    (summary, check) => ({
      ...summary,
      [check.status]: summary[check.status] + 1
    }),
    { total: checks.length, pass: 0, warning: 0, fail: 0 }
  );
}

function hasUniqueValues(values: string[]) {
  return new Set(values).size === values.length;
}

function getMetadataSources(): MetadataSource[] {
  return [
    ...Object.values(publicPages),
    ...Object.values(serviceDetailPages),
    ...localSeoPages
  ].map((page) => ({
    title: page.title,
    description: page.description
  }));
}

export function buildSeoAudit() {
  const metadataSources = getMetadataSources();
  const sitemapRouteSet = new Set(sitemapRoutes);
  const localSlugs = localSeoPages.map((page) => page.slug);
  const redirectSources = redirectRules.map((rule) => rule.source);
  const missingMetadata = metadataSources.filter(
    (page) => page.title.trim().length < 3 || page.description.trim().length < 50
  );
  const localJsonLdComplete = localSeoPages.every((page) => {
    const entityTypes = localSeoPageJsonLd(page).map((entity) => entity["@type"]);

    return expectedLocalJsonLdTypes.every((type) => entityTypes.includes(type));
  });

  const checks: SeoAuditCheck[] = [
    {
      id: "sitemap-unique-indexable",
      label: "Sitemap indexable",
      status:
        hasUniqueValues(sitemapRoutes) &&
        noindexRoutes.every((route) => !sitemapRouteSet.has(route))
          ? "pass"
          : "fail",
      detail: `${sitemapRoutes.length} routes indexables, sans route noindex attendue.`
    },
    {
      id: "robots-noindex-preview",
      label: "Robots noindex et previews",
      status: [...noindexRoutes, "/api/preview", "/api/preview/disable"].every((route) =>
        robotsDisallowRoutes.includes(route)
      )
        ? "pass"
        : "fail",
      detail: "Les routes provisoires, diagnostic et preview sont exclues du crawl."
    },
    {
      id: "metadata-foundations",
      label: "Titres et descriptions",
      status: missingMetadata.length === 0 ? "pass" : "warning",
      detail:
        missingMetadata.length === 0
          ? `${metadataSources.length} contenus publics ont un titre et une description exploitables.`
          : `${missingMetadata.length} contenu(s) doivent être complétés avant production.`
    },
    {
      id: "local-pages-coverage",
      label: "Pages locales",
      status:
        localSeoPages.length === 8 &&
        hasUniqueValues(localSlugs) &&
        localSlugs.every((route) => sitemapRouteSet.has(route))
          ? "pass"
          : "fail",
      detail: `${localSeoPages.length} pages locales uniques sont reliées au sitemap.`
    },
    {
      id: "local-jsonld",
      label: "JSON-LD local",
      status: localJsonLdComplete ? "pass" : "fail",
      detail: "Chaque page locale publie WebPage, Service, FAQPage et BreadcrumbList."
    },
    {
      id: "faq-coverage",
      label: "FAQ structurée",
      status:
        localSeoPages.every((page) => page.faq.length >= 2) &&
        faqCategories.every((category) => category.items.length >= 2)
          ? "pass"
          : "warning",
      detail: "Les pages locales et catégories FAQ disposent de questions exploitables."
    },
    {
      id: "redirects-safe",
      label: "Redirections",
      status:
        hasUniqueValues(redirectSources) &&
        redirectRules.every((rule) => sitemapRouteSet.has(rule.destination) && !rule.permanent)
          ? "pass"
          : "fail",
      detail: `${redirectRules.length} redirections temporaires pointent vers des routes canoniques.`
    },
    {
      id: "preview-paths",
      label: "Previews CMS",
      status:
        previewBasePaths.length > 0 &&
        previewBasePaths.every((path) => sitemapRouteSet.has(path))
          ? "pass"
          : "fail",
      detail: "Les previews sont limitées aux bases publiques administrables."
    }
  ];

  return {
    checks,
    summary: countStatuses(checks)
  };
}
