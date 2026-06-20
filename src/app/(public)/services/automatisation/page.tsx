import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/marketing/ServiceDetailPage";
import { serviceDetailPages } from "@/config/public-content";

const service = serviceDetailPages.automatisation;

export const metadata: Metadata = {
  title: "Automatisation",
  description: service.description
};

export default function AutomatisationPage() {
  return <ServiceDetailPage service={service} />;
}
