import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { localSeoPages, serviceDetailPages } from "@/config/public-content";
import {
  visualAssets,
  visualForLocalSeoPage,
  visualForService
} from "@/config/visual-assets";

describe("visual assets", () => {
  it("points every registered visual to an existing local image with useful alt text", () => {
    for (const visual of Object.values(visualAssets)) {
      expect(visual.src).toMatch(/^\/images\/.+\.png$/);
      expect(visual.alt.length).toBeGreaterThan(24);
      expect(
        existsSync(join(process.cwd(), "public", visual.src.replace(/^\//, "")))
      ).toBe(true);
    }
  });

  it("maps service and local SEO pages to registered visuals", () => {
    const registeredSources = new Set(
      Object.values(visualAssets).map((visual) => visual.src)
    );

    for (const service of Object.values(serviceDetailPages)) {
      expect(registeredSources.has(visualForService(service).src)).toBe(true);
    }

    for (const page of localSeoPages) {
      expect(registeredSources.has(visualForLocalSeoPage(page).src)).toBe(true);
    }
  });
});
