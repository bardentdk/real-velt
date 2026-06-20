import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/marketing/ServiceDetailPage";
import { serviceDetailPages } from "@/config/public-content";

const service = serviceDetailPages.referencementLocal;

export const metadata: Metadata = {
  title: "Référencement local",
  description: service.description
};

export default function ReferencementLocalPage() {
  return <ServiceDetailPage service={service} />;
}
