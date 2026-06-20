import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/LegalPage";
import { legalPages } from "@/config/public-content";

const page = legalPages.cookies;

export const metadata: Metadata = {
  title: "Politique de cookies",
  description: page.description,
  robots: {
    index: false,
    follow: false
  }
};

export default function PolitiqueDeCookiesPage() {
  return <LegalPage page={page} />;
}
