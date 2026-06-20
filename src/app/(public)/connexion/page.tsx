import type { Metadata } from "next";
import { SimplePublicPage } from "@/components/marketing/SimplePublicPage";
import { publicPages } from "@/config/public-content";
import { visualAssets } from "@/config/visual-assets";

const page = publicPages.connexion;

export const metadata: Metadata = {
  title: "Espace client",
  description: page.description,
  robots: {
    index: false,
    follow: false
  }
};

export default function ConnexionPage() {
  return <SimplePublicPage page={page} visual={visualAssets.clientPortal} />;
}
