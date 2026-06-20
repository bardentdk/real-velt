import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export const metadata: Metadata = {
  title: "Ressource indisponible",
  description:
    "Cette route prépare les ressources détaillées sans publier de contenu fictif.",
  robots: {
    index: false,
    follow: false
  }
};

export function generateStaticParams() {
  return [];
}

export default function ResourceDetailPage() {
  notFound();
}
