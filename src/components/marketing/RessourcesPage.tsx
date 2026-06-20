import { ArrowRight, BookOpenText } from "lucide-react";
import { photoAssets } from "@/config/photo-assets";
import { visualAssets } from "@/config/visual-assets";
import { resourceTopics } from "@/config/public-content";
import { PageVisual } from "@/components/marketing/PageVisual";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./RessourcesPage.module.css";

export function RessourcesPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="resources-title">
        <div className={styles.heroCopy}>
          <span>Ressources</span>
          <h1 id="resources-title">
            Un centre de contenus utile pour décider, cadrer et progresser.
          </h1>
          <p>
            Les ressources Velt devront répondre à de vraies questions d&apos;entreprises
            réunionnaises : présence en ligne, outils métier, automatisation, extranet,
            maintenance et référencement local.
          </p>
          <ButtonLink href="/faq">
            Lire les questions fréquentes
            <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
        <PageVisual
          className={styles.heroVisual}
          priority
          visual={visualAssets.ressources}
        />
      </section>

      <PhotoFeature
        description="Les ressources doivent aider à comprendre, décider et préparer un projet. Elles ne servent pas à produire du volume, mais à rendre les choix plus lisibles."
        eyebrow="Lecture utile"
        headingId="ressources-photo-title"
        photo={photoAssets.analyticsDesk}
        points={[
          "Guides courts et actionnables.",
          "Liens internes vers les services utiles.",
          "Mises à jour prévues dans le CMS."
        ]}
        title="Des contenus reliés aux questions concrètes des entreprises."
      />

      <section className={styles.section}>
        <div className="container">
          <SectionHeading
            eyebrow="Ligne éditoriale"
            title="Moins de volume, plus d’utilité."
            description="Chaque contenu devra avoir une intention claire, une réponse concrète, des liens internes et une mise à jour suivie dans le futur CMS."
          />
          <div className={styles.grid}>
            {resourceTopics.map((topic, index) => (
              <Reveal delay={index * 0.05} key={topic.title}>
                <article>
                  <BookOpenText aria-hidden="true" size={26} />
                  <span>{topic.category}</span>
                  <h2>{topic.title}</h2>
                  <p>{topic.description}</p>
                  <strong>Intention : {topic.intent}</strong>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
