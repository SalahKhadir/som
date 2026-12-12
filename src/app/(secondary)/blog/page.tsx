import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { home } from "@/content/home";
import { Exposure } from "../../_analog-editorial/exposure";
import editorial from "../../_analog-editorial/print.module.css";
import { archive } from "./articles";
import { PublicationDate } from "./publication-date";
import ornament from "./plates/shape-3.webp";
import styles from "./journal.module.css";

const [lead, ...previousStories] = archive;
const title = "SOM Journal | Sounds of Morocco";
const description =
  "Stories on Moroccan music, from the pioneers of rock, funk and Amazigh song to artistic residencies and cultural partnerships.";
const images = [{ url: lead.cover.src, alt: lead.alt }];

export const metadata: Metadata = {
  title,
  description,
  alternates: process.env.SOM_SITE_URL ? { canonical: "/blog" } : undefined,
  openGraph: {
    type: "website",
    siteName: "Sounds of Morocco",
    title,
    description,
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function JournalPage() {
  return (
    <div className={`${styles.journal} ${editorial.secondary}`}>
      <header className={styles.mast}>
        <div className={styles.nameplate}>
          <h1>SOM Journal</h1>
          <Image
            src={ornament}
            alt=""
            sizes="(min-width: 1600px) 140px, 10vw"
          />
        </div>
        <div className={styles.runningHead}>
          <p>Music &amp; culture</p>
        </div>
      </header>

      <article className={styles.feature}>
        <Link
          href={`/blog/${lead.slug}`}
          prefetch
          className={styles.featureLink}
          aria-labelledby="feature-title"
        >
          <div className={styles.leadPlate} data-portrait={lead.cover.height > lead.cover.width}>
            <Image
              src={lead.cover}
              alt={lead.alt}
              sizes="(min-width: 1600px) 740px, (min-width: 760px) 46vw, 92vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className={styles.featureCopy}>
            <div className={styles.dateline}>
              <span>{lead.category}</span>
              <PublicationDate value={lead.publishedAt} />
            </div>
            <h2 id="feature-title">{lead.title}</h2>
            <p>{lead.excerpt}</p>
            <span className={styles.read}>
              Read the feature <ArrowRight size={17} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </article>

      <section
        id="dispatches"
        className={styles.contents}
        aria-labelledby="dispatches-title"
      >
        <div className={styles.contentsHead}>
          <h2 id="dispatches-title">
            June 2025 <i>archive</i>
          </h2>
        </div>
        <ul className={styles.list}>
          {previousStories.map((story) => (
            <li key={story.slug}>
              <Link
                href={`/blog/${story.slug}`}
                prefetch
                className={styles.row}
                aria-labelledby={story.slug}
              >
                <Image
                  src={story.cover}
                  alt=""
                  sizes="(min-width: 760px) 100px, 64px"
                />
                <div>
                  <div className={styles.dateline}>
                    <PublicationDate value={story.publishedAt} />
                    <span>{story.category}</span>
                  </div>
                  <h3 id={story.slug}>{story.title}</h3>
                </div>
                <ArrowRight
                  className={styles.rowArrow}
                  size={22}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <aside className={styles.colophon} aria-label="About the publisher">
        <p className={styles.folioLabel}>The publisher</p>
        <div>
          <p>{home.mission}</p>
          <Link className={styles.textLink} href="/about">
            About Sounds of Morocco <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </aside>
      <Exposure fromTop />
    </div>
  );
}
