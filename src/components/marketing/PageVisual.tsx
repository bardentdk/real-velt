import Image from "next/image";
import type { VisualAsset } from "@/config/visual-assets";
import styles from "./PageVisual.module.css";

type PageVisualProps = {
  className?: string;
  priority?: boolean;
  visual: VisualAsset;
};

export function PageVisual({
  className = "",
  priority = false,
  visual
}: PageVisualProps) {
  return (
    <figure className={`${styles.visual} ${className}`}>
      <Image
        alt={visual.alt}
        fill
        priority={priority}
        sizes="(max-width: 760px) 100vw, 36rem"
        src={visual.src}
      />
    </figure>
  );
}
