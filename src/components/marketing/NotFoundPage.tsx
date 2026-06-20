import { ArrowRight } from "lucide-react";
import { photoAssets } from "@/config/photo-assets";
import { visualAssets } from "@/config/visual-assets";
import { PageVisual } from "@/components/marketing/PageVisual";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./NotFoundPage.module.css";

export function NotFoundPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section
        className={`container ${styles.content}`}
        aria-labelledby="not-found-title"
      >
        <div className={styles.copy}>
          <span>Erreur 404</span>
          <h1 id="not-found-title">Page introuvable.</h1>
          <p>
            La page demandée n&apos;existe pas ou n&apos;est pas encore publiée. Vous
            pouvez revenir à l&apos;accueil, explorer les services ou contacter Velt pour
            clarifier votre besoin.
          </p>
          <div className={styles.actions}>
            <ButtonLink href="/">
              Revenir à l&apos;accueil
              <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Voir les services
              <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
          </div>
        </div>
        <PageVisual className={styles.visual} visual={visualAssets.notFound} />
      </section>
      <PhotoFeature
        description="Même une page introuvable doit aider à retrouver le bon chemin : services, contact, ressources ou demande de cadrage."
        eyebrow="Retour utile"
        headingId="not-found-photo-title"
        photo={photoAssets.planningWall}
        points={["Revenir à l'accueil", "Explorer les services", "Clarifier le besoin"]}
        title="Transformer une impasse en prochaine action claire."
      />
    </main>
  );
}
