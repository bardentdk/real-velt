import { describe, expect, it } from "vitest";
import { cmsCollections, draftableCmsCollections } from "@/features/cms/content-model";
import { isPreviewPathAllowed, previewBasePaths } from "@/features/cms/preview";

describe("cms foundations", () => {
  it("keeps CMS collection keys unique", () => {
    const keys = cmsCollections.map((collection) => collection.key);

    expect(cmsCollections.length).toBeGreaterThanOrEqual(5);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("documents required fields for each collection", () => {
    expect(cmsCollections.every((collection) => collection.fields.length >= 2)).toBe(true);
    expect(
      cmsCollections.every((collection) =>
        collection.fields.some((field) => field.required && field.help.length > 0)
      )
    ).toBe(true);
  });

  it("exposes preview paths only for draftable collections", () => {
    expect(draftableCmsCollections.every((collection) => collection.previewBasePath)).toBe(true);
    expect(previewBasePaths).toEqual(
      draftableCmsCollections.map((collection) => collection.previewBasePath)
    );
  });

  it("allows only internal preview paths", () => {
    expect(isPreviewPathAllowed("/ressources")).toBe(true);
    expect(isPreviewPathAllowed("/ressources/guide-site-web")).toBe(true);
    expect(isPreviewPathAllowed("https://example.com")).toBe(false);
    expect(isPreviewPathAllowed("//example.com")).toBe(false);
    expect(isPreviewPathAllowed("/admin")).toBe(false);
    expect(isPreviewPathAllowed("/ressources?draft=1")).toBe(false);
  });
});
