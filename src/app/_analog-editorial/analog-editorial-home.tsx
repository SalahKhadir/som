import { ChromaticSandsHero } from "../_chromatic-sands/chromatic-sands-hero";
import { Artwork } from "../_interactive-hero/artwork";
import { ScrollStory } from "../_scroll-story/scroll-story";
import { SectionHeadingLine } from "../_scroll-story/section-heading-line";
import { HomeContent } from "../home-content";
import { Exposure } from "./exposure";
import styles from "./print.module.css";

export function AnalogEditorialHome() {
  return (
    <div className={styles.page}>
      <ScrollStory>
        <HomeContent
          hero={<ChromaticSandsHero background={<Artwork />} />}
          Line={SectionHeadingLine}
        />
      </ScrollStory>
      <Exposure />
    </div>
  );
}
