import type { Metadata } from "next";
import { RealisationsPage as RealisationsMarketingPage } from "@/components/marketing/RealisationsPage";
import { publicPages } from "@/config/public-content";

const page = publicPages.realisations;

export const metadata: Metadata = {
  title: "Réalisations",
  description: page.description
};

export default function RealisationsPage() {
  return <RealisationsMarketingPage />;
}
