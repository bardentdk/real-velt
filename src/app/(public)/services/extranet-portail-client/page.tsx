import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/marketing/ServiceDetailPage";
import { serviceDetailPages } from "@/config/public-content";

const service = serviceDetailPages.extranetPortailClient;

export const metadata: Metadata = {
  title: "Extranet et portail client",
  description: service.description
};

export default function ExtranetPortailClientPage() {
  return <ServiceDetailPage service={service} />;
}
