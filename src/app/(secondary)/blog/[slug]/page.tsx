import type { Metadata } from "next";
import { siteUrl } from "@/content/site-url";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft } from "lucide-react";
import { archive } from "../articles";
import { PublicationDate } from "../publication-date";
import { portraitCoverSizes, sleeve } from "../sleeve";
import styles from "../journal.module.css";

type ArticleProps = { params: Promise<{ slug: string }> };

// Deliver the complete, locally prerendered article in the first paint.
export const instant = false;

export function generateStaticParams() {
  return archive.map(({ slug }) => ({ slug }));
}

function articleBySlug(slug: string) {
  return archive.find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: ArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const story = articleBySlug(slug);
  const title = story.seo?.title ?? `${story.title} | SOM Journal`;
  const description = story.seo?.description ?? story.excerpt;
  const images = [
    {
      url: story.cover.src,
      width: story.cover.width,
      height: story.cover.height,
      alt: story.alt,
    },
  ];
  return {
    title,
    description,
    keywords: story.seo?.tags,
    authors: story.author ? [{ name: story.author }] : undefined,
    alternates: { canonical: new URL(`/blog/${slug}`, siteUrl).href },
    openGraph: {
      type: "article",
      url: new URL(`/blog/${slug}`, siteUrl),
      siteName: "SOM Journal",
      title: story.title,
      description,
      tags: story.seo?.tags,
      publishedTime: story.publishedAt,
      section: story.category,
      authors: story.author,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: story.title,
      description,
      images,
    },
  };
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { slug } = await params;
  const story = articleBySlug(slug);
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: story.title,
    description: story.seo?.description ?? story.excerpt,
    keywords: story.seo?.tags,
    datePublished: story.publishedAt,
    image: new URL(story.cover.src, siteUrl).href,
    mainEntityOfPage: new URL(`/blog/${slug}`, siteUrl).href,
    publisher: { "@type": "Organization", name: "Sounds of Morocco", url: siteUrl.href },
    author: story.author ? { "@type": "Organization", name: story.author, url: siteUrl.href } : undefined,
  };
  return (
    <article className={styles.reader}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(article).replace(/</g, "\\u003c"),
        }}
      />
      <nav className={styles.readerRail} aria-label="Journal">
        <Link href="/blog" transitionTypes={["journal"]} aria-current="location">
          <ArrowLeft aria-hidden="true" size={16} /> SOM Journal
        </Link>
        {story.publishedAt.startsWith("2025-06") && <span>June 2025 archive</span>}
      </nav>
      <header className={styles.readerHead}>
        <p className={styles.folioLabel}>{story.category}</p>
        <h1 className="sound-in">{story.title}</h1>
        <div className={styles.byline}>
          <PublicationDate value={story.publishedAt} />
          {story.author && <span>By {story.author}</span>}
        </div>
      </header>
      <div className={styles.readingSpread}>
        <div className={styles.originalPlate}>
          <ViewTransition {...sleeve(story.slug)}>
            <Image
              src={story.cover}
              alt={story.alt}
              sizes={
                story.cover.height > story.cover.width
                  ? portraitCoverSizes
                  : "(min-width: 1600px) 430px, (min-width: 760px) 32vw, 85vw"
              }
              loading="eager"
              fetchPriority="high"
            />
          </ViewTransition>
        </div>
        <div className={styles.prose}>
          <p className={styles.deck}>{story.excerpt}</p>
          {story.body}
          <Link href="/blog" transitionTypes={["journal"]} className={styles.textLink}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to the Journal
          </Link>
        </div>
      </div>
    </article>
  );
}
