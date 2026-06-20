import { describe, expect, it } from "vitest";
import { buildRedirects, redirectRules } from "@/config/redirects";
import { sitemapRoutes } from "@/lib/seo/site";

describe("redirect foundations", () => {
  it("keeps redirect sources unique", () => {
    const sources = redirectRules.map((rule) => rule.source);

    expect(new Set(sources).size).toBe(sources.length);
  });

  it("redirects only to known sitemap destinations", () => {
    expect(redirectRules.every((rule) => sitemapRoutes.includes(rule.destination))).toBe(true);
  });

  it("keeps initial redirects temporary until production validation", () => {
    expect(buildRedirects()).toEqual(
      redirectRules.map((rule) => ({
        source: rule.source,
        destination: rule.destination,
        permanent: false
      }))
    );
  });
});
