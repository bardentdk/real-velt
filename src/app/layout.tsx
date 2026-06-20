import type { Metadata } from "next";
import { SkipLink } from "@/components/ui/SkipLink";
import { projectConfig } from "@/config/project";
import "@/styles/tokens.css";
import "@/styles/reset.css";
import "@/styles/typography.css";
import "@/styles/animations.css";
import "@/styles/utilities.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${projectConfig.name} - Studio digital à La Réunion`,
    template: `%s | ${projectConfig.name}`
  },
  description:
    "Studio digital à La Réunion pour sites premium, applications métier, automatisations et espaces clients sur mesure.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: projectConfig.name
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
