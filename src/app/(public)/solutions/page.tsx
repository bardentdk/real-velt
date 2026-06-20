import type { Metadata } from "next";
import { SolutionsPage as SolutionsMarketingPage } from "@/components/marketing/SolutionsPage";
import { publicPages } from "@/config/public-content";

const page = publicPages.solutions;

export const metadata: Metadata = {
  title: "Solutions",
  description: page.description
};

export default function SolutionsPage() {
  return <SolutionsMarketingPage />;
}
