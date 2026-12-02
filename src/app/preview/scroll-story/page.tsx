import type { Metadata } from "next";
import { ChromaticSandsHero } from "../../_chromatic-sands/chromatic-sands-hero";
import { HomeContent } from "../../home-content";
import { ScrollStory } from "../../_scroll-story/scroll-story";

export const metadata: Metadata = {
  title: "Scroll Story Preview | Sounds of Morocco",
  robots: { index: false, follow: false },
};

export default function ScrollStoryPage() {
  return (
    <ScrollStory>
      <HomeContent hero={<ChromaticSandsHero />} />
    </ScrollStory>
  );
}
