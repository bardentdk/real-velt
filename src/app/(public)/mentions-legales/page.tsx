import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/LegalPage";
import { legalPages } from "@/config/public-content";

const page = legalPages.mentionsLegales;

export const metadata: Metadata = {
  title: "Mentions légales",
  description: page.description,
  robots: {
    index: false,
    follow: false
  }
};

export default function MentionsLegalesPage() {
  return <LegalPage page={page} />;
}
