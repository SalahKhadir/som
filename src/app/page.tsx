import type { Metadata } from "next";
import { ChromaticSandsHero } from "./_chromatic-sands/chromatic-sands-hero";
import { ScrollStory } from "./_scroll-story/scroll-story";
import { SectionHeadingLine } from "./_scroll-story/section-heading-line";
import { HomeContent } from "./home-content";

export const metadata: Metadata = {
  alternates: process.env.SOM_SITE_URL ? { canonical: "/" } : undefined,
};

export default function HomePage() {
  return (
    <ScrollStory>
      <HomeContent hero={<ChromaticSandsHero />} Line={SectionHeadingLine} />
    </ScrollStory>
  );
}
