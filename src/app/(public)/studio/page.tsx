import type { Metadata } from "next";
import { StudioPage as StudioMarketingPage } from "@/components/marketing/StudioPage";
import { publicPages } from "@/config/public-content";

const page = publicPages.studio;

export const metadata: Metadata = {
  title: "Le studio",
  description: page.description
};

export default function StudioPage() {
  return <StudioMarketingPage />;
}
