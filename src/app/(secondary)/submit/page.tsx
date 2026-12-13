import type { Metadata } from "next";
import { siteUrl } from "@/content/site-url";
import { Exposure } from "../../_analog-editorial/exposure";
import editorial from "../../_analog-editorial/print.module.css";
import { SubmitForm } from "./submit-form";
import styles from "./submit.module.css";

export const metadata: Metadata = {
  alternates: { canonical: new URL("/submit", siteUrl).href },
  title: "Submit a Demo | Sounds of Morocco",
  description: "Send Sounds of Morocco a private demo link and an introduction to your project.",
};

export default function SubmitPage() {
  return (
    <article className={`${styles.submitPage} ${editorial.secondary}`} aria-labelledby="submit-title">
      <header className={styles.cover}>
        <h1 id="submit-title" className={styles.title}>
          <span className="sound-in">Send your </span>
          <span className="sound-in">sound.</span>
        </h1>
        <p className={styles.intro}>Share your music with Sounds of Morocco.</p>
      </header>

      <div className={styles.grid}>
        <aside
          className={styles.guidelines}
          aria-label="Demo submission by email"
        >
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
      <Exposure fromTop />
    </article>
  );
}
