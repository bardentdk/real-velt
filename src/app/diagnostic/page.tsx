import type { Metadata } from "next";
import { photoAssets } from "@/config/photo-assets";
import { PhotoFeature } from "@/components/marketing/PhotoFeature";
import { PageVisual } from "@/components/marketing/PageVisual";
import { visualAssets } from "@/config/visual-assets";
import { requiredPublicEnv, requiredServerEnv } from "@/config/project";
import { getEnvStatus, summarizeChecks } from "@/lib/utils/diagnostic";

export const metadata: Metadata = {
  title: "Diagnostic local",
  robots: {
    index: false,
    follow: false
  }
};

export default function DiagnosticPage() {
  const checks = [...requiredServerEnv, ...requiredPublicEnv].map((name) =>
    getEnvStatus(name, process.env[name])
  );
  const summary = summarizeChecks(checks);

  return (
    <main id="main-content" className="phase-shell">
      <section
        className="container surface phase-panel"
        aria-labelledby="diagnostic-title"
      >
        <div className="phase-hero">
          <div className="phase-copy">
            <span className="phase-eyebrow">Diagnostic local</span>
            <h1 id="diagnostic-title">État du socle Velt</h1>
            <p>
              {summary.ready}/{summary.total} variables attendues sont configurées dans
              cet environnement. Les valeurs restent masquées.
            </p>
          </div>
          <PageVisual className="phase-visual" priority visual={visualAssets.method} />
        </div>
        <div className="phase-grid" aria-label="Informations runtime">
          <article className="phase-card">
            <strong>Node</strong>
            <p>{process.version}</p>
          </article>
          <article className="phase-card">
            <strong>Environnement</strong>
            <p>{process.env.NODE_ENV ?? "non défini"}</p>
          </article>
          <article className="phase-card">
            <strong>Fuseau</strong>
            <p>{process.env.APP_TIMEZONE ?? "Indian/Reunion attendu"}</p>
          </article>
        </div>
        <ul className="diagnostic-list">
          {checks.map((check) => (
            <li className="diagnostic-item" key={check.label}>
              <span>
                <strong>{check.label}</strong>
                <br />
                <span>{check.detail}</span>
              </span>
              <span className="diagnostic-status" data-status={check.status}>
                {check.status === "ready" ? "prêt" : "manquant"}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <PhotoFeature
        description="Cette route reste noindex et technique, mais le bloc photo rappelle qu'elle sert à fiabiliser un environnement réel avant les phases métier."
        eyebrow="Contrôle local"
        headingId="diagnostic-photo-title"
        photo={photoAssets.analyticsDesk}
        points={["Variables attendues", "Runtime lisible", "Socle prêt à vérifier"]}
        title="Relier la vérification technique au contexte de production."
      />
    </main>
  );
}
