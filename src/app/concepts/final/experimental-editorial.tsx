import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { SomLogo } from "@/components/som-logo";
import { Poster } from "../experimental/poster";
import { SignalDesk } from "../experimental/signal-desk";
import styles from "./final.module.css";

export function EditorialCover({
  introduction = "We’re a Moroccan non-profit dedicated to music, culture and artistic development.",
  stripNote,
  staticEcho = false,
  strip = false,
}: {
  introduction?: string;
  stripNote?: string;
  staticEcho?: boolean;
  strip?: boolean;
}) {
  const cover = (
    <div
      className={
        staticEcho ? `${styles.cover} ${styles.staticEcho}` : styles.cover
      }
    >
      <div className={styles.lead}>
        <h1>
          Sounds
          <br />
          <em>of</em> Morocco
        </h1>
        <p>{introduction}</p>
      </div>
      <div className={styles.form} aria-hidden="true">
        {Array.from({ length: 48 }, (_, i) => (
          <i key={i} style={{ "--angle": `${i * 7.5}deg` } as CSSProperties} />
        ))}
      </div>
    </div>
  );

  return staticEcho ? (
    <Poster stripNote="Echo" strip={strip}>
      {cover}
    </Poster>
  ) : (
    <SignalDesk stripNote={stripNote}>{cover}</SignalDesk>
  );
}

export function EditorialHeader({
  page = "concept",
}: {
  page?: "home" | "partners" | "concept";
}) {
  const homePath = page === "partners" ? "/" : "";
  return (
    <header className={styles.header}>
      <Link href="/" aria-label="Sounds of Morocco homepage">
        <SomLogo width={114} eager />
      </Link>
      <nav aria-label={page === "concept" ? "On this page" : "Main navigation"}>
        <Link href={`${homePath}#mission`}>Organisation</Link>
        <Link href={page === "concept" ? "#photograph" : `${homePath}#team`}>
          {page === "concept" ? "Photo essay" : "Our Team"}{" "}
          <ArrowDownRight size={16} aria-hidden="true" />
        </Link>
        {page !== "concept" && (
          <Link
            href="/partners"
            aria-current={page === "partners" ? "page" : undefined}
          >
            Partners
          </Link>
        )}
      </nav>
    </header>
  );
}

export default function ExperimentalEditorial() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#mission">
        Skip to content
      </a>
      <EditorialHeader />
      <main id="mission" tabIndex={-1}>
        <EditorialCover />
        <article
          className={styles.feature}
          id="photograph"
          tabIndex={-1}
          aria-labelledby="feature-title"
        >
          <div className={styles.featureHead}>
            <span>Photo essay</span>
            <span>Marrakech / 2009</span>
          </div>
          <div className={styles.spread}>
            <div className={styles.copy}>
              <h2 id="feature-title">
                A guimbri in <em>Marrakech.</em>
              </h2>
              <p>
                The long neck of the instrument stretches across the frame. One
                hand rests over the strings as the musician turns his face
                towards the street.
              </p>
              <p className={styles.caption}>Temporary reference photograph</p>
            </div>
            <figure>
              <Image
                src="/concepts/guimbri-marrakech.webp"
                width={1732}
                height={1237}
                sizes="(min-width: 1500px) 750px, (min-width: 740px) 50vw, 94vw"
                alt="Seated against an ochre wall, a musician in red holds a guimbri across his knees."
              />
              <figcaption>
                <span>13 January 2009</span>
                <span>
                  <a href="https://commons.wikimedia.org/wiki/File:Guimbri_player,_Marrakech.jpg">
                    Ahron de Leeuw
                  </a>{" "}
                  ·{" "}
                  <a href="https://creativecommons.org/licenses/by/2.0/">
                    CC BY 2.0
                  </a>{" "}
                  · Web rendition
                </span>
              </figcaption>
            </figure>
          </div>
        </article>
      </main>
    </div>
  );
}
