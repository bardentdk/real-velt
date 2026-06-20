import type {
  LocalSeoPageContent,
  PublicPageContent,
  ServiceDetailContent
} from "@/config/public-content";

export type PhotoAsset = {
  alt: string;
  credit: string;
  sourceUrl: string;
  src: string;
};

function unsplashImage(id: string) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;
}

export const photoAssets = {
  collaboration: {
    src: unsplashImage("photo-1633114128729-0a8dc13406b9"),
    alt: "Équipe en atelier autour de laptops et d'un tableau blanc.",
    credit: "Photo Unsplash, Windows",
    sourceUrl:
      "https://unsplash.com/photos/three-people-in-an-office-working-with-their-microsoft-laptops-4nSKsoYyuPQ"
  },
  responsiveDevices: {
    src: unsplashImage("photo-1690192699379-fb68bb749eaa"),
    alt: "Laptop et smartphone affichant une interface web responsive.",
    credit: "Photo Unsplash, Walls.io",
    sourceUrl:
      "https://unsplash.com/photos/a-person-holding-a-cell-phone-in-front-of-a-laptop-VkhP-zriXZQ"
  },
  analyticsDesk: {
    src: unsplashImage("photo-1712904321943-d9a752f1e41e"),
    alt: "Ordinateur portable avec tableau de bord analytique près d'une plante.",
    credit: "Photo Unsplash, Walls.io",
    sourceUrl:
      "https://unsplash.com/es/fotos/una-computadora-portatil-encima-de-un-escritorio-al-lado-de-una-planta-OUysfcaqT3s"
  },
  planningWall: {
    src: unsplashImage("photo-1503551723145-6c040742065b-v2"),
    alt: "Notes de planning épinglées sur un mur de travail.",
    credit: "Photo Unsplash",
    sourceUrl: "https://unsplash.com/s/photos/sticky-note"
  },
  notesWall: {
    src: unsplashImage("photo-1641355527446-232d7f1f2c10"),
    alt: "Mur couvert de notes colorées issues d'un atelier collaboratif.",
    credit: "Photo Unsplash",
    sourceUrl: "https://unsplash.com/s/photos/sticky-note"
  },
  meetingTable: {
    src: unsplashImage("photo-1646066490241-d386dbb63539"),
    alt: "Équipe réunie autour d'une table pour cadrer un projet numérique.",
    credit: "Photo Unsplash",
    sourceUrl: "https://unsplash.com/s/photos/team-huddle"
  }
} satisfies Record<string, PhotoAsset>;

export function photoForPublicPage(page: PublicPageContent): PhotoAsset {
  const key = `${page.eyebrow} ${page.title}`.toLowerCase();

  if (key.includes("méthode")) {
    return photoAssets.planningWall;
  }

  if (key.includes("connexion") || key.includes("client")) {
    return photoAssets.analyticsDesk;
  }

  return photoAssets.responsiveDevices;
}

export function photoForService(service: ServiceDetailContent): PhotoAsset {
  const key = service.eyebrow.toLowerCase();

  if (key.includes("application") || key.includes("extranet")) {
    return photoAssets.analyticsDesk;
  }

  if (key.includes("automatisation") || key.includes("maintenance")) {
    return photoAssets.planningWall;
  }

  if (key.includes("référencement")) {
    return photoAssets.meetingTable;
  }

  return photoAssets.responsiveDevices;
}

export function photoForLocalSeoPage(page: LocalSeoPageContent): PhotoAsset {
  const title = page.title.toLowerCase();

  if (title.includes("application") || title.includes("logiciel")) {
    return photoAssets.analyticsDesk;
  }

  if (title.includes("automatisation") || title.includes("maintenance")) {
    return photoAssets.planningWall;
  }

  if (title.includes("extranet")) {
    return photoAssets.collaboration;
  }

  if (title.includes("référencement") || title.includes("next.js")) {
    return photoAssets.meetingTable;
  }

  return photoAssets.responsiveDevices;
}
