import { ArrowRight, CheckCircle2, CircleSlash2 } from "lucide-react";
import { photoAssets } from "@/config/photo-assets";
import { offerFamilies } from "@/config/public-content";
import { visualAssets } from "@/config/visual-assets";
import { PageVisual } from "@/components/marketing/PageVisual";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { AccessibleTabs } from "@/components/ui/AccessibleTabs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./OffersPage.module.css";

export function OffersPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="offers-title">
        <div className={styles.heroCopy}>
          <span>Offres</span>
          <h1 id="offers-title">
            Des accompagnements lisibles, configurables et sans prix codés en dur.
          </h1>
          <p>
            Les offres servent à cadrer une conversation. Les prix, inclusions finales,
            exclusions contractuelles et conditions seront administrables avant
            production.
          </p>
          <ButtonLink href="/contact">
            Demander une étude
            <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
        <PageVisual className={styles.heroVisual} priority visual={visualAssets.offers} />
      </section>

      <PhotoFeature
        description="Une offre doit aider à cadrer une décision, pas masquer les contraintes. Le bon format dépend du rythme, des contenus, des outils existants et des validations."
        eyebrow="Cadrage"
        headingId="offers-photo-title"
        photo={photoAssets.responsiveDevices}
        points={["Périmètre clair", "Exclusions visibles", "Prochaine étape concrète"]}
        reverse
        title="Choisir un accompagnement à partir du besoin réel."
      />

      <section className={styles.section}>
        <div className="container">
          <AccessibleTabs
            label="Familles d'offres Velt"
            items={offerFamilies.map((offer) => ({
              id: offer.id,
              label: offer.label,
              content: (
                <article className={styles.offerPanel}>
                  <div className={styles.offerIntro}>
                    <span>{offer.label}</span>
                    <h2>{offer.title}</h2>
                    <p>{offer.description}</p>
                    <strong>Pour qui ?</strong>
                    <p>{offer.bestFor}</p>
                  </div>
                  <div className={styles.offerLists}>
                    <div>
                      <h3>Inclus dans le cadrage</h3>
                      <ul>
                        {offer.includes.map((item) => (
                          <li key={item}>
                            <CheckCircle2 aria-hidden="true" size={20} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3>Non inclus par défaut</h3>
                      <ul>
                        {offer.excludes.map((item) => (
                          <li key={item}>
                            <CircleSlash2 aria-hidden="true" size={20} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className={styles.nextStep}>
                    <strong>Prochaine étape</strong>
                    <p>{offer.nextStep}</p>
                  </div>
                </article>
              )
            }))}
          />
        </div>
      </section>
    </main>
  );
}
