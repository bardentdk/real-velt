import type { Metadata } from "next";
import { FaqPage as FaqMarketingPage } from "@/components/marketing/FaqPage";
import { publicPages } from "@/config/public-content";

const page = publicPages.faq;

export const metadata: Metadata = {
  title: "FAQ",
  description: page.description
};

export default function FaqPage() {
  return <FaqMarketingPage />;
}
