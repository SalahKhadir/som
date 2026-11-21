import Image from "next/image";
import type { CSSProperties } from "react";
import { partners, type Partner } from "@/content/partners";
import { LogoLoop } from "./logo-loop";
import styles from "./partners.module.css";

const loopSettings = {
  label: { direction: "left", speed: 35, logoHeight: 64, gap: 72 },
  store: { direction: "right", speed: 28, logoHeight: 52, gap: 64 },
} as const;

function PartnerLogo({ partner }: { partner: Partner }) {
  const [left, top, width, height] = partner.artworkBounds ?? [
    0,
    0,
    partner.width,
    partner.height,
  ];
  const imageWidth = partner.width / width;
  return (
    <div className={styles.signature}>
      <span className={partner.lightGround ? styles.lightGround : undefined}>
        <span
          className={styles.mark}
          style={{ "--ratio": width / height } as CSSProperties}
        >
          <Image
            src={partner.assetPath}
            alt=""
            width={partner.width}
            height={partner.height}
            sizes={`${Math.ceil(imageWidth * 160)}px`}
            draggable={false}
            style={{
              width: `${imageWidth * 100}%`,
              left: `${(-100 * left) / width}%`,
              top: `${(-100 * top) / height}%`,
            }}
          />
        </span>
      </span>
    </div>
  );
}

export function PartnerGallery({
  category,
  title,
}: {
  category: Partner["category"];
  title: string;
}) {
  const logos = partners
    .filter((partner) => partner.category === category)
    .toSorted((a, b) => a.displayOrder - b.displayOrder)
    .map((partner) => ({
      id: partner.id,
      title: partner.name,
      href: partner.website,
      node: <PartnerLogo partner={partner} />,
    }));

  return (
    <section className={styles.gallery} aria-labelledby={`${category}-title`}>
      <h2 id={`${category}-title`}>{title.toUpperCase()}</h2>
      <LogoLoop
        {...loopSettings[category]}
        logos={logos}
        ariaLabel={title}
        hoverSpeed={0}
        fadeOutWidth={0.06}
        draggable
      />
    </section>
  );
}
