import type { Metadata } from "next";
import { SimplePublicPage } from "@/components/marketing/SimplePublicPage";
import { publicPages } from "@/config/public-content";
import { visualAssets } from "@/config/visual-assets";

const page = publicPages.methode;

export const metadata: Metadata = {
  title: "Méthode",
  description: page.description
};

export default function MethodePage() {
  return <SimplePublicPage page={page} visual={visualAssets.method} />;
}
