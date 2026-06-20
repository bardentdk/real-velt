import type { Metadata } from "next";
import { HomePage } from "@/components/marketing/HomePage";

export const metadata: Metadata = {
  title: "Studio digital à La Réunion",
  description:
    "Velt conçoit des sites premium, applications métier, automatisations et espaces clients sur mesure pour les entreprises de La Réunion."
};

export default function Page() {
  return <HomePage />;
}
