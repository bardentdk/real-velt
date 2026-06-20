import type { Metadata } from "next";
import { LocalSeoPage } from "@/components/marketing/LocalSeoPage";
import { getLocalSeoPage } from "@/config/public-content";

const page = getLocalSeoPage("/developpement-application-web-la-reunion");

export const metadata: Metadata = {
  title: "Développement d’application web à La Réunion",
  description: page.description
};

export default function DeveloppementApplicationWebLaReunionPage() {
  return <LocalSeoPage page={page} />;
}
