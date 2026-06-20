import type { Metadata } from "next";
import { LocalSeoPage } from "@/components/marketing/LocalSeoPage";
import { getLocalSeoPage } from "@/config/public-content";

const page = getLocalSeoPage("/creation-extranet-client-la-reunion");

export const metadata: Metadata = {
  title: "Création d’extranet client à La Réunion",
  description: page.description
};

export default function CreationExtranetClientLaReunionPage() {
  return <LocalSeoPage page={page} />;
}
