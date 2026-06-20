import Image from "next/image";
import type { PhotoAsset } from "@/config/photo-assets";
import styles from "./PhotoFeature.module.css";

type PhotoFeatureProps = {
  description: string;
  eyebrow: string;
  headingId: string;
  photo: PhotoAsset;
  points?: string[];
  reverse?: boolean;
  title: string;
};

export function PhotoFeature({
  description,
  eyebrow,
  headingId,
  photo,
  points = [],
  reverse = false,
  title
}: PhotoFeatureProps) {
  return (
    <section
      className={`${styles.feature} ${reverse ? styles.reverse : ""}`}
      aria-labelledby={headingId}
    >
      <div className={`container ${styles.inner}`}>
        <figure className={styles.photo}>
          <Image
            alt={photo.alt}
            fill
            sizes="(max-width: 760px) 100vw, 46rem"
            src={photo.src}
          />
          <figcaption>{photo.credit}</figcaption>
        </figure>
        <div className={styles.copy}>
          <span>{eyebrow}</span>
          <h2 id={headingId}>{title}</h2>
          <p>{description}</p>
          {points.length > 0 ? (
            <ul>
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
