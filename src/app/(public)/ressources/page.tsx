import type { Metadata } from "next";
import { RessourcesPage as RessourcesMarketingPage } from "@/components/marketing/RessourcesPage";
import { publicPages } from "@/config/public-content";

const page = publicPages.ressources;

export const metadata: Metadata = {
  title: "Ressources",
  description: page.description
};

export default function RessourcesPage() {
  return <RessourcesMarketingPage />;
}
