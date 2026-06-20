import type { PublicRoute } from "@/config/public-content";
import { cmsCollections } from "@/features/cms/content-model";

export const previewFallbackPath: PublicRoute = "/ressources";

export const previewBasePaths = cmsCollections.flatMap((collection) =>
  collection.previewBasePath ? [collection.previewBasePath] : []
);

export function isPreviewPathAllowed(path: string) {
  let decodedPath = path;

  try {
    decodedPath = decodeURIComponent(path);
  } catch {
    return false;
  }

  if (
    !decodedPath.startsWith("/") ||
    decodedPath.startsWith("//") ||
    decodedPath.includes("\\") ||
    decodedPath.includes("://") ||
    decodedPath.includes("?") ||
    decodedPath.includes("#")
  ) {
    return false;
  }

  return previewBasePaths.some(
    (basePath) => decodedPath === basePath || decodedPath.startsWith(`${basePath}/`)
  );
}
