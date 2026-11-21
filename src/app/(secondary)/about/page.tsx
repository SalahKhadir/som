import type { Metadata } from "next";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "About | Sounds of Morocco" };

const programmes = [
  "Artistic Residencies",
  "Workshops & Knowledge Sharing",
  "Artist Development & Mentorship",
  "Cultural Exchange & Collaboration",
];

const activities = [
  "Release and distribute music globally",
  "Develop artistic direction and sound identity",
  "Curate live events and showcases",
  "Build bridges between local talent and international scenes",
];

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
            A non-profit platform working at the intersection of electronic
            music and traditional Moroccan heritage.
          </p>
        </div>
        <div className={styles.copy}>
          <p className={styles.lead}>
            Sounds of Morocco is a non-profit music development platform based
            in Rabat, working at the intersection of{" "}
            <em>electronic music and traditional Moroccan heritage.</em>
          </p>
          <p>
            We collaborate with artists, producers, sound engineers, visual
            creatives, and cultural actors to build skills, expand networks, and
            create real opportunities within the music industry.
          </p>
          <p>
            Our work focuses on supporting emerging electronic and traditional
            artists, helping them develop their artistic identity while
            connecting local culture to global sound.
          </p>
          <div className={styles.listBlock}>
            <p className={styles.identifier} id="programmes-label">
              Through our programmes, we offer:
            </p>
            <ul aria-labelledby="programmes-label">
              {programmes.map((programme) => (
                <li key={programme}>{programme}</li>
              ))}
            </ul>
          </div>
          <p>
            We create spaces where <strong>heritage meets innovation</strong>,
            encouraging experimentation and new forms of expression rooted in
            Moroccan identity.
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
            An independent label and event series dedicated to forward-thinking
            Moroccan music.
          </p>
        </div>
        <div className={styles.copy}>
          <p className={styles.lead}>
            Sounds of Morocco also operates as an{" "}
            <em>independent record label</em> and curated event series.
          </p>
          <p>
            Our label is dedicated to releasing forward-thinking music that
            blends traditional sounds with electronic production, supporting
            artists from creation to international distribution.
          </p>
          <p>
            Alongside our releases, we produce a series of events and showcases
            designed to bring this vision to life on stage — connecting artists
            with audiences through immersive, culturally-driven experiences.
          </p>
          <div className={styles.listBlock}>
            <p className={styles.identifier} id="activities-label">
              Through this dual approach, we:
            </p>
            <ol
              aria-labelledby="activities-label"
              className={styles.activities}
            >
              {activities.map((activity, index) => (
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
        SOUNDS OF MOROCCO IS BOTH A PLATFORM AND A MOVEMENT —{" "}
        <em>SHAPING THE FUTURE OF MOROCCAN SOUND.</em>
      </p>
    </article>
  );
}
