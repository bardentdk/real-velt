import { ArrowRight, ShieldCheck } from "lucide-react";
import { photoAssets } from "@/config/photo-assets";
import { visualAssets } from "@/config/visual-assets";
import { caseStudyPolicies } from "@/config/public-content";
import { PageVisual } from "@/components/marketing/PageVisual";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./RealisationsPage.module.css";

export function RealisationsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section
        className={`container ${styles.hero}`}
        aria-labelledby="realisations-title"
      >
        <div className={styles.heroCopy}>
          <span>Réalisations</span>
          <h1 id="realisations-title">
            Des cas d&apos;étude fiables, pas une vitrine inventée.
          </h1>
          <p>
            Velt publiera uniquement des projets autorisés, vérifiables et utiles à la
            compréhension du travail réalisé. Les projets confidentiels pourront rester
            anonymisés ou internes.
          </p>
          <ButtonLink href="/contact">
            Proposer un projet
            <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
        <PageVisual
          className={styles.heroVisual}
          priority
          visual={visualAssets.realisations}
        />
      </section>

      <section className={styles.notice}>
        <div className={`container ${styles.noticeInner}`}>
          <ShieldCheck aria-hidden="true" size={28} />
          <p>
            Aucun client, chiffre, note ou témoignage n&apos;est affiché tant que la
            donnée n&apos;est pas réelle, autorisée et documentée.
          </p>
        </div>
      </section>

      <PhotoFeature
        description="Les futurs cas d'étude devront montrer des preuves utiles : contexte, problème, méthode, livrables et limites de publication."
        eyebrow="Preuve"
        headingId="realisations-photo-title"
        photo={photoAssets.notesWall}
        points={[
          "Autorisation claire",
          "Données vérifiables",
          "Confidentialité respectée"
        ]}
        reverse
        title="Publier moins, mais publier avec de vraies preuves."
      />

      <section className={styles.section}>
        <div className="container">
          <SectionHeading
            eyebrow="Méthode de publication"
            title="Chaque réalisation devra apporter une preuve utile."
            description="Le futur CMS permettra de publier des cas d’étude avec contrôle de confidentialité, statut de publication, métadonnées et ordre d’affichage."
          />
          <div className={styles.grid}>
            {caseStudyPolicies.map((policy, index) => (
              <Reveal delay={index * 0.05} key={policy.title}>
                <article>
                  <h2>{policy.title}</h2>
                  <p>{policy.body}</p>
                  <ul>
                    {policy.checks.map((check) => (
                      <li key={check}>{check}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
