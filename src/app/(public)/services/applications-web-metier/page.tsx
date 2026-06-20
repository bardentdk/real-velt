import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/marketing/ServiceDetailPage";
import { serviceDetailPages } from "@/config/public-content";

const service = serviceDetailPages.applicationsWebMetier;

export const metadata: Metadata = {
  title: "Applications web métier",
  description: service.description
};

export default function ApplicationsWebMetierPage() {
  return <ServiceDetailPage service={service} />;
}
