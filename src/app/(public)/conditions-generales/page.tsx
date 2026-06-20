import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/LegalPage";
import { legalPages } from "@/config/public-content";

const page = legalPages.conditionsGenerales;

export const metadata: Metadata = {
  title: "Conditions générales",
  description: page.description,
  robots: {
    index: false,
    follow: false
  }
};

export default function ConditionsGeneralesPage() {
  return <LegalPage page={page} />;
}
