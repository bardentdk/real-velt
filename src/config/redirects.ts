import type { PublicRoute } from "@/config/public-content";

export type RedirectRule = {
  source: string;
  destination: PublicRoute;
  permanent: boolean;
};

export const redirectRules = [
  {
    source: "/creation-site-la-reunion",
    destination: "/creation-site-internet-la-reunion",
    permanent: false
  },
  {
    source: "/application-web-la-reunion",
    destination: "/developpement-application-web-la-reunion",
    permanent: false
  },
  {
    source: "/developpeur-next-la-reunion",
    destination: "/developpeur-nextjs-la-reunion",
    permanent: false
  },
  {
    source: "/extranet-client-la-reunion",
    destination: "/creation-extranet-client-la-reunion",
    permanent: false
  },
  {
    source: "/logiciel-metier-la-reunion",
    destination: "/creation-logiciel-metier-la-reunion",
    permanent: false
  }
] satisfies RedirectRule[];

export function buildRedirects() {
  return redirectRules.map((rule) => ({
    source: rule.source,
    destination: rule.destination,
    permanent: rule.permanent
  }));
}
