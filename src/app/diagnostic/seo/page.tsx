import type { Metadata } from "next";
import { photoAssets } from "@/config/photo-assets";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { PageVisual } from "@/components/marketing/PageVisual";
import { visualAssets } from "@/config/visual-assets";
import { buildSeoAudit, type SeoAuditStatus } from "@/features/seo/audit";

export const metadata: Metadata = {
  title: "Diagnostic SEO",
  robots: {
    index: false,
    follow: false
  }
};

const statusLabels: Record<SeoAuditStatus, string> = {
  pass: "OK",
  warning: "à vérifier",
  fail: "à corriger"
};

export default function SeoDiagnosticPage() {
  const audit = buildSeoAudit();

  return (
    <main id="main-content" className="phase-shell">
      <section
        className="container surface phase-panel"
        aria-labelledby="seo-diagnostic-title"
      >
        <div className="phase-hero">
          <div className="phase-copy">
            <span className="phase-eyebrow">Diagnostic SEO</span>
            <h1 id="seo-diagnostic-title">Centre SEO technique</h1>
            <p>
              {audit.summary.pass}/{audit.summary.total} contrôles sont validés. Les
              avertissements indiquent des points à compléter avant production, sans
              bloquer le socle actuel.
            </p>
          </div>
          <PageVisual className="phase-visual" priority visual={visualAssets.localSeo} />
        </div>
        <div className="phase-grid" aria-label="Résumé des contrôles SEO">
          <article className="phase-card">
            <strong>Validés</strong>
            <p>{audit.summary.pass}</p>
          </article>
          <article className="phase-card">
            <strong>À vérifier</strong>
            <p>{audit.summary.warning}</p>
          </article>
          <article className="phase-card">
            <strong>À corriger</strong>
            <p>{audit.summary.fail}</p>
          </article>
        </div>
        <ul className="diagnostic-list">
          {audit.checks.map((check) => (
            <li className="diagnostic-item" key={check.id}>
              <span>
                <strong>{check.label}</strong>
                <br />
                <span>{check.detail}</span>
              </span>
              <span className="diagnostic-status" data-status={check.status}>
                {statusLabels[check.status]}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <PhotoFeature
        description="Le diagnostic SEO relie les contrôles techniques à une réalité métier : visibilité locale, contenus utiles et pages capables d'être maintenues."
        eyebrow="Visibilité"
        headingId="seo-diagnostic-photo-title"
        photo={photoAssets.responsiveDevices}
        points={[
          "Pages indexables maîtrisées",
          "Données structurées",
          "Ressources prêtes pour le CMS"
        ]}
        reverse
        title="Mesurer les fondations avant de publier plus largement."
      />
    </main>
  );
}
