import type { Metadata } from "next";
import { LocalSeoPage } from "@/components/marketing/LocalSeoPage";
import { getLocalSeoPage } from "@/config/public-content";

const page = getLocalSeoPage("/developpeur-nextjs-la-reunion");

export const metadata: Metadata = {
  title: "Développeur Next.js à La Réunion",
  description: page.description
};

export default function DeveloppeurNextjsLaReunionPage() {
  return <LocalSeoPage page={page} />;
}
