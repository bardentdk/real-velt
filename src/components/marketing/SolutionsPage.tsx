import { ArrowRight, CheckCircle2 } from "lucide-react";
import { photoAssets } from "@/config/photo-assets";
import { solutionAudiences } from "@/config/public-content";
import { visualAssets } from "@/config/visual-assets";
import { PageVisual } from "@/components/marketing/PageVisual";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { AccessibleTabs } from "@/components/ui/AccessibleTabs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./SolutionsPage.module.css";

export function SolutionsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="solutions-title">
        <div className={styles.heroCopy}>
          <span>Solutions</span>
          <h1 id="solutions-title">Des réponses adaptées aux réalités du terrain.</h1>
          <p>
            Velt aide les entreprises de La Réunion à transformer des processus dispersés
            en systèmes numériques plus clairs, plus fiables et plus faciles à faire
            évoluer.
          </p>
          <ButtonLink href="/contact">
            Demander une étude
            <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
        <PageVisual
          className={styles.heroVisual}
          priority
          visual={visualAssets.solutions}
        />
      </section>

      <PhotoFeature
        description="Les solutions Velt partent d'une discussion avec les équipes : ce qui bloque, ce qui circule mal, ce qui doit devenir plus simple à suivre."
        eyebrow="Terrain"
        headingId="solutions-photo-title"
        photo={photoAssets.meetingTable}
        points={[
          "Prioriser les frictions métier.",
          "Choisir les écrans qui réduisent le bruit.",
          "Préparer une évolution réaliste."
        ]}
        title="Identifier les vrais points de friction avant de produire."
      />

      <section className={styles.section}>
        <div className="container">
          <SectionHeading
            eyebrow="Par cible"
            title="Chaque organisation a un point de friction dominant."
            description="Les solutions ci-dessous partent de situations concrètes, pas d'une promesse générique de transformation numérique."
          />
          <div className={styles.tabsWrap}>
            <AccessibleTabs
              label="Solutions par type d'organisation"
              items={solutionAudiences.map((audience) => ({
                id: audience.id,
                label: audience.label,
                content: (
                  <article className={styles.audiencePanel}>
                    <div>
                      <h3>{audience.title}</h3>
                      <p>{audience.description}</p>
                      <ButtonLink href={audience.relatedService.href} variant="ghost">
                        {audience.relatedService.label}
                        <ArrowRight aria-hidden="true" size={17} />
                      </ButtonLink>
                    </div>
                    <div className={styles.panelGrid}>
                      <div>
                        <strong>Points de friction</strong>
                        <ul>
                          {audience.painPoints.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <strong>Réponse Velt</strong>
                        <ul>
                          {audience.response.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                )
              }))}
            />
          </div>
        </div>
      </section>

      <section className={styles.band}>
        <div className={`container ${styles.checkSplit}`}>
          <SectionHeading
            eyebrow="Approche"
            title="Une solution n'est utile que si elle réduit le bruit."
            description="Le bon périmètre doit être assez précis pour livrer vite, assez robuste pour évoluer, et assez clair pour être compris par les équipes."
          />
          <ul className={styles.checkList}>
            {[
              "Une structure de données commune.",
              "Des statuts compréhensibles.",
              "Des écrans moins nombreux mais mieux ciblés.",
              "Des évolutions priorisées par impact métier."
            ].map((item) => (
              <li key={item}>
                <CheckCircle2 aria-hidden="true" size={22} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
