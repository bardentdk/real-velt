import { photoAssets } from "@/config/photo-assets";
import type { LegalPageContent } from "@/config/public-content";
import { visualAssets } from "@/config/visual-assets";
import { PageVisual } from "@/components/marketing/PageVisual";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import styles from "./LegalPage.module.css";

type LegalPageProps = {
  page: LegalPageContent;
};

export function LegalPage({ page }: LegalPageProps) {
  return (
    <main id="main-content" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="legal-title">
        <div className={styles.heroCopy}>
          <span>{page.eyebrow}</span>
          <h1 id="legal-title">{page.title}</h1>
          <p>{page.description}</p>
        </div>
        <PageVisual className={styles.heroVisual} priority visual={visualAssets.legal} />
      </section>
      <section className={styles.notice} aria-label="Avertissement">
        <div className="container">
          <p>
            Contenu provisoire : ces informations doivent être complétées depuis
            l&apos;administration et validées avant toute mise en production.
          </p>
        </div>
      </section>
      <PhotoFeature
        description="Les pages légales restent provisoires, mais elles doivent déjà signaler l'attention portée aux documents, responsabilités et validations nécessaires."
        eyebrow="Confiance"
        headingId="legal-photo-title"
        photo={photoAssets.notesWall}
        points={page.placeholders.slice(0, 3).map((placeholder) => placeholder.title)}
        reverse
        title="Préparer les informations sensibles sans inventer de données."
      />
      <section className={styles.sections} aria-label="Informations à compléter">
        <div className={`container ${styles.grid}`}>
          {page.placeholders.map((placeholder) => (
            <article key={placeholder.title}>
              <h2>{placeholder.title}</h2>
              <p>{placeholder.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
