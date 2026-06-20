import { ArrowRight } from "lucide-react";
import { photoForPublicPage } from "@/config/photo-assets";
import type { PublicPageContent } from "@/config/public-content";
import type { VisualAsset } from "@/config/visual-assets";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { PageVisual } from "@/components/marketing/PageVisual";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./SimplePublicPage.module.css";

type SimplePublicPageProps = {
  page: PublicPageContent;
  visual: VisualAsset;
};

export function SimplePublicPage({ page, visual }: SimplePublicPageProps) {
  const photo = photoForPublicPage(page);

  return (
    <main id="main-content" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="page-title">
        <div className={styles.heroCopy}>
          <span>{page.eyebrow}</span>
          <h1 id="page-title">{page.title}</h1>
          <p>{page.description}</p>
          {page.cta ? (
            <ButtonLink href={page.cta.href} variant="primary">
              {page.cta.label}
              <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
          ) : null}
        </div>
        <PageVisual className={styles.heroVisual} priority visual={visual} />
      </section>
      <PhotoFeature
        description="Ce bloc photo ancre la page dans une situation concrète : un écran, une équipe, un point de décision et des supports de travail réels."
        eyebrow="Sur le terrain"
        headingId="page-photo-title"
        photo={photo}
        points={page.sections.slice(0, 3).map((section) => section.title)}
        title="Passer de l'intention à un support de travail visible."
      />
      <section className={styles.sections} aria-label="Contenu principal">
        <div className={`container ${styles.grid}`}>
          {page.sections.map((section) => (
            <article className={styles.card} key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
              {section.items ? (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.href ? (
                <div className={styles.cardAction}>
                  <ButtonLink href={section.href} variant="ghost">
                    {section.linkLabel ?? "En savoir plus"}
                    <ArrowRight aria-hidden="true" size={17} />
                  </ButtonLink>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
