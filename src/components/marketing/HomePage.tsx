import {
  ArrowRight,
  Blocks,
  CheckCircle2,
  FileText,
  Gauge,
  MessageSquareText,
  PanelsTopLeft,
  Workflow
} from "lucide-react";
import Image from "next/image";
import { photoAssets } from "@/config/photo-assets";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./HomePage.module.css";

const services = [
  {
    title: "Sites web premium",
    description:
      "Image, contenu, SEO local et conversion dans un site rapide et maintenable.",
    icon: PanelsTopLeft,
    image: "/images/velt-site-premium.png",
    imageAlt:
      "Illustration d'un site web premium responsive avec interface desktop et mobile."
  },
  {
    title: "Applications métier",
    description:
      "Des outils internes pour remplacer les fichiers dispersés et suivre les bons statuts.",
    icon: Blocks,
    image: "/images/velt-application-metier.png",
    imageAlt:
      "Illustration d'une application métier avec tableaux de bord et cartes de suivi."
  },
  {
    title: "Automatisation",
    description:
      "Des relances, documents et notifications cadrés pour gagner du temps sans perdre le contrôle.",
    icon: Workflow,
    image: "/images/velt-automation-flow.png",
    imageAlt:
      "Illustration d'un workflow d'automatisation reliant documents, validations et notifications."
  }
];

const transformations = [
  "Un site clair pour inspirer confiance et générer de meilleures demandes.",
  "Des outils métier adaptés aux vrais processus de l’équipe.",
  "Un futur espace client pour documents, validations et historique.",
  "Une base SEO locale sincère, sans fausse adresse ni promesse magique."
];

const process = [
  {
    title: "Cadrage",
    body: "Objectifs, publics, contenus et contraintes sont clarifiés avant de produire."
  },
  {
    title: "Conception",
    body: "Les parcours, composants et données sont structurés pour rester lisibles."
  },
  {
    title: "Production",
    body: "Le produit est construit par lots testables, avec vérifications régulières."
  },
  {
    title: "Évolution",
    body: "La maintenance et les demandes futures sont prévues dès l’architecture."
  }
];

export function HomePage() {
  return (
    <main id="main-content">
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>Studio digital à La Réunion</span>
            <h1 id="hero-title">
              Sites, applis métier et automatisations pour PME réunionnaises.
            </h1>
            <p>
              Velt transforme vos process en interfaces simples : présence web, suivi
              client, outils internes et automatisations utiles.
            </p>
            <div className={styles.actions}>
              <ButtonLink href="/contact">
                Parler de votre projet
                <ArrowRight aria-hidden="true" size={18} />
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Voir les services
              </ButtonLink>
            </div>
          </div>
          <aside
            className={styles.productFrame}
            aria-label="Synthèse visuelle du système Velt"
          >
            <Image
              alt="Illustration d'un espace de travail digital avec interface web, tableaux de bord et contexte tropical discret."
              className={styles.heroImage}
              height={1000}
              priority
              src="/images/velt-studio-hero.png"
              width={1600}
            />
            <div className={styles.frameHeader}>
              <span>Approche Velt</span>
              <strong>Un socle web prêt à évoluer</strong>
            </div>
            <div className={styles.frameGrid}>
              <article>
                <Gauge aria-hidden="true" size={22} />
                <strong>Visibilité</strong>
                <span>Site, SEO local, contenus</span>
              </article>
              <article>
                <MessageSquareText aria-hidden="true" size={22} />
                <strong>Suivi</strong>
                <span>Demandes, projets, échanges</span>
              </article>
              <article>
                <FileText aria-hidden="true" size={22} />
                <strong>Process</strong>
                <span>Documents, statuts, relances</span>
              </article>
            </div>
          </aside>
        </div>
      </section>

      <PhotoFeature
        description="Le site ne doit pas seulement être joli : il doit refléter une façon de travailler, avec des échanges, des écrans partagés et des décisions documentées."
        eyebrow="Dans le réel"
        headingId="home-photo-title"
        photo={photoAssets.collaboration}
        points={[
          "Comprendre les processus avant l'interface.",
          "Rendre visibles les décisions et les priorités.",
          "Livrer des supports que l'équipe peut vraiment utiliser."
        ]}
        title="Des outils numériques conçus autour des situations de travail."
      />

      <section className={styles.section}>
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="Du site public à l’outil métier, une même logique : rendre le travail plus clair."
            description="Velt conçoit des produits compacts, rapides et maintenables pour les structures qui veulent vendre mieux, suivre mieux et perdre moins de temps."
          />
          <div className={styles.cardGrid}>
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className={styles.serviceCard} key={service.title}>
                  <Image
                    alt={service.imageAlt}
                    className={styles.serviceImage}
                    height={720}
                    src={service.image}
                    width={960}
                  />
                  <Icon aria-hidden="true" size={28} />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.band}>
        <div className={`container ${styles.split}`}>
          <SectionHeading
            eyebrow="Ce que Velt transforme"
            title="Le numérique doit servir votre façon de travailler."
            description="On part de vos contraintes réelles : clients, dossiers, contenus, validations, relances et outils déjà en place."
          />
          <ul className={styles.checkList}>
            {transformations.map((item) => (
              <li key={item}>
                <CheckCircle2 aria-hidden="true" size={22} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <SectionHeading
            eyebrow="Méthode"
            title="Une méthode courte, claire, vérifiable."
            description="Chaque lot doit être compréhensible, testable et assez compact pour avancer sans créer une usine à gaz."
          />
          <div className={styles.processGrid}>
            {process.map((step, index) => (
              <article className={styles.processCard} key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.portal}>
        <div className={`container ${styles.portalInner}`}>
          <div>
            <span className={styles.eyebrow}>Espace client</span>
            <h2>Un futur espace pour suivre les projets et demandes sans dispersion.</h2>
            <p>
              L’extranet préparera les demandes, documents, commentaires, validations et
              historiques. Les accès sécurisés seront livrés dans les phases dédiées.
            </p>
          </div>
          <ButtonLink href="/connexion" variant="secondary">
            Accéder à l’espace client
          </ButtonLink>
        </div>
      </section>

      <section className={styles.finalCta}>
        <div className="container">
          <span className={styles.eyebrow}>Démarrer</span>
          <h2>Parlons d’un projet web utile, pas d’une couche de plus.</h2>
          <p>
            La page contact précise déjà les informations utiles pour cadrer un échange
            sérieux sans perdre de temps.
          </p>
          <ButtonLink href="/contact">
            Préparer votre demande
            <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
