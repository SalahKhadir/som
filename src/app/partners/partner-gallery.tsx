import Image from "next/image";
import type { CSSProperties } from "react";
import { partners, type Partner } from "@/content/partners";
import styles from "./partners.module.css";

function PartnerLogo({ partner }: { partner: Partner }) {
  const [left, top, width, height] = partner.artworkBounds ?? [
    0,
    0,
    partner.width,
    partner.height,
  ];
  const maxWidth = partner.category === "label" ? 150 : 94;
  const imageWidth = partner.width / width;
  return (
    <span
      className={styles.mark}
      style={{ "--ratio": width / height } as CSSProperties}
    >
      <Image
        src={partner.assetPath}
        alt={`${partner.name} logo`}
        width={partner.width}
        height={partner.height}
        sizes={`${Math.ceil(imageWidth * maxWidth)}px`}
        className={partner.lightGround ? styles.lightGround : undefined}
        style={{
          width: `${imageWidth * 100}%`,
          left: `${(-100 * left) / width}%`,
          top: `${(-100 * top) / height}%`,
        }}
      />
    </span>
  );
}

export function PartnerGallery({
  category,
  title,
}: {
  category: Partner["category"];
  title: string;
}) {
  const entries = partners
    .filter((partner) => partner.category === category)
    .toSorted((a, b) => a.displayOrder - b.displayOrder);
  return (
    <section className={styles.gallery} aria-labelledby={`${category}-title`}>
      <h2 id={`${category}-title`}>{title}</h2>
      <ul
        className={category === "label" ? styles.labels : styles.stores}
        role="list"
      >
        {entries.map((partner) => {
          const mark = <PartnerLogo partner={partner} />;
          return (
            <li key={partner.id}>
              {partner.website ? (
                <a href={partner.website} aria-label={`Visit ${partner.name}`}>
                  <span>{partner.name}</span>
                  {mark}
                </a>
              ) : (
                <>
                  <div className={styles.signature}>{mark}</div>
                  <span>{partner.name}</span>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
