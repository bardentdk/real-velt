import type { Metadata } from "next";
import { LocalSeoPage } from "@/components/marketing/LocalSeoPage";
import { getLocalSeoPage } from "@/config/public-content";

const page = getLocalSeoPage("/creation-logiciel-metier-la-reunion");

export const metadata: Metadata = {
  title: page.title,
  description: page.description
};

export default function CreationLogicielMetierLaReunionPage() {
  return <LocalSeoPage page={page} />;
}
