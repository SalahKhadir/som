import type { Metadata } from "next";
import Image from "next/image";
import styles from "./merch.module.css";

export const metadata: Metadata = { title: "Merch | Sounds of Morocco" };

export default function MerchPage() {
  return (
    <section className={styles.cover} aria-labelledby="merch-title">
      <div className={styles.poster}>
        <h1 id="merch-title" className={styles.title}>
          Merch
        </h1>
        <div className={styles.copy}>
          <p className={styles.status}>Coming soon</p>
          <p className={styles.note}>Something is taking shape.</p>
        </div>

        <div className={styles.print} aria-hidden="true">
          <Image
            src="/branding/graphics/shapes/Shape-5.png"
            alt=""
            width={5000}
            height={5000}
            sizes="(min-width: 1600px) 980px, (min-width: 760px) 65vw, 100vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
