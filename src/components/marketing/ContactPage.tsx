import { ArrowRight, MailCheck } from "lucide-react";
import { photoAssets } from "@/config/photo-assets";
import { visualAssets } from "@/config/visual-assets";
import { ContactReadinessChecklist } from "@/components/marketing/ContactReadinessChecklist";
import { PageVisual } from "@/components/marketing/PageVisual";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./ContactPage.module.css";

export function ContactPage() {
  return (
    <main id="main-content" className={styles.page}>
      <section className={`container ${styles.hero}`} aria-labelledby="contact-title">
        <div className={styles.heroCopy}>
          <span>Contact</span>
          <h1 id="contact-title">
            Préparer un échange clair avant de lancer le formulaire qualifié.
          </h1>
          <p>
            Le formulaire complet sera relié au module prospects. Cette page sert déjà à
            cadrer les informations utiles sans simuler d&apos;envoi ou stocker de
            données.
          </p>
          <ButtonLink href="/services">
            Voir les services
            <ArrowRight aria-hidden="true" size={18} />
          </ButtonLink>
        </div>
        <PageVisual
          className={styles.heroVisual}
          priority
          visual={visualAssets.contact}
        />
      </section>

      <PhotoFeature
        description="Le premier échange doit permettre de comprendre le contexte, les contraintes et les priorités avant de parler solution ou planning."
        eyebrow="Échange projet"
        headingId="contact-photo-title"
        photo={photoAssets.meetingTable}
        points={[
          "Objectif du projet.",
          "Contenus et outils déjà disponibles.",
          "Contraintes de délai, budget et validation."
        ]}
        title="Préparer une conversation utile dès le premier contact."
      />

      <section className={styles.section}>
        <div className={`container ${styles.grid}`}>
          <div>
            <SectionHeading
              eyebrow="Avant l’échange"
              title="Un bon brief accélère les bonnes décisions."
              description="Plus les objectifs, contraintes et contenus sont clairs, plus le premier lot peut rester utile, réaliste et testable."
            />
            <Reveal>
              <article className={styles.note}>
                <MailCheck aria-hidden="true" size={26} />
                <div>
                  <h2>Formulaire à venir</h2>
                  <p>
                    La soumission publique, la validation Zod, le honeypot, la limitation
                    de fréquence et l&apos;enregistrement prospect arriveront dans les
                    phases métier.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <ContactReadinessChecklist />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
