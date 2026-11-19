import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SomLogo } from "@/components/som-logo";
import { SignalDesk } from "./signal-desk";
import styles from "./experimental.module.css";

export const metadata: Metadata = {
  title: "Experimental Music | Sounds of Morocco",
  robots: { index: false },
};

export default function ExperimentalConcept() {
  return (
    <div className={styles.room}>
      <a className="skip-link" href="#experiment">
        Skip to content
      </a>
      <header className={styles.header}>
        <Link href="/" aria-label="Sounds of Morocco homepage">
          <SomLogo width={102} eager />
        </Link>
        <span className="mono">Experimental music</span>
        <Link href="/concepts/cultural">
          Cultural preview <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </header>
      <main id="experiment" tabIndex={-1}>
        <SignalDesk>
          <div className={styles.stage}>
            <div className={styles.coil} aria-hidden="true">
              {Array.from({ length: 60 }, (_, index) => (
                <i key={index} style={{ "--i": index } as CSSProperties} />
              ))}
            </div>
            <h1 className={styles.title}>
              <span>Sounds</span> <em>of</em> <span>Morocco</span>
            </h1>
          </div>
        </SignalDesk>
        <section className={styles.about} aria-labelledby="som-about">
          <h2 id="som-about">About SOM</h2>
          <p>
            A Moroccan non-profit dedicated to music, culture and artistic
            development.
          </p>
        </section>
      </main>
    </div>
  );
}
