import type { Metadata } from "next";
import { OffersPage as OffersMarketingPage } from "@/components/marketing/OffersPage";
import { publicPages } from "@/config/public-content";

const page = publicPages.offres;

export const metadata: Metadata = {
  title: "Offres",
  description: page.description
};

export default function OffresPage() {
  return <OffersMarketingPage />;
}
