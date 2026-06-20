import { ArrowRight, CheckCircle2 } from "lucide-react";
import { photoForService } from "@/config/photo-assets";
import type { ServiceDetailContent } from "@/config/public-content";
import { visualForService } from "@/config/visual-assets";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { PageVisual } from "@/components/marketing/PageVisual";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./ServiceDetailPage.module.css";

type ServiceDetailPageProps = {
  service: ServiceDetailContent;
};

export function ServiceDetailPage({ service }: ServiceDetailPageProps) {
  const visual = visualForService(service);
  const photo = photoForService(service);

  return (
    <main id="main-content" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="service-title">
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>{service.eyebrow}</span>
          <h1 id="service-title">{service.title}</h1>
          <p>{service.description}</p>
          <div className={styles.actions}>
            <ButtonLink href="/contact">
              Demander une étude
              <ArrowRight aria-hidden="true" size={18} />
            </ButtonLink>
            <ButtonLink href={service.related.href} variant="secondary">
              {service.related.label}
            </ButtonLink>
          </div>
        </div>
        <PageVisual className={styles.heroVisual} priority visual={visual} />
      </section>

      <PhotoFeature
        description="Chaque service est relié à une scène de travail concrète : cadrage, écrans, documents, validations et échanges qui existent déjà dans l'entreprise."
        eyebrow="Contexte réel"
        headingId="service-photo-title"
        photo={photo}
        points={service.useCases.slice(0, 3)}
        reverse
        title="Concevoir à partir des usages, pas seulement d'une maquette."
      />

      <section className={styles.section} aria-labelledby="outcomes-title">
        <div className={`container ${styles.split}`}>
          <div>
            <span className={styles.eyebrow}>Résultats attendus</span>
            <h2 id="outcomes-title">Une prestation reliée à des effets concrets.</h2>
            <p>
              Les éléments ci-dessous cadrent le service sans promettre de résultat
              impossible à garantir.
            </p>
          </div>
          <ul className={styles.checkList}>
            {service.outcomes.map((outcome) => (
              <li key={outcome}>
                <CheckCircle2 aria-hidden="true" size={22} />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.band} aria-labelledby="scope-title">
        <div className="container">
          <span className={styles.eyebrow}>Périmètre</span>
          <h2 id="scope-title">Cas d&apos;usage et livrables typiques.</h2>
          <div className={styles.grid}>
            <article>
              <h3>Cas d&apos;usage</h3>
              <ul>
                {service.useCases.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Livrables</h3>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="process-title">
        <div className="container">
          <span className={styles.eyebrow}>Méthode</span>
          <h2 id="process-title">Un déroulé court, clair et vérifiable.</h2>
          <div className={styles.process}>
            {service.process.map((step, index) => (
              <article key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
