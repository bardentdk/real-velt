import type { Metadata } from "next";
import { LocalSeoPage } from "@/components/marketing/LocalSeoPage";
import { getLocalSeoPage } from "@/config/public-content";

const page = getLocalSeoPage("/automatisation-processus-la-reunion");

export const metadata: Metadata = {
  title: page.title,
  description: page.description
};

export default function AutomatisationProcessusLaReunionPage() {
  return <LocalSeoPage page={page} />;
}
