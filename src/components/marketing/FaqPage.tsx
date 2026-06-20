import { ArrowRight } from "lucide-react";
import { photoAssets } from "@/config/photo-assets";
import { visualAssets } from "@/config/visual-assets";
import { faqCategories } from "@/config/public-content";
import { PageVisual } from "@/components/marketing/PageVisual";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { AccessibleAccordion } from "@/components/ui/AccessibleAccordion";
import { AccessibleTabs } from "@/components/ui/AccessibleTabs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./FaqPage.module.css";

export function FaqPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="faq-title">
        <div className={styles.heroCopy}>
          <span>FAQ</span>
          <h1 id="faq-title">
            Des réponses utiles, sans conditions commerciales inventées.
          </h1>
          <p>
            Cette FAQ prépare la future base administrable. Les réponses restent
            volontairement prudentes lorsque les prix, délais ou conditions doivent être
            configurés.
          </p>
          <ButtonLink href="/contact">
            Poser une question
            <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
        <PageVisual className={styles.heroVisual} priority visual={visualAssets.faq} />
      </section>

      <PhotoFeature
        description="Une FAQ utile part des vraies objections : budget, délais, contenus, maintenance, accès, données et prochaines étapes."
        eyebrow="Questions terrain"
        headingId="faq-photo-title"
        photo={photoAssets.planningWall}
        points={[
          "Réponses prudentes",
          "Conditions administrables",
          "Questions reliées aux offres"
        ]}
        reverse
        title="Répondre clairement sans inventer de promesse commerciale."
      />

      <section className={styles.section}>
        <div className="container">
          <Reveal>
            <AccessibleTabs
              label="Catégories de FAQ"
              items={faqCategories.map((category) => ({
                id: category.id,
                label: category.label,
                content: (
                  <article className={styles.category}>
                    <h2>{category.title}</h2>
                    <AccessibleAccordion
                      items={category.items.map((item) => ({
                        title: item.question,
                        content: <p>{item.answer}</p>
                      }))}
                    />
                  </article>
                )
              }))}
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
