import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import type { PublicRoute } from "@/config/public-content";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  children: ReactNode;
  href: PublicRoute;
  variant?: "primary" | "secondary" | "ghost";
};

export function ButtonLink({ children, href, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link className={`${styles.button} ${styles[variant]}`} href={href as Route}>
      {children}
    </Link>
  );
}
