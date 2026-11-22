import type { Metadata } from "next";
import styles from "./releases.module.css";

export const metadata: Metadata = { title: "Releases | Sounds of Morocco" };

export default function ReleasesPage() {
  return (
    <section className={styles.cover} aria-labelledby="releases-title">
      <div className={styles.copy}>
        <h1 id="releases-title">Releases</h1>
        <p className={styles.status}>Coming soon</p>
        <p className={styles.note}>New sounds are on their way.</p>
      </div>

      <div className={styles.record} aria-hidden="true">
        <div className={styles.disc}>
          <span className={styles.label} />
        </div>
      </div>
    </section>
  );
}
