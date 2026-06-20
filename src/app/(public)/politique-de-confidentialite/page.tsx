import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/LegalPage";
import { legalPages } from "@/config/public-content";

const page = legalPages.confidentialite;

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: page.description,
  robots: {
    index: false,
    follow: false
  }
};

export default function PolitiqueDeConfidentialitePage() {
  return <LegalPage page={page} />;
}
