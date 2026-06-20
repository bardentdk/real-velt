import type { Metadata } from "next";
import { ContactPage as ContactMarketingPage } from "@/components/marketing/ContactPage";
import { publicPages } from "@/config/public-content";

const page = publicPages.contact;

export const metadata: Metadata = {
  title: "Contact",
  description: page.description
};

export default function ContactPage() {
  return <ContactMarketingPage />;
}
