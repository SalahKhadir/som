import type { Metadata } from "next";
import { siteUrl } from "@/content/site-url";
import { Exposure } from "../../_analog-editorial/exposure";
import editorial from "../../_analog-editorial/print.module.css";
import styles from "./merch.module.css";

export const metadata: Metadata = {
  alternates: { canonical: new URL("/merch", siteUrl).href },
  title: "The Drop | Sounds of Morocco",
  description: "The Sounds of Morocco merchandise collection is coming soon.",
};

export default function MerchPage() {
  return (
    <section className={`${styles.cover} ${editorial.secondary}`} aria-labelledby="drop-title">
      <div className={styles.poster}>
        <p className={styles.label}>
          Sounds of Morocco <span aria-hidden="true">/</span> Merch
        </p>

        <h1 id="drop-title" className={styles.title}>
          <span className={styles.line}><span>The</span></span>{" "}
          <span className={styles.line}><span>Drop</span></span>
          <span className={styles.impact} aria-hidden="true">
            <span /><span /><span />
          </span>
        </h1>

        <div className={styles.release}>
          <p className={styles.status}>Coming soon</p>
          <p className={styles.note}>A piece of the movement.</p>
        </div>
      </div>
      <Exposure fromTop />
    </section>
  );
}
