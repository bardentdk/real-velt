import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "lucide-react";
import { mainNavigation } from "@/config/public-content";
import { projectConfig } from "@/config/project";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./SiteHeader.module.css";

const headerNavigation = mainNavigation.filter((item) =>
  ["/services", "/solutions", "/realisations", "/offres", "/studio", "/contact"].includes(
    item.href
  )
);

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.brand} href="/" aria-label="Accueil Velt">
          <span>{projectConfig.name}</span>
          <small>{projectConfig.tagline}</small>
        </Link>
        <nav className={styles.nav} aria-label="Navigation principale">
          {headerNavigation.map((item) => (
            <Link href={item.href as Route} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.cta}>
          <ButtonLink href="/contact" variant="primary">
            Démarrer
            <ArrowRight aria-hidden="true" size={17} />
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
