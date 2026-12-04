import type { Metadata } from "next";
import { about } from "@/content/about";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "About | Sounds of Morocco" };

export default function AboutPage() {
  return (
    <article className={styles.about} aria-labelledby="about-title">
      <header className={styles.cover}>
        <p className={styles.identifier}>Sounds of Morocco</p>
        <h1 id="about-title">ABOUT US</h1>
      </header>

      <section className={styles.chapter} aria-labelledby="organisation-title">
        <div className={styles.heading}>
          <h2 id="organisation-title">
            <span>01 —</span> ORGANISATION
          </h2>
          <p>
            {about.organisation.deck}
          </p>
        </div>
        <div className={styles.copy}>
          <p className={styles.lead}>
            {about.organisation.opening}{" "}
            <em>{about.organisation.roots}</em>
          </p>
          <p>
            {about.organisation.collaboration}
          </p>
          <p>
            {about.organisation.development}
          </p>
          <div className={styles.listBlock}>
            <p className={styles.identifier} id="programmes-label">
              Through our programmes, we offer:
            </p>
            <ul aria-labelledby="programmes-label">
              {about.organisation.programmes.map((programme) => (
                <li key={programme}>{programme}</li>
              ))}
            </ul>
          </div>
          <p>
            We create spaces where <strong>heritage meets innovation</strong>,
            {" "}{about.organisation.conclusion}
          </p>
        </div>
      </section>

      <section
        className={`${styles.chapter} ${styles.recordLabel}`}
        aria-labelledby="label-title"
      >
        <div className={styles.heading}>
          <h2 id="label-title">
            <span>02 —</span> RECORD LABEL &amp; EVENTS
          </h2>
          <p>
            {about.label.deck}
          </p>
        </div>
        <div className={styles.copy}>
          <p className={styles.lead}>
            Sounds of Morocco also operates as an{" "}
            <em>independent record label</em> and curated event series.
          </p>
          <p>
            {about.label.mission}
          </p>
          <p>
            {about.label.events}
          </p>
          <div className={styles.listBlock}>
            <p className={styles.identifier} id="activities-label">
              Through this dual approach, we:
            </p>
            <ol
              aria-labelledby="activities-label"
              className={styles.activities}
            >
              {about.label.activities.map((activity, index) => (
                <li key={activity}>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {activity}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <p className={styles.manifesto}>
        {about.manifestoOpening}{" "}
        <em>{about.manifestoClosing}</em>
      </p>
    </article>
  );
}
