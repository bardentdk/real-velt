import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/marketing/ServiceDetailPage";
import { serviceDetailPages } from "@/config/public-content";

const service = serviceDetailPages.sitesWebPremium;

export const metadata: Metadata = {
  title: "Sites web premium",
  description: service.description
};

export default function SitesWebPremiumPage() {
  return <ServiceDetailPage service={service} />;
}
