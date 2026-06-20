import type { Metadata } from "next";
import { SimplePublicPage } from "@/components/marketing/SimplePublicPage";
import { publicPages } from "@/config/public-content";
import { visualAssets } from "@/config/visual-assets";

const page = publicPages.services;

export const metadata: Metadata = {
  title: "Services",
  description: page.description
};

export default function ServicesPage() {
  return <SimplePublicPage page={page} visual={visualAssets.services} />;
}
