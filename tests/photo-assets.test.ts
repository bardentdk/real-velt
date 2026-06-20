import { describe, expect, it } from "vitest";
import { localSeoPages, publicPages, serviceDetailPages } from "@/config/public-content";
import {
  photoAssets,
  photoForLocalSeoPage,
  photoForPublicPage,
  photoForService
} from "@/config/photo-assets";

describe("photo assets", () => {
  it("uses real remote photo sources with descriptive metadata", () => {
    for (const photo of Object.values(photoAssets)) {
      const url = new URL(photo.src);

      expect(url.protocol).toBe("https:");
      expect(url.hostname).toBe("images.unsplash.com");
      expect(url.searchParams.get("fit")).toBe("crop");
      expect(photo.alt.length).toBeGreaterThan(24);
      expect(photo.credit).toMatch(/Unsplash/i);
      expect(photo.sourceUrl).toMatch(/^https:\/\/unsplash\.com\//);
    }
  });

  it("maps public, service and local SEO pages to registered photos", () => {
    const registeredSources = new Set(
      Object.values(photoAssets).map((photo) => photo.src)
    );

    for (const page of Object.values(publicPages)) {
      expect(registeredSources.has(photoForPublicPage(page).src)).toBe(true);
    }

    for (const service of Object.values(serviceDetailPages)) {
      expect(registeredSources.has(photoForService(service).src)).toBe(true);
    }

    for (const page of localSeoPages) {
      expect(registeredSources.has(photoForLocalSeoPage(page).src)).toBe(true);
    }
  });
});
