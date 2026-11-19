import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SomLogo } from "@/components/som-logo";
import styles from "./cultural.module.css";

export const metadata: Metadata = {
  title: "Cultural Editorial | Sounds of Morocco",
  robots: { index: false },
};

export default function CulturalConcept() {
  return (
    <div className={styles.edition}>
      <a className="skip-link" href="#cover">
        Skip to content
      </a>
      <header className={styles.header}>
        <Link href="/" aria-label="Sounds of Morocco homepage">
          <SomLogo width={102} eager />
        </Link>
        <div className="mono">Cultural editorial</div>
        <Link href="/concepts/experimental">
          Experimental preview <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </header>
      <main id="cover" tabIndex={-1}>
        <h1 className={styles.mast}>
          Sounds <em>of</em> Morocco
        </h1>
        <div className={styles.folio}>
          <span>Music &amp; culture</span>
          <a href="#organisation">
            The organisation <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
        <article className={styles.spread} aria-labelledby="portrait-title">
          <figure>
            <Image
              className={styles.photo}
              src="/concepts/guimbri-marrakech.webp"
              alt="A seated musician in red holds a long-necked guimbri across his knees against an ochre wall."
              width={1732}
              height={1237}
              sizes="(min-width: 1480px) 890px, (min-width: 760px) 65vw, 94vw"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className={styles.credit}>
              <span>Reference photograph · concept preview</span>
              <span>
                <a href="https://commons.wikimedia.org/wiki/File:Guimbri_player,_Marrakech.jpg">
                  Ahron de Leeuw
                </a>{" "}
                ·{" "}
                <a href="https://creativecommons.org/licenses/by/2.0/">
                  CC BY 2.0
                </a>
              </span>
            </figcaption>
          </figure>
          <div className={styles.story}>
            <div className={styles.dateline}>
              Marrakech <span>/</span> January 2009
            </div>
            <h2 id="portrait-title">
              A guimbri in <em>Marrakech.</em>
            </h2>
            <p>
              One hand rests on the strings. The other holds the neck of the
              instrument. Against the ochre wall, its pale wooden body catches
              the light.
            </p>
            <details className={styles.note}>
              <summary>Photograph notes</summary>
              <p>
                Ahron de Leeuw photographed this musician on 13 January 2009.
                The photograph appears here as a temporary editorial reference,
                resized for the web.
              </p>
            </details>
          </div>
        </article>
        <section
          className={styles.about}
          id="organisation"
          tabIndex={-1}
          aria-labelledby="org-title"
        >
          <h2 id="org-title">The organisation</h2>
          <p>
            Sounds of Morocco is a Moroccan non-profit dedicated to music,
            culture and artistic development.
          </p>
        </section>
      </main>
    </div>
  );
}
