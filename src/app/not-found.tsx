import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { NotFoundPage } from "@/components/marketing/NotFoundPage";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <NotFoundPage />
      <SiteFooter />
    </>
  );
}
