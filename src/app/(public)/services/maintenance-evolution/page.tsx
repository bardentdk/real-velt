import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/marketing/ServiceDetailPage";
import { serviceDetailPages } from "@/config/public-content";

const service = serviceDetailPages.maintenanceEvolution;

export const metadata: Metadata = {
  title: "Maintenance et évolution",
  description: service.description
};

export default function MaintenanceEvolutionPage() {
  return <ServiceDetailPage service={service} />;
}
