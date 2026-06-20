import type { NextConfig } from "next";
import { buildRedirects } from "./src/config/redirects";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "images.unsplash.com",
        protocol: "https"
      }
    ]
  },
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  redirects: async () => buildRedirects(),
  serverExternalPackages: ["@prisma/client", "prisma", "puppeteer"],
  typedRoutes: true
};

export default nextConfig;
