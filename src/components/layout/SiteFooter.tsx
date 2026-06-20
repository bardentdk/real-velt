import Link from "next/link";
import type { Route } from "next";
import { footerNavigation, legalNavigation } from "@/config/public-content";
import { projectConfig } from "@/config/project";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <strong>{projectConfig.name}</strong>
          <p>
            Studio digital à La Réunion pour sites premium, applications métier,
            automatisations et espaces clients sur mesure.
          </p>
        </div>
        <nav className={styles.links} aria-label="Navigation de pied de page">
          {footerNavigation.map((item) => (
            <Link href={item.href as Route} key={`${item.href}-${item.label}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <nav className={styles.legalLinks} aria-label="Navigation légale">
          {legalNavigation.map((item) => (
            <Link href={item.href as Route} key={`${item.href}-${item.label}`}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
