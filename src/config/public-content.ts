export type PublicRoute =
  | "/"
  | "/services"
  | "/services/sites-web-premium"
  | "/services/applications-web-metier"
  | "/services/automatisation"
  | "/services/extranet-portail-client"
  | "/services/maintenance-evolution"
  | "/services/referencement-local"
  | "/solutions"
  | "/realisations"
  | "/offres"
  | "/studio"
  | "/methode"
  | "/ressources"
  | "/faq"
  | "/contact"
  | "/creation-site-internet-la-reunion"
  | "/developpement-application-web-la-reunion"
  | "/developpeur-nextjs-la-reunion"
  | "/creation-extranet-client-la-reunion"
  | "/automatisation-processus-la-reunion"
  | "/maintenance-site-web-la-reunion"
  | "/referencement-local-la-reunion"
  | "/creation-logiciel-metier-la-reunion"
  | "/connexion"
  | "/mentions-legales"
  | "/politique-de-confidentialite"
  | "/politique-de-cookies"
  | "/conditions-generales"
  | "/diagnostic";

export type NavigationItem = {
  label: string;
  href: PublicRoute;
};

export type PublicPageSection = {
  title: string;
  body: string;
  items?: string[];
  href?: PublicRoute;
  linkLabel?: string;
};

export type PublicPageContent = {
  eyebrow: string;
  title: string;
  description: string;
  sections: PublicPageSection[];
  cta?: {
    label: string;
    href: PublicRoute;
  };
};

export type ServiceDetailContent = {
  eyebrow: string;
  title: string;
  description: string;
  outcomes: string[];
  useCases: string[];
  deliverables: string[];
  process: PublicPageSection[];
  related: {
    label: string;
    href: PublicRoute;
  };
};

export type LegalPageContent = {
  eyebrow: string;
  title: string;
  description: string;
  placeholders: PublicPageSection[];
};

export type SolutionAudience = {
  id: string;
  label: string;
  title: string;
  description: string;
  painPoints: string[];
  response: string[];
  relatedService: {
    label: string;
    href: PublicRoute;
  };
};

export type OfferFamily = {
  id: string;
  label: string;
  title: string;
  description: string;
  bestFor: string;
  includes: string[];
  excludes: string[];
  nextStep: string;
};

export type StudioPrinciple = {
  title: string;
  body: string;
};

export type CaseStudyPolicy = {
  title: string;
  body: string;
  checks: string[];
};

export type ResourceTopic = {
  title: string;
  description: string;
  category: string;
  intent: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqCategory = {
  id: string;
  label: string;
  title: string;
  items: FaqItem[];
};

export type ContactPreparationItem = {
  label: string;
  help: string;
};

export type LocalSeoPageContent = {
  slug: PublicRoute;
  eyebrow: string;
  title: string;
  description: string;
  problem: string;
  response: string;
  deliverables: string[];
  useCases: string[];
  faq: FaqItem[];
  related: {
    label: string;
    href: PublicRoute;
  };
};

export const mainNavigation: NavigationItem[] = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Offres", href: "/offres" },
  { label: "Le studio", href: "/studio" },
  { label: "Ressources", href: "/ressources" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Espace client", href: "/connexion" }
];

export const footerNavigation: NavigationItem[] = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Méthode", href: "/methode" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" }
];

export const legalNavigation: NavigationItem[] = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Confidentialité", href: "/politique-de-confidentialite" },
  { label: "Cookies", href: "/politique-de-cookies" },
  { label: "Conditions générales", href: "/conditions-generales" }
];

export const publicPages = {
  services: {
    eyebrow: "Services",
    title: "Des services pensés comme des leviers d’activité.",
    description:
      "Velt accompagne les entreprises de La Réunion dans la création de sites premium, d’applications métier, d’automatisations et d’espaces clients.",
    sections: [
      {
        title: "Sites web premium",
        body: "Des sites rapides, administrables et conçus comme de vrais actifs commerciaux, avec une base SEO solide.",
        href: "/services/sites-web-premium",
        linkLabel: "Détailler ce service"
      },
      {
        title: "Applications métier",
        body: "Des interfaces sur mesure pour suivre les dossiers, réduire les doubles saisies et mieux piloter les opérations.",
        href: "/services/applications-web-metier",
        linkLabel: "Détailler ce service"
      },
      {
        title: "Automatisation et extranet",
        body: "Des parcours qui centralisent les demandes, les documents, les validations et les échanges clients.",
        href: "/services/automatisation",
        linkLabel: "Voir l’automatisation"
      }
    ],
    cta: { label: "Parler de votre projet", href: "/contact" }
  },
  solutions: {
    eyebrow: "Solutions",
    title: "Des solutions adaptées aux processus réels.",
    description:
      "Le site positionne Velt sur les besoins concrets des PME, centres de formation et organisations qui veulent simplifier leur système numérique.",
    sections: [
      {
        title: "PME réunionnaises",
        body: "Structurer la présence en ligne, les demandes entrantes, les contenus et les outils internes sans multiplier les plateformes."
      },
      {
        title: "Centres de formation",
        body: "Préparer des extranets, suivis de dossiers, documents et demandes avec une architecture prête pour les phases métier."
      },
      {
        title: "Processus administratifs",
        body: "Transformer les fichiers dispersés et échanges manuels en workflows contrôlés, auditables et maintenables."
      }
    ],
    cta: { label: "Explorer la méthode", href: "/methode" }
  },
  realisations: {
    eyebrow: "Réalisations",
    title: "Des cas d’étude publiés uniquement avec des données fiables.",
    description:
      "Aucune réalisation, note, résultat ou témoignage ne sera inventé. Les projets seront publiés avec accord et contexte vérifiable.",
    sections: [
      {
        title: "Transparence",
        body: "Les réalisations afficheront les objectifs, la solution, la stack et les résultats uniquement lorsqu’ils sont autorisés et vérifiés."
      },
      {
        title: "Confidentialité",
        body: "Les projets sensibles pourront être anonymisés ou rester internes selon les règles configurées dans l’administration."
      }
    ],
    cta: { label: "Voir les services", href: "/services" }
  },
  offres: {
    eyebrow: "Offres",
    title: "Des accompagnements configurables, sans prix figés dans le code.",
    description:
      "Les offres Velt Launch, Flow, SaaS et Care sont prévues comme contenus administrables. Les prix et inclusions seront pilotés depuis l’administration.",
    sections: [
      {
        title: "Launch",
        body: "Créer ou refondre une présence web premium avec une base technique durable."
      },
      {
        title: "Flow",
        body: "Automatiser des processus et créer des outils métier pour réduire les tâches manuelles."
      },
      {
        title: "Care",
        body: "Maintenir, surveiller et faire évoluer un produit numérique dans la durée."
      }
    ],
    cta: { label: "Demander une étude", href: "/contact" }
  },
  studio: {
    eyebrow: "Le studio",
    title: "Un studio digital orienté produit, clarté et précision.",
    description:
      "Velt travaille comme un studio : cadrage, architecture, contenu, interface, développement, suivi et amélioration continue.",
    sections: [
      {
        title: "Positionnement",
        body: "La communication met l’accent sur la transformation, la centralisation et la fiabilité plutôt que sur la simple production de pages."
      },
      {
        title: "Ancrage local",
        body: "La Réunion est la zone d’intervention principale, sans fausse adresse ni implantation inventée."
      },
      {
        title: "Exigence",
        body: "Les choix techniques privilégient la maintenabilité, la performance, la sécurité et l’accessibilité."
      }
    ],
    cta: { label: "Découvrir la méthode", href: "/methode" }
  },
  methode: {
    eyebrow: "Méthode",
    title: "Un processus lisible, du cadrage à l’amélioration continue.",
    description:
      "La méthode Velt doit aider les clients à comprendre ce qui est construit, pourquoi, dans quel ordre et avec quels critères de validation.",
    sections: [
      {
        title: "Cadrer",
        body: "Clarifier les objectifs, contraintes, utilisateurs, contenus, risques et priorités avant de produire."
      },
      {
        title: "Concevoir",
        body: "Transformer les besoins en architecture, parcours, interfaces et règles métier testables."
      },
      {
        title: "Livrer et améliorer",
        body: "Valider, mesurer, documenter et préparer les évolutions futures sans dépendance fragile."
      }
    ],
    cta: { label: "Parler de votre projet", href: "/contact" }
  },
  ressources: {
    eyebrow: "Ressources",
    title: "Un futur centre de contenus utile, pas un blog rempli pour le volume.",
    description:
      "Les ressources seront rédigées en français, avec un angle concret pour les entreprises réunionnaises et sans répétition artificielle de mots-clés.",
    sections: [
      {
        title: "Guides",
        body: "Des contenus pour comprendre les sites premium, les applications métier, l’automatisation et le référencement local."
      },
      {
        title: "Analyses",
        body: "Des réponses aux problèmes fréquents : outils vieillissants, fichiers dispersés, demandes clients mal suivies."
      }
    ],
    cta: { label: "Voir la FAQ", href: "/faq" }
  },
  faq: {
    eyebrow: "FAQ",
    title: "Des réponses courtes avant une FAQ administrable complète.",
    description:
      "Cette première FAQ pose les questions clés sans inventer de conditions commerciales définitives.",
    sections: [
      {
        title: "Combien coûte un site sur mesure ?",
        body: "Le budget dépend du périmètre, des contenus, des fonctionnalités, de l’intégration et du niveau d’accompagnement. Les offres seront configurables."
      },
      {
        title: "Quelle différence entre un site et une application métier ?",
        body: "Un site présente et convertit. Une application métier aide aussi à exécuter, suivre ou automatiser des opérations internes."
      },
      {
        title: "Puis-je demander des évolutions après livraison ?",
        body: "Oui, l’architecture prévoit un espace client et un suivi des demandes dans les phases suivantes."
      }
    ],
    cta: { label: "Poser une question", href: "/contact" }
  },
  contact: {
    eyebrow: "Contact",
    title: "Préparer un échange utile autour de votre projet.",
    description:
      "Le formulaire qualifié sera livré dans la phase prospects. Cette page prépare déjà les informations attendues pour cadrer une demande.",
    sections: [
      {
        title: "À préciser",
        body: "Objectif métier, contexte, public concerné, délais souhaités, contraintes existantes et niveau d’urgence."
      },
      {
        title: "À éviter",
        body: "Les demandes trop vagues ralentissent le cadrage. Le futur formulaire guidera le client étape par étape."
      }
    ],
    cta: { label: "Voir les services", href: "/services" }
  },
  connexion: {
    eyebrow: "Espace client",
    title: "L’espace client sera activé après les phases d’authentification.",
    description:
      "Cette entrée publique prépare le parcours, mais les sessions, invitations et permissions seront livrées en Phase 3.",
    sections: [
      {
        title: "Objectif",
        body: "Permettre aux clients de suivre leurs projets, demandes, documents et validations dans un espace sécurisé."
      },
      {
        title: "Sécurité",
        body: "L’accès sera protégé par une authentification, des rôles, des permissions et des contrôles serveur."
      }
    ],
    cta: { label: "Retour à l’accueil", href: "/" }
  }
} satisfies Record<string, PublicPageContent>;

export const serviceDetailPages = {
  sitesWebPremium: {
    eyebrow: "Sites web premium",
    title: "Créer un site qui porte l’image, le contenu et la conversion.",
    description:
      "Un site Velt doit rester rapide, lisible, administrable et pensé pour transformer les visiteurs qualifiés en demandes mieux cadrées.",
    outcomes: [
      "Présenter l’activité avec une identité claire et crédible.",
      "Structurer les contenus pour la recherche locale à La Réunion.",
      "Réduire le poids JavaScript et préserver un HTML utile côté serveur.",
      "Préparer les futures évolutions sans reconstruire tout le socle."
    ],
    useCases: [
      "Refonte d’un site vieillissant.",
      "Création de site internet à La Réunion pour une PME ou un cabinet.",
      "Landing page pour une offre stratégique.",
      "Site institutionnel avec contenus administrables à terme."
    ],
    deliverables: [
      "Architecture de pages.",
      "Composants responsive.",
      "Métadonnées de base.",
      "Fondations SEO et performance.",
      "Documentation de reprise."
    ],
    process: [
      {
        title: "Cadrage éditorial",
        body: "Clarifier les messages, preuves disponibles, offres, appels à l’action et contenus manquants."
      },
      {
        title: "Conception d’interface",
        body: "Créer des sections utiles, lisibles et adaptées aux parcours de décision professionnels."
      },
      {
        title: "Développement",
        body: "Construire le site avec Next.js, CSS personnalisé, Sora et des composants réutilisables."
      }
    ],
    related: { label: "Voir le référencement local", href: "/services/referencement-local" }
  },
  applicationsWebMetier: {
    eyebrow: "Applications métier",
    title: "Développer des outils qui suivent vos vrais processus.",
    description:
      "Une application métier Velt centralise des données, statuts, documents et actions qui seraient autrement dispersés entre tableurs, emails et outils génériques.",
    outcomes: [
      "Réduire les doubles saisies.",
      "Clarifier les statuts et responsabilités.",
      "Créer des interfaces adaptées au métier du client.",
      "Préparer les permissions, l’audit et les exports futurs."
    ],
    useCases: [
      "Dashboard de suivi interne.",
      "Outil métier pour centre de formation.",
      "Gestion de demandes, documents ou validations.",
      "Portail administratif pour une équipe réduite."
    ],
    deliverables: [
      "Modèle de données documenté.",
      "Parcours utilisateur.",
      "Interface responsive.",
      "Validations serveur.",
      "Tests ciblés sur les règles critiques."
    ],
    process: [
      {
        title: "Cartographie",
        body: "Identifier les flux, exceptions, statuts et données réellement utiles."
      },
      {
        title: "Prototype fonctionnel",
        body: "Valider la structure avant d’empiler des écrans ou des options secondaires."
      },
      {
        title: "Industrialisation",
        body: "Sécuriser les accès, l’audit, les erreurs et la maintenance."
      }
    ],
    related: { label: "Voir les extranets", href: "/services/extranet-portail-client" }
  },
  automatisation: {
    eyebrow: "Automatisation",
    title: "Automatiser les tâches qui consomment du temps sans créer de flou.",
    description:
      "L’automatisation doit retirer des gestes répétitifs, fiabiliser les échanges et préserver une trace claire des actions importantes.",
    outcomes: [
      "Générer des documents ou emails à partir de données contrôlées.",
      "Limiter les oublis et doubles clics.",
      "Notifier les bonnes personnes au bon moment.",
      "Conserver un journal des actions sensibles."
    ],
    useCases: [
      "Accusés de réception.",
      "Notifications de demandes.",
      "Génération de proformas ou propositions.",
      "Relances individuelles liées à un projet."
    ],
    deliverables: [
      "Règles métier documentées.",
      "Files d’attente ou actions serveur adaptées.",
      "Journalisation minimale.",
      "Gestion des erreurs non bavarde.",
      "Tests sur les scénarios critiques."
    ],
    process: [
      {
        title: "Choisir les bons déclencheurs",
        body: "Ne pas automatiser une étape ambiguë avant d’avoir clarifié sa règle."
      },
      {
        title: "Sécuriser les données",
        body: "Valider les entrées, masquer les secrets et éviter les doublons."
      },
      {
        title: "Mesurer l’effet",
        body: "Observer les gains réels sans ajouter une couche difficile à maintenir."
      }
    ],
    related: { label: "Voir les applications métier", href: "/services/applications-web-metier" }
  },
  extranetPortailClient: {
    eyebrow: "Extranet client",
    title: "Créer un espace client clair pour les demandes, documents et validations.",
    description:
      "L’extranet Velt vise à remplacer les échanges dispersés par un espace sécurisé où chaque demande, fichier et décision garde son contexte.",
    outcomes: [
      "Donner une vue simple sur les projets actifs.",
      "Permettre la création de demandes qualifiées.",
      "Conserver l’historique des échanges et validations.",
      "Protéger les documents privés par permissions serveur."
    ],
    useCases: [
      "Suivi de projet client.",
      "Demandes d’évolution.",
      "Validation d’estimation.",
      "Partage de livrables ou ressources."
    ],
    deliverables: [
      "Dashboard client.",
      "CRUD de demandes.",
      "Commentaires et pièces jointes.",
      "Historique de statut.",
      "Contrôles d’appartenance client/projet."
    ],
    process: [
      {
        title: "Définir les droits",
        body: "Séparer propriétaire client, membres, collaborateurs et administrateurs."
      },
      {
        title: "Simplifier les écrans",
        body: "L’interface client doit rester plus directe que l’administration."
      },
      {
        title: "Auditer les actions",
        body: "Les validations, changements de statut et documents sensibles doivent être traçables."
      }
    ],
    related: { label: "Voir la maintenance", href: "/services/maintenance-evolution" }
  },
  maintenanceEvolution: {
    eyebrow: "Maintenance et évolution",
    title: "Faire vivre un produit numérique sans repartir de zéro.",
    description:
      "La maintenance Velt prépare les corrections, évolutions, optimisations et contrôles nécessaires pour garder un produit fiable dans la durée.",
    outcomes: [
      "Corriger sans casser les parcours existants.",
      "Documenter les changements structurants.",
      "Surveiller les dépendances et le build.",
      "Prioriser les évolutions selon leur valeur métier."
    ],
    useCases: [
      "Maintenance de site internet.",
      "Évolution d’un extranet.",
      "Optimisation technique ou SEO.",
      "Reprise progressive d’un outil existant."
    ],
    deliverables: [
      "Roadmap d’évolution.",
      "Correctifs testés.",
      "Suivi des risques.",
      "Documentation de reprise.",
      "Checklist de livraison."
    ],
    process: [
      {
        title: "Diagnostiquer",
        body: "Identifier les points fragiles, dépendances, dette technique et priorités réelles."
      },
      {
        title: "Intervenir par lots",
        body: "Livrer des changements petits, vérifiables et réversibles lorsque possible."
      },
      {
        title: "Améliorer",
        body: "Renforcer progressivement performance, accessibilité, sécurité et contenu."
      }
    ],
    related: { label: "Voir les sites premium", href: "/services/sites-web-premium" }
  },
  referencementLocal: {
    eyebrow: "Référencement local",
    title: "Construire une visibilité locale durable, sans artifices.",
    description:
      "Le référencement local de Velt repose sur une structure claire, des pages utiles, des contenus sincères et des performances solides.",
    outcomes: [
      "Créer des pages qui répondent à une intention réelle.",
      "Structurer titres, descriptions, canonicals et maillage interne.",
      "Préparer des données structurées cohérentes avec le contenu visible.",
      "Éviter les fausses promesses et les pages locales dupliquées."
    ],
    useCases: [
      "Création de site internet à La Réunion.",
      "Développement web à La Réunion.",
      "Développeur Next.js à La Réunion.",
      "Référencement local à La Réunion."
    ],
    deliverables: [
      "Architecture SEO.",
      "Métadonnées.",
      "Pages locales utiles.",
      "Maillage interne.",
      "Recommandations éditoriales."
    ],
    process: [
      {
        title: "Comprendre l’intention",
        body: "Définir ce que recherche vraiment la personne avant de rédiger la page."
      },
      {
        title: "Structurer le contenu",
        body: "Présenter problème, solution, livrables, cas d’usage, FAQ et CTA sans bourrage de mots-clés."
      },
      {
        title: "Mesurer et ajuster",
        body: "Suivre les pages, liens, contenus incomplets et performances avec des indicateurs explicables."
      }
    ],
    related: { label: "Voir les services", href: "/services" }
  }
} satisfies Record<string, ServiceDetailContent>;

export const legalPages = {
  mentionsLegales: {
    eyebrow: "Conformité",
    title: "Mentions légales à compléter avant mise en ligne.",
    description:
      "Cette page est un emplacement de configuration. Elle ne constitue pas un conseil juridique définitif et ne doit pas être publiée comme contenu final sans validation.",
    placeholders: [
      {
        title: "Identité de l’éditeur",
        body: "Nom légal, forme juridique, SIREN ou SIRET, responsable de publication et coordonnées publiques configurables."
      },
      {
        title: "Hébergement",
        body: "Nom, adresse et contact de l’hébergeur à renseigner selon l’environnement de production retenu."
      },
      {
        title: "Propriété intellectuelle",
        body: "Règles d’usage des contenus, marques, images, textes et éléments graphiques."
      }
    ]
  },
  confidentialite: {
    eyebrow: "Confidentialité",
    title: "Politique de confidentialité à finaliser avec les traitements réels.",
    description:
      "Les traitements de données devront refléter les formulaires, comptes, statistiques, documents et emails réellement activés.",
    placeholders: [
      {
        title: "Données collectées",
        body: "Identité, contact, entreprise, demandes, pièces jointes, traces d’activité et consentements selon les modules livrés."
      },
      {
        title: "Finalités",
        body: "Traitement des demandes, suivi client, sécurité, obligations légales, amélioration du service et statistiques first-party configurables."
      },
      {
        title: "Droits",
        body: "Accès, rectification, suppression, opposition, export et contact à renseigner avant production."
      }
    ]
  },
  cookies: {
    eyebrow: "Cookies",
    title: "Politique de cookies à adapter aux services réellement activés.",
    description:
      "La première version prévoit des statistiques first-party désactivables et aucun profil publicitaire.",
    placeholders: [
      {
        title: "Cookies nécessaires",
        body: "Sessions, sécurité, préférences et fonctionnement de l’espace client lorsque l’authentification sera active."
      },
      {
        title: "Mesure d’audience",
        body: "Événements first-party agrégés, consentement lorsque requis et absence de suivi publicitaire."
      },
      {
        title: "Gestion du choix",
        body: "Préférences de consentement et modalités de retrait à configurer."
      }
    ]
  },
  conditionsGenerales: {
    eyebrow: "Conditions",
    title: "Conditions générales à rédiger selon les offres finales.",
    description:
      "Les prix, délais, modalités de paiement, maintenance, propriété et responsabilités ne doivent pas être inventés dans le code.",
    placeholders: [
      {
        title: "Périmètre",
        body: "Prestations, livrables, exclusions, responsabilités client et processus de validation."
      },
      {
        title: "Paiement",
        body: "Acompte, échéancier, retards, TVA et mentions légales à renseigner selon la situation réelle."
      },
      {
        title: "Maintenance et évolution",
        body: "Conditions d’intervention, demandes d’évolution, support, réversibilité et archivage."
      }
    ]
  }
} satisfies Record<string, LegalPageContent>;

export const solutionAudiences = [
  {
    id: "pme",
    label: "PME",
    title: "PME réunionnaises",
    description:
      "Pour les structures qui veulent mieux convertir, centraliser les demandes et moderniser leurs outils sans se perdre dans une stack trop lourde.",
    painPoints: [
      "Site vieillissant ou peu crédible.",
      "Demandes commerciales difficiles à qualifier.",
      "Suivi dispersé entre emails, tableurs et messageries.",
      "Peu de visibilité sur les priorités numériques."
    ],
    response: [
      "Un site public plus clair.",
      "Des formulaires mieux cadrés.",
      "Un futur espace de suivi client.",
      "Une base technique prête pour l’évolution."
    ],
    relatedService: { label: "Voir les sites premium", href: "/services/sites-web-premium" }
  },
  {
    id: "formation",
    label: "Formation",
    title: "Centres de formation",
    description:
      "Pour les organismes qui manipulent beaucoup de dossiers, documents, relances et échanges apprenants ou entreprises.",
    painPoints: [
      "Documents difficiles à retrouver.",
      "Demandes administratives répétitives.",
      "Trop de suivi manuel.",
      "Interfaces internes peu adaptées aux parcours de formation."
    ],
    response: [
      "Structuration des dossiers.",
      "Portail ou extranet dédié.",
      "Historique des demandes.",
      "Automatisations documentées et auditables."
    ],
    relatedService: {
      label: "Voir les applications métier",
      href: "/services/applications-web-metier"
    }
  },
  {
    id: "process",
    label: "Processus",
    title: "Processus administratifs",
    description:
      "Pour les équipes qui veulent remplacer les outils génériques et les doubles saisies par des workflows plus fiables.",
    painPoints: [
      "Informations contradictoires selon les fichiers.",
      "Relances oubliées.",
      "Validations sans trace claire.",
      "Tâches simples mais trop fréquentes."
    ],
    response: [
      "Modèle de données commun.",
      "États et priorités centralisés.",
      "Notifications et actions serveur.",
      "Journalisation des changements importants."
    ],
    relatedService: { label: "Voir l’automatisation", href: "/services/automatisation" }
  }
] satisfies SolutionAudience[];

export const offerFamilies = [
  {
    id: "launch",
    label: "Launch",
    title: "Velt Launch",
    description:
      "Créer ou refondre un site public premium avec une base claire, rapide et évolutive.",
    bestFor: "Entreprises qui veulent crédibiliser leur présence en ligne et générer des demandes mieux qualifiées.",
    includes: [
      "Architecture de pages.",
      "Interface responsive.",
      "Fondations SEO.",
      "Composants publics réutilisables."
    ],
    excludes: [
      "Prix figé sans cadrage.",
      "Témoignages ou chiffres inventés.",
      "Page locale dupliquée artificiellement."
    ],
    nextStep: "Cadrer les contenus, offres, preuves disponibles et priorités de lancement."
  },
  {
    id: "flow",
    label: "Flow",
    title: "Velt Flow",
    description:
      "Créer un outil métier ou une automatisation pour réduire les tâches manuelles et centraliser le suivi.",
    bestFor: "Structures qui utilisent encore trop d’emails, fichiers et suivis manuels.",
    includes: [
      "Cartographie du processus.",
      "Interface métier.",
      "Validations et statuts.",
      "Préparation des audits et notifications."
    ],
    excludes: [
      "Automatisation d’une règle floue.",
      "Connexion non nécessaire à tous les outils.",
      "Microservices ou architecture disproportionnée."
    ],
    nextStep: "Identifier le processus à plus forte valeur et ses exceptions réelles."
  },
  {
    id: "saas",
    label: "SaaS",
    title: "Velt SaaS",
    description:
      "Structurer un produit web sur mesure avec une architecture prête à évoluer par lots.",
    bestFor: "Porteurs de projets qui veulent tester puis consolider un produit numérique sérieux.",
    includes: [
      "Architecture modulaire.",
      "Parcours produit.",
      "Modèle de données initial.",
      "Qualité et documentation de reprise."
    ],
    excludes: [
      "Multi-tenant complet sans validation du besoin.",
      "IA autonome publiant sans contrôle.",
      "Marketplace ou application native dans le premier périmètre."
    ],
    nextStep: "Définir le produit minimum utile, les rôles, les données et les risques."
  },
  {
    id: "care",
    label: "Care",
    title: "Velt Care",
    description:
      "Maintenir, corriger, surveiller et faire évoluer un site ou produit numérique dans la durée.",
    bestFor: "Entreprises qui veulent un produit fiable, documenté et améliorable après la livraison.",
    includes: [
      "Corrections ciblées.",
      "Évolutions par lots.",
      "Surveillance du build.",
      "Recommandations performance, SEO et accessibilité."
    ],
    excludes: [
      "Promesse de première position Google.",
      "Maintenance sans périmètre clair.",
      "Données client dans les traces de développement."
    ],
    nextStep: "Auditer l’existant et prioriser les corrections par impact."
  }
] satisfies OfferFamily[];

export const studioPrinciples = [
  {
    title: "Clarté avant volume",
    body: "Un bon produit numérique rend les décisions plus faciles. Velt privilégie les écrans et contenus qui servent un objectif précis."
  },
  {
    title: "Technique lisible",
    body: "Le code, les composants et la documentation doivent pouvoir être repris par lots sans relire tout le projet."
  },
  {
    title: "Sobriété commerciale",
    body: "Le discours doit vendre une transformation concrète sans inventer d’équipe, de chiffres ou de garanties impossibles."
  },
  {
    title: "Évolution maîtrisée",
    body: "Chaque brique prépare les suivantes : CMS, extranet, demandes, PDF, emails, analytics et pilotage interne."
  }
] satisfies StudioPrinciple[];

export const caseStudyPolicies = [
  {
    title: "Publier uniquement ce qui est autorisé",
    body: "Chaque réalisation devra être validée avant publication, avec une mention claire si le client doit rester anonyme.",
    checks: [
      "Accord de publication obtenu.",
      "Client affichable ou anonymisation validée.",
      "Captures et livrables autorisés.",
      "Résultats mesurables vérifiés."
    ]
  },
  {
    title: "Montrer la démarche, pas seulement l’écran final",
    body: "Un cas d’étude utile explique le contexte, le problème métier, les arbitrages et les limites du périmètre.",
    checks: [
      "Problématique formulée simplement.",
      "Objectifs séparés des livrables.",
      "Fonctionnalités décrites sans jargon vide.",
      "Stack et contraintes indiquées."
    ]
  },
  {
    title: "Préserver la confidentialité",
    body: "Les projets sensibles peuvent être présentés sous forme anonymisée ou rester réservés à l’administration.",
    checks: [
      "Données client retirées des visuels.",
      "URLs privées non exposées.",
      "Documents confidentiels exclus.",
      "Témoignage absent si non validé."
    ]
  }
] satisfies CaseStudyPolicy[];

export const resourceTopics = [
  {
    title: "Comment transformer un site en actif commercial ?",
    description:
      "Un guide pour relier message, structure, CTA, performance et suivi des demandes.",
    category: "Guide",
    intent: "Création de site internet à La Réunion"
  },
  {
    title: "Quand remplacer un fichier Excel par une application métier ?",
    description:
      "Une grille de décision pour identifier les signaux de friction, les coûts cachés et le bon premier périmètre.",
    category: "Analyse",
    intent: "Application métier sur mesure"
  },
  {
    title: "Extranet client : ce qu’il faut cadrer avant de développer",
    description:
      "Droits, documents, demandes, validations et notifications à clarifier avant l’interface.",
    category: "Guide",
    intent: "Création d’extranet client"
  },
  {
    title: "Référencement local : créer des pages utiles sans duplication",
    description:
      "Une méthode pour couvrir les intentions locales sans produire des contenus artificiels.",
    category: "SEO",
    intent: "Référencement local à La Réunion"
  }
] satisfies ResourceTopic[];

export const faqCategories = [
  {
    id: "projet",
    label: "Projet",
    title: "Cadrage du projet",
    items: [
      {
        question: "Combien coûte un site sur mesure ?",
        answer:
          "Le budget dépend du périmètre, des contenus, des fonctionnalités, de l’intégration et du niveau d’accompagnement. Les tarifs ne seront pas figés dans le code."
      },
      {
        question: "Combien de temps dure un projet ?",
        answer:
          "La durée dépend du volume de pages, des validations, des fonctionnalités et de la disponibilité des contenus. Le cadrage sert précisément à éviter une estimation floue."
      },
      {
        question: "Comment se déroule le paiement ?",
        answer:
          "Les conditions de paiement devront être configurées dans l’administration et validées dans les documents commerciaux. Aucun échéancier définitif n’est inventé ici."
      }
    ]
  },
  {
    id: "metier",
    label: "Métier",
    title: "Sites, outils métier et extranet",
    items: [
      {
        question: "Quelle différence entre un site vitrine et une application métier ?",
        answer:
          "Un site présente et convertit. Une application métier aide aussi à exécuter, suivre ou automatiser des opérations internes avec des règles et statuts."
      },
      {
        question: "Puis-je demander des évolutions après livraison ?",
        answer:
          "Oui, l’architecture prévoit la maintenance, les demandes d’évolution et un futur espace client pour centraliser les échanges."
      },
      {
        question: "Comment fonctionne l’espace client ?",
        answer:
          "Il sera livré dans les phases dédiées : authentification, projets, demandes, documents, commentaires, validations et permissions serveur."
      }
    ]
  },
  {
    id: "seo",
    label: "SEO",
    title: "Visibilité et maintenance",
    items: [
      {
        question: "Le référencement est-il inclus ?",
        answer:
          "Les fondations techniques et éditoriales sont prévues. Les contenus, pages locales, suivis et optimisations dépendront du périmètre retenu."
      },
      {
        question: "Travaillez-vous avec les entreprises de toute La Réunion ?",
        answer:
          "La Réunion est la zone principale d’intervention. Le site peut citer les zones de l’île de façon sincère, sans fausse adresse ni implantation inventée."
      },
      {
        question: "Pouvez-vous reprendre un site existant ?",
        answer:
          "Oui, après diagnostic. Une reprise peut commencer par corriger, clarifier et documenter avant d’ajouter de nouvelles fonctionnalités."
      }
    ]
  }
] satisfies FaqCategory[];

export const contactPreparation = [
  {
    label: "Objectif métier",
    help: "Ce que le projet doit améliorer : conversion, suivi, gain de temps, centralisation, image ou maintenance."
  },
  {
    label: "Contexte actuel",
    help: "Outils utilisés, site existant, fichiers, emails, processus manuels ou contraintes techniques."
  },
  {
    label: "Public concerné",
    help: "Clients, prospects, équipe interne, apprenants, partenaires ou administrateurs."
  },
  {
    label: "Priorité",
    help: "Ce qui doit être livré en premier pour créer de la valeur sans élargir inutilement le périmètre."
  },
  {
    label: "Contenus disponibles",
    help: "Textes, logo, visuels, documents, offres, réalisations autorisées et informations légales."
  }
] satisfies ContactPreparationItem[];

export const localSeoPages = [
  {
    slug: "/creation-site-internet-la-reunion",
    eyebrow: "SEO local",
    title: "Création de site internet à La Réunion",
    description:
      "Créer un site internet à La Réunion qui valorise l’activité, structure les contenus et transforme mieux les demandes entrantes.",
    problem:
      "Beaucoup d’entreprises disposent d’un site peu différenciant, difficile à faire évoluer ou trop léger pour soutenir une démarche commerciale locale.",
    response:
      "Velt conçoit des sites premium avec une architecture claire, des contenus hiérarchisés, une base SEO solide et un socle technique prêt à évoluer.",
    deliverables: [
      "Architecture de pages utile.",
      "Interface responsive avec Sora.",
      "Métadonnées de base.",
      "Maillage interne initial.",
      "Documentation de reprise."
    ],
    useCases: [
      "Refonte d’un site vieillissant.",
      "Création d’un site pour une PME réunionnaise.",
      "Présentation d’une offre premium.",
      "Préparation d’un futur CMS interne."
    ],
    faq: [
      {
        question: "Le site peut-il être administrable ?",
        answer:
          "Oui, l’architecture prévoit un CMS interne dans une phase dédiée afin d’éviter la dépendance à un CMS externe."
      },
      {
        question: "Le référencement local est-il automatique ?",
        answer:
          "Non. Le socle aide, mais le référencement local demande structure, contenu utile, performance et régularité."
      }
    ],
    related: { label: "Voir les sites web premium", href: "/services/sites-web-premium" }
  },
  {
    slug: "/developpement-application-web-la-reunion",
    eyebrow: "SEO local",
    title: "Développement d’application web à La Réunion",
    description:
      "Concevoir une application web métier pour centraliser les données, suivre les statuts et réduire les tâches manuelles.",
    problem:
      "Les processus importants finissent souvent dans des fichiers, emails et outils génériques qui ne reflètent pas le métier.",
    response:
      "Velt structure le modèle de données, les rôles, les parcours et les règles métier avant de développer des écrans maintenables.",
    deliverables: [
      "Cartographie du processus.",
      "Modèle de données initial.",
      "Interface métier.",
      "Validations serveur.",
      "Tests ciblés."
    ],
    useCases: [
      "Dashboard interne.",
      "Outil métier pour centre de formation.",
      "Suivi de demandes.",
      "Gestion de documents et validations."
    ],
    faq: [
      {
        question: "Faut-il tout développer dès le départ ?",
        answer:
          "Non. Le projet doit commencer par un périmètre utile, testable et évolutif."
      },
      {
        question: "Une application web remplace-t-elle tous les outils ?",
        answer:
          "Pas forcément. Elle doit d’abord centraliser ce qui crée le plus de friction ou de perte d’information."
      }
    ],
    related: { label: "Voir les applications métier", href: "/services/applications-web-metier" }
  },
  {
    slug: "/developpeur-nextjs-la-reunion",
    eyebrow: "SEO local",
    title: "Développeur Next.js à La Réunion",
    description:
      "Développer avec Next.js des sites et applications rapides, maintenables et adaptés aux besoins métier.",
    problem:
      "Un projet moderne peut vite devenir fragile si l’architecture, le rendu serveur, les composants et les dépendances ne sont pas cadrés.",
    response:
      "Velt utilise Next.js App Router, TypeScript strict, CSS personnalisé et une architecture modulaire par domaine.",
    deliverables: [
      "Architecture App Router.",
      "Server Components par défaut.",
      "Composants accessibles.",
      "Scripts qualité.",
      "Build documenté."
    ],
    useCases: [
      "Site public performant.",
      "Application métier.",
      "Extranet client.",
      "Produit SaaS en cadrage progressif."
    ],
    faq: [
      {
        question: "Pourquoi Next.js ?",
        answer:
          "Next.js permet de combiner rendu serveur, routage moderne, performance et évolutivité pour des produits web sérieux."
      },
      {
        question: "Utilisez-vous Tailwind ?",
        answer:
          "Non. Le projet utilise un CSS personnalisé et des CSS Modules, conformément aux contraintes du cahier."
      }
    ],
    related: { label: "Voir la méthode", href: "/methode" }
  },
  {
    slug: "/creation-extranet-client-la-reunion",
    eyebrow: "SEO local",
    title: "Création d’extranet client à La Réunion",
    description:
      "Créer un extranet client pour centraliser demandes, documents, commentaires, validations et historique.",
    problem:
      "Les échanges client peuvent devenir difficiles à suivre lorsque les demandes, documents et décisions restent dispersés dans les emails.",
    response:
      "Velt prépare un espace client sécurisé, avec rôles, permissions serveur, demandes, pièces jointes et historique auditables.",
    deliverables: [
      "Dashboard client.",
      "Gestion des demandes.",
      "Commentaires et documents.",
      "Historique des statuts.",
      "Permissions côté serveur."
    ],
    useCases: [
      "Suivi de projets clients.",
      "Demandes d’évolution.",
      "Validation d’estimations.",
      "Partage de livrables."
    ],
    faq: [
      {
        question: "L’extranet est-il public ?",
        answer:
          "Non. Les accès doivent être authentifiés et contrôlés côté serveur."
      },
      {
        question: "Peut-on joindre des fichiers ?",
        answer:
          "Oui, avec validation MIME, limite de taille, stockage contrôlé et permissions adaptées dans les phases dédiées."
      }
    ],
    related: { label: "Voir les extranets", href: "/services/extranet-portail-client" }
  },
  {
    slug: "/automatisation-processus-la-reunion",
    eyebrow: "SEO local",
    title: "Automatisation de processus à La Réunion",
    description:
      "Automatiser les processus répétitifs à La Réunion pour gagner en clarté, limiter les doubles saisies et fiabiliser les actions importantes.",
    problem:
      "Les relances, validations, notifications et documents répétés consomment du temps lorsqu'ils restent gérés à la main ou dans des outils dispersés.",
    response:
      "Velt identifie les déclencheurs utiles, clarifie les règles métier et développe des automatisations contrôlées avec traces, validations et gestion d'erreur.",
    deliverables: [
      "Cartographie du processus.",
      "Règles métier documentées.",
      "Actions serveur ou workflows ciblés.",
      "Notifications utiles.",
      "Journalisation des actions sensibles."
    ],
    useCases: [
      "Relances de dossiers.",
      "Accusés de réception.",
      "Génération de documents.",
      "Notifications internes liées à un statut."
    ],
    faq: [
      {
        question: "Faut-il automatiser tout un processus ?",
        answer:
          "Non. Le premier lot doit viser les actions répétitives les plus fiables, avec des règles claires et peu d'exceptions."
      },
      {
        question: "Une automatisation peut-elle rester contrôlable ?",
        answer:
          "Oui. Les automatisations doivent prévoir des validations, des journaux et des messages d'erreur utiles plutôt qu'un fonctionnement opaque."
      }
    ],
    related: { label: "Voir l'automatisation", href: "/services/automatisation" }
  },
  {
    slug: "/maintenance-site-web-la-reunion",
    eyebrow: "SEO local",
    title: "Maintenance de site web à La Réunion",
    description:
      "Maintenir un site web à La Réunion avec une approche claire : corrections, évolutions, suivi technique et documentation de reprise.",
    problem:
      "Un site peut devenir fragile lorsque les dépendances, contenus, performances et petites corrections ne sont pas suivis dans le temps.",
    response:
      "Velt prépare une maintenance structurée par priorités, avec diagnostic, corrections ciblées, surveillance du build et recommandations d'évolution.",
    deliverables: [
      "Audit technique initial.",
      "Corrections priorisées.",
      "Suivi des dépendances.",
      "Documentation des interventions.",
      "Recommandations performance et SEO."
    ],
    useCases: [
      "Reprise d'un site existant.",
      "Correction de bugs visibles.",
      "Amélioration de performance.",
      "Évolutions après livraison."
    ],
    faq: [
      {
        question: "Peut-on reprendre un site non développé par Velt ?",
        answer:
          "Oui, après diagnostic. La reprise commence par comprendre l'architecture, les risques et les priorités avant toute évolution."
      },
      {
        question: "La maintenance inclut-elle de nouveaux développements ?",
        answer:
          "Elle peut inclure des évolutions cadrées, mais leur périmètre doit être défini pour éviter les demandes floues et non maîtrisées."
      }
    ],
    related: { label: "Voir la maintenance", href: "/services/maintenance-evolution" }
  },
  {
    slug: "/referencement-local-la-reunion",
    eyebrow: "SEO local",
    title: "Référencement local à La Réunion",
    description:
      "Structurer un référencement local à La Réunion avec des pages utiles, un maillage cohérent et des contenus alignés sur les vrais services.",
    problem:
      "Les pages locales dupliquées ou trop génériques peuvent nuire à la crédibilité et ne répondent pas vraiment aux intentions des prospects.",
    response:
      "Velt construit une base locale sincère : contenus spécifiques, architecture claire, données structurées, performance et suivi sans garantie artificielle.",
    deliverables: [
      "Architecture SEO locale.",
      "Pages utiles par intention.",
      "Maillage interne initial.",
      "Métadonnées et JSON-LD.",
      "Recommandations éditoriales."
    ],
    useCases: [
      "Structurer une refonte locale.",
      "Créer des pages services géolocalisées.",
      "Clarifier les intentions de recherche.",
      "Préparer un futur centre de ressources."
    ],
    faq: [
      {
        question: "Le référencement local garantit-il la première position ?",
        answer:
          "Non. Le travail améliore les fondations, la clarté et la cohérence, mais aucun positionnement précis ne doit être promis."
      },
      {
        question: "Faut-il créer une page pour chaque ville ?",
        answer:
          "Pas automatiquement. Les pages locales doivent rester utiles, différenciées et sincères, sans inventer d'adresse ou d'implantation."
      }
    ],
    related: { label: "Voir le référencement local", href: "/services/referencement-local" }
  },
  {
    slug: "/creation-logiciel-metier-la-reunion",
    eyebrow: "SEO local",
    title: "Création de logiciel métier à La Réunion",
    description:
      "Créer un logiciel métier à La Réunion pour centraliser les données, structurer les statuts et adapter l'outil aux vrais usages de l'équipe.",
    problem:
      "Les équipes perdent du temps lorsque leurs opérations reposent sur des fichiers, emails et outils génériques qui ne portent pas les règles métier.",
    response:
      "Velt transforme un processus prioritaire en logiciel métier progressif : modèle de données, interface, validations, droits et documentation.",
    deliverables: [
      "Cadrage fonctionnel.",
      "Modèle de données initial.",
      "Parcours utilisateur.",
      "Interface métier responsive.",
      "Validations et tests ciblés."
    ],
    useCases: [
      "Suivi de dossiers.",
      "Gestion d'activités internes.",
      "Portail administratif.",
      "Outil métier pour organisme de formation."
    ],
    faq: [
      {
        question: "Un logiciel métier doit-il couvrir toute l'entreprise ?",
        answer:
          "Non. Il est préférable de commencer par le processus le plus critique et d'étendre ensuite le produit par lots."
      },
      {
        question: "Comment éviter un outil trop complexe ?",
        answer:
          "Le cadrage doit distinguer les besoins indispensables, les exceptions et les évolutions futures avant de multiplier les écrans."
      }
    ],
    related: { label: "Voir les applications métier", href: "/services/applications-web-metier" }
  }
] satisfies LocalSeoPageContent[];

export function getLocalSeoPage(slug: PublicRoute) {
  const page = localSeoPages.find((localPage) => localPage.slug === slug);

  if (!page) {
    throw new Error(`Missing local SEO page: ${slug}`);
  }

  return page;
}
