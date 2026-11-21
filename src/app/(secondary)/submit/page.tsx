import type { Metadata } from "next";
import { SubmitForm } from "./submit-form";
import styles from "./submit.module.css";

export const metadata: Metadata = {
  title: "Submit a Demo | Sounds of Morocco",
  description: "Get in touch with Sounds of Morocco by email to share a demo.",
};

export default function SubmitPage() {
  return (
    <article className={styles.submitPage}>
      <header className={styles.cover}>
        <p className={styles.identifier}>
          SOM <span>/</span> A&amp;R INTAKE
        </p>
        <h1 className={styles.title}>
          Send your <em>sound.</em>
        </h1>
        <p className={styles.intro}>Share your music with Sounds of Morocco.</p>
      </header>

      <div className={styles.grid}>
        <aside
          className={styles.guidelines}
          aria-label="Demo submission by email"
        >
          <section className={styles.statusNotice}>
            <div className={styles.statusBadge}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span>Online submissions unavailable</span>
            </div>
            <p>You can share your demo by email.</p>
          </section>

          <section className={styles.guidelinesBlock}>
            <h2>What to include</h2>
            <ol className={styles.guidelinesList}>
              <li>
                <span className={styles.guidelineNum}>01</span>
                <span>
                  <strong>A finished track.</strong> Send a demo that’s already
                  mixed and mastered.
                </span>
              </li>
              <li>
                <span className={styles.guidelineNum}>02</span>
                <span>
                  <strong>A private link.</strong> Share a link the team can
                  open, such as SoundCloud with downloads enabled, Dropbox or
                  Google Drive.
                </span>
              </li>
              <li>
                <span className={styles.guidelineNum}>03</span>
                <span>
                  <strong>A short introduction.</strong> Tell us about your
                  project and include links to your artist profiles.
                </span>
              </li>
            </ol>
          </section>

          <section id="demo-contact" className={styles.directContact}>
            <h2>Email your demo</h2>
            <a
              href="mailto:contact@soundsofmorocco.com?subject=SOM%20Demo%20Submission"
              className={styles.emailLink}
            >
              contact@soundsofmorocco.com
            </a>
          </section>
        </aside>

        <SubmitForm />
      </div>
    </article>
  );
}
