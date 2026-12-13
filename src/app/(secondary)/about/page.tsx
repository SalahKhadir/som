import type { Metadata } from "next";
import { siteUrl } from "@/content/site-url";
import { ArrowDown, Plus } from "lucide-react";
import { about } from "@/content/about";
import { Exposure } from "../../_analog-editorial/exposure";
import editorial from "../../_analog-editorial/print.module.css";
import { SectionHeadingLine as Line } from "../../_scroll-story/section-heading-line";
import { AboutShapeJourney } from "./about-shape-journey";
import styles from "./about.module.css";

export const metadata: Metadata = {
  alternates: { canonical: new URL("/about", siteUrl).href },
  title: "About | Sounds of Morocco",
  description: "Meet Sounds of Morocco and discover how its programmes support emerging artists and Moroccan musical traditions.",
};

const programmeNotes = [
  "We create spaces for experimentation and new forms of expression rooted in Moroccan identity.",
  "We collaborate with music and cultural practitioners to build skills and expand networks.",
  "We support emerging electronic and traditional artists as they develop their artistic identity.",
  "We connect local culture to global sound by working with artists and cultural practitioners.",
];

export default function AboutPage() {
  const { organisation, label } = about;

  return (
    <article className={`${styles.about} ${editorial.secondary}`} aria-labelledby="about-title">
      <AboutShapeJourney />
      <header className={styles.cover}>
        <div className={styles.shell}>
          <div className={styles.coverBody}>
            <div className={styles.coverGraphic} data-shape-stop aria-hidden="true">
              <div className={styles.coverForm} />
            </div>
            <h1 id="about-title">
              <span className="sound-in">Sounds of</span>{" "}
              <span className={`sound-in ${styles.secondLine}`}>Morocco</span>
            </h1>
          </div>
          <div className={styles.coverFoot}>
            <p>{organisation.deck}</p>
            <a href="#organisation">About SOM <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </header>

      <section id="organisation" className={styles.organisation} aria-labelledby="organisation-heading">
        <div className={styles.shell}>
          <h2 className={styles.chapterLabel} id="organisation-heading">Organisation</h2>
          <p className={styles.statement}>
            <Line>Heritage meets </Line>
            <Line><em>innovation.</em></Line>
          </p>
          <div className={styles.organisationLayout}>
            <div>
              <p className={styles.lead}>{organisation.opening} {organisation.roots}</p>
              <div className={styles.organisationCopy}>
                <p>{organisation.collaboration}</p>
                <p>{organisation.development}</p>
                <p>We create spaces where heritage meets innovation, {organisation.conclusion}</p>
              </div>
            </div>
            <div className={styles.shapeStop} data-shape-stop aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className={styles.programmes} aria-labelledby="programmes-heading">
        <div className={`${styles.shell} ${styles.programmeLayout}`}>
          <div className={styles.shapeStop} data-shape-stop aria-hidden="true" />
          <div>
            <h2 id="programmes-heading"><Line>What we do</Line></h2>
            <div className={styles.programmeIndex}>
              {organisation.programmes.map((programme, index) => (
                <details key={programme} name="som-programmes" open={index === 0}>
                  <summary>
                    <span>{programme}</span>
                    <Plus size={22} strokeWidth={1.7} aria-hidden="true" />
                  </summary>
                  <p>{programmeNotes[index]}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.label} aria-labelledby="label-heading">
        <div className={styles.shell}>
          <header className={styles.labelPlate}>
            <div>
              <h2 id="label-heading">
                <Line>Record label </Line>
                <Line>&amp; events</Line>
              </h2>
              <p>{label.deck}</p>
            </div>
            <div className={styles.shapeStop} data-shape-stop aria-hidden="true" />
          </header>
          <div className={styles.labelBody}>
            <div>
              <p>{label.mission}</p>
              <p>{label.events}</p>
            </div>
            <ul aria-label="Record label and event activities">
              {label.activities.map((activity) => <li key={activity}>{activity}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="manifesto-heading">
        <div className={styles.shell}>
          <h2 className={styles.chapterLabel} id="manifesto-heading">Manifesto</h2>
          <p><Line>{about.manifestoOpening} <em>{about.manifestoClosing}</em></Line></p>
        </div>
      </section>
      <Exposure fromTop />
    </article>
  );
}
