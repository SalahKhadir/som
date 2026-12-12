import type { MetadataRoute } from "next";
import { journalSlugs } from "@/content/journal-slugs";
import { siteUrl } from "@/content/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about", "/partners", "/merch", "/submit", "/blog",
    ...Object.values(journalSlugs).map((slug) => `/blog/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
