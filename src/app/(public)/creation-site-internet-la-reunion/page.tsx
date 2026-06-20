import type { Metadata } from "next";
import { LocalSeoPage } from "@/components/marketing/LocalSeoPage";
import { getLocalSeoPage } from "@/config/public-content";

const page = getLocalSeoPage("/creation-site-internet-la-reunion");

export const metadata: Metadata = {
  title: "Création de site internet à La Réunion",
  description: page.description
};

export default function CreationSiteInternetLaReunionPage() {
  return <LocalSeoPage page={page} />;
}
