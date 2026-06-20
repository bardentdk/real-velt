import { ArrowRight, CheckCircle2 } from "lucide-react";
import { photoForLocalSeoPage } from "@/config/photo-assets";
import type { LocalSeoPageContent } from "@/config/public-content";
import { visualForLocalSeoPage } from "@/config/visual-assets";
import { JsonLd } from "@/components/seo/JsonLd";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { PageVisual } from "@/components/marketing/PageVisual";
import { AccessibleAccordion } from "@/components/ui/AccessibleAccordion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { localSeoPageJsonLd } from "@/lib/seo/site";
import styles from "./LocalSeoPage.module.css";

type LocalSeoPageProps = {
  page: LocalSeoPageContent;
};

export function LocalSeoPage({ page }: LocalSeoPageProps) {
  const visual = visualForLocalSeoPage(page);
  const photo = photoForLocalSeoPage(page);

  return (
    <>
      <main id="main-content" className={styles.page}>
        <section className={`container ${styles.hero}`} aria-labelledby="local-seo-title">
          <div className={styles.heroCopy}>
            <span>{page.eyebrow}</span>
            <h1 id="local-seo-title">{page.title}</h1>
            <p>{page.description}</p>
            <ButtonLink href={page.related.href}>
              {page.related.label}
              <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
          </div>
          <PageVisual className={styles.heroVisual} priority visual={visual} />
        </section>

        <PhotoFeature
          description="Ces pages locales doivent rester crédibles : elles montrent une situation de travail réelle et expliquent comment l'offre s'applique au terrain réunionnais."
          eyebrow="Ancrage local"
          headingId="local-photo-title"
          photo={photo}
          points={page.useCases.slice(0, 3)}
          title="Relier la visibilité locale aux opérations quotidiennes."
        />

        <section className={styles.problem}>
          <div className={`container ${styles.split}`}>
            <article>
              <span>Problème métier</span>
              <h2>Ce que la page doit aider à résoudre.</h2>
              <p>{page.problem}</p>
            </article>
            <article>
              <span>Réponse Velt</span>
              <h2>Une solution structurée, pas une promesse magique.</h2>
              <p>{page.response}</p>
            </article>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.grid}`}>
            <article>
              <h2>Livrables possibles</h2>
              <ul>
                {page.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 aria-hidden="true" size={21} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article>
              <h2>Cas d&apos;usage</h2>
              <ul>
                {page.useCases.map((item) => (
                  <li key={item}>
                    <CheckCircle2 aria-hidden="true" size={21} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className={styles.faq}>
          <div className="container">
            <span>Questions fréquentes</span>
            <h2>Réponses rapides avant cadrage.</h2>
            <AccessibleAccordion
              items={page.faq.map((item) => ({
                title: item.question,
                content: <p>{item.answer}</p>
              }))}
            />
          </div>
        </section>
      </main>
      {localSeoPageJsonLd(page).map((data, index) => (
        <JsonLd data={data} key={`${page.slug}-${index}`} />
      ))}
    </>
  );
}
