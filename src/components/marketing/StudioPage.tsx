import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { photoAssets } from "@/config/photo-assets";
import { studioPrinciples } from "@/config/public-content";
import { visualAssets } from "@/config/visual-assets";
import { PageVisual } from "@/components/marketing/PageVisual";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { AccessibleAccordion } from "@/components/ui/AccessibleAccordion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./StudioPage.module.css";

export function StudioPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="studio-title">
        <div className={styles.heroCopy}>
          <span>Le studio</span>
          <h1 id="studio-title">
            Un studio digital orienté produit, automatisation et transformation numérique.
          </h1>
          <p>
            Velt accompagne les entreprises de La Réunion avec une approche précise :
            comprendre le métier, structurer le système, livrer par lots et documenter les
            décisions.
          </p>
          <ButtonLink href="/methode">
            Voir la méthode
            <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
        <PageVisual className={styles.heroVisual} priority visual={visualAssets.studio} />
      </section>

      <PhotoFeature
        description="Le studio doit être incarné : un mélange de réflexion produit, de contraintes terrain et de décisions documentées pour éviter les interfaces décoratives."
        eyebrow="Culture projet"
        headingId="studio-photo-title"
        photo={photoAssets.collaboration}
        points={[
          "Comprendre avant de designer.",
          "Documenter les décisions importantes.",
          "Livrer en lots vérifiables."
        ]}
        title="Un atelier de conception avant une promesse de production."
      />

      <section className={styles.section}>
        <div className={`container ${styles.identityGrid}`}>
          <article>
            <Sparkles aria-hidden="true" size={28} />
            <h2>Positionnement</h2>
            <p>
              Velt ne se présente pas comme une simple production de sites. Le studio
              construit des systèmes numériques qui clarifient, centralisent et font
              gagner du temps.
            </p>
          </article>
          <article>
            <MapPin aria-hidden="true" size={28} />
            <h2>Ancrage</h2>
            <p>
              La Réunion est la zone d&apos;intervention principale. Le site ne crée ni
              fausse implantation, ni adresse publique sans configuration explicite.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.band}>
        <div className={`container ${styles.principles}`}>
          <SectionHeading
            eyebrow="Principes"
            title="Ce qui guide les décisions de conception."
            description="Ces principes gardent le projet cohérent quand il s'étend vers le CMS, l'extranet, les PDF, les emails et le pilotage interne."
          />
          <AccessibleAccordion
            items={studioPrinciples.map((principle) => ({
              title: principle.title,
              content: <p>{principle.body}</p>
            }))}
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.founderNote}`}>
          <span>Fondateur</span>
          <h2>Une présentation authentique à compléter.</h2>
          <p>
            Le cahier des charges demande de ne pas inventer une équipe. La future section
            fondateur devra présenter la personne derrière Velt avec des informations
            réelles, validées et modifiables depuis l&apos;administration.
          </p>
        </div>
      </section>
    </main>
  );
}
