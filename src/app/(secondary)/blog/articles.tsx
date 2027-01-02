import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { freeEntryArticle } from "./free-entry";
import { aliFaiqArticle } from "./ali-faiq";
import { azizKonkriteArticle } from "./aziz-konkrite";
import { somRadarArticle } from "./som-radar";
import { moroccanArtistsArticle } from "./moroccan-artists";
import { journalSlugs } from "@/content/journal-slugs";
import residency from "./plates/residency.webp";
import simane from "./plates/simane.webp";
import salahFafah from "./plates/salah-fafah.webp";
import blend37 from "./plates/blend37.webp";
import kassetta from "./plates/kassetta.webp";

export type JournalArticle = {
  slug: string;
  title: string;
  category: string;
  author?: string;
  publishedAt: string;
  excerpt: string;
  seo?: { title: string; description: string; tags: string[] };
  cover: StaticImageData;
  alt: string;
  sourceUrl?: string;
  body: ReactNode;
};

export const residencyArticle: JournalArticle = {
  slug: journalSlugs.residency,
  title:
    "Artistic Residencies: A Space for Experimentation & Cultural Exchange",
  category: "Feature",
  publishedAt: "2025-06-08T10:00:00.000Z",
  author: "Sounds of Morocco",
  excerpt:
    "More than just a creative break, a residency allows artists and producers to step outside their usual environment and explore new directions without commercial pressure, bridging local Moroccan heritage with contemporary electronic production.",
  cover: residency,
  alt: "Two people working at a keyboard and a computer in a recording studio.",
  sourceUrl:
    "https://www.soundsofmorocco.com/articles/artistic-residencies-experimentation-cultural-exchange",
  body: (
    <>
      <h2>A Space for Experimentation, Collaboration, and Cultural Exchange</h2>
      <p>
        Artistic residencies have become an essential space for experimentation,
        collaboration, and cultural exchange in today’s music industry.
      </p>
      <p>
        More than just a creative break, a residency allows artists, producers,
        and musicians to step outside of their usual environment and explore new
        directions without commercial pressure. It becomes a laboratory where
        ideas can evolve freely, where traditional sounds can meet electronic
        production, and where new identities can emerge.
      </p>
      <hr />
      <h3>Connecting Heritage with Contemporary Creation</h3>
      <p>
        In regions like Morocco, artistic residencies also play a deeper role:
        they help connect local heritage with contemporary creation.
        Instruments, rhythms, and oral traditions are reinterpreted through
        modern production tools, creating a bridge between generations and
        musical languages.
      </p>
      <blockquote>
        <p>
          &quot;A residency becomes a laboratory where ideas can evolve freely,
          where traditional sounds can meet electronic production, and where new
          artistic identities can emerge.&quot;
        </p>
      </blockquote>
      <hr />
      <h3>Cross-Disciplinary Synergy</h3>
      <p>
        These spaces also encourage collaboration between disciplines (music,
        film, photography, and visual arts), making the creative process more
        complete and immersive.
      </p>
      <p>
        As a result, many emerging projects today are not born in studios alone,
        but through shared experiences in residencies that combine culture,
        place, and experimentation.
      </p>
      <p>
        This approach continues to redefine how music is created, shared, and
        experienced.
      </p>
    </>
  ),
};

const kassettaArticle: JournalArticle = {
  slug: journalSlugs.kassetta,
  title: "Welcome Kassetta: Label & Executive Producer",
  category: "Label News",
  publishedAt: "2025-06-07T10:00:00.000Z",
  excerpt:
    "We’re happy to welcome Kassetta as Label & Executive Producer of the First Region, structuring Sounds of Morocco at a higher creative and professional level.",
  cover: kassetta,
  alt: "Chapter I partner poster pairing the Sounds of Morocco and Kassetta marks.",
  sourceUrl:
    "https://www.soundsofmorocco.com/news/welcome-kassetta-label-executive-producer",
  body: (
    <>
      <p>
        We’re also happy to welcome <strong>Kassetta</strong> as Label &amp;
        Executive Producer of the First Region.
      </p>
      <p>
        Together, we aim to elevate young Moroccan talents, create bridges
        between local and global music scenes, and take Sounds of Morocco even
        further.
      </p>
      <p>
        This collaboration marks a new step in structuring the project at a
        higher creative and professional level.
      </p>
    </>
  ),
};

const blend37Article: JournalArticle = {
  slug: journalSlugs.blend37,
  title: "Discover our partner in Tiznit, Souss Massa: L'Blend",
  category: "Partnership",
  publishedAt: "2025-06-06T10:00:00.000Z",
  excerpt:
    "Highlighting Blend37, our key cultural partner in Tiznit, Souss Massa, supporting Chapter I of our artistic residency and connecting tradition with contemporary creation.",
  cover: blend37,
  alt: "Chapter I partner poster pairing the Sounds of Morocco and L’Blend marks.",
  sourceUrl:
    "https://www.soundsofmorocco.com/news/discover-our-partner-blend37-tiznit",
  body: (
    <>
      <p>
        We are proud to highlight one of the key partners who accompanied us
        during our artistic residency in Tiznit, in the Souss Massa region.
      </p>
      <p>
        For Chapter I, we had the chance to collaborate with{" "}
        <strong>Blend37</strong>, a local cultural actor deeply committed to
        creativity, artistic development, and supporting emerging projects that
        give a new voice to the region of Souss Massa and Tiznit.
      </p>
      <blockquote lang="ary-Latn">
        <p>
          <em>
            7na proud nkhdmo m3a Blend37, li kayemn b l’culture o kay3ti valeur
            kbira l’creative scene l’local.
          </em>
        </p>
      </blockquote>
      <p>
        They actively support initiatives that connect tradition, contemporary
        creation, and new artistic languages.
      </p>
    </>
  ),
};

const salahFafahArticle: JournalArticle = {
  slug: journalSlugs.salahFafah,
  title: "ARTIST ANNOUNCEMENT | SALAH FAFAH",
  category: "Artist Announcement",
  publishedAt: "2025-06-05T10:00:00.000Z",
  excerpt:
    "Highlighting Salah Fafah, a traditional Moroccan musician from the Souss region and master of the ribab, bridging ancestral Amazigh musical heritage with electronic music, afro house, and contemporary production.",
  cover: salahFafah,
  alt: "Chapter I residency poster showing Salah Fafah in a hat, holding his ribab.",
  sourceUrl:
    "https://www.soundsofmorocco.com/news/artist-announcement-salah-fafah",
  body: (
    <>
      <p>
        We are proud to highlight the work of <strong>Salah Fafah</strong>, a
        traditional Moroccan musician from the Souss region, widely recognized
        for his mastery of the <em>ribab</em>, an iconic instrument of Amazigh
        musical heritage.
      </p>
      <p>
        Deeply rooted in ancestral knowledge passed down through generations,
        Salah embodies both the authenticity of rural southern Moroccan music
        and an artistic openness toward contemporary forms of expression.
      </p>
      <hr />
      <h2>A living heritage of Amazigh music</h2>
      <p>
        Active for many years on the local music scene, Salah Fafah is a
        respected figure in the preservation and transmission of Amazigh musical
        culture. He regularly takes part in festivals, artistic residencies, and
        collaborative research projects exploring traditional and modern sound
        practices.
      </p>
      <p>
        His expressive playing, deeply connected to Amazigh identity, positions
        him as a key carrier of Morocco’s intangible musical heritage.
      </p>
      <hr />
      <h2>Bridging tradition and contemporary sound</h2>
      <p>
        Within the Sounds of Morocco project, Salah brings the unique voice of
        the ribab into new musical landscapes, blending it with electronic
        music, afro house, and experimental production.
      </p>
      <p>
        Through his artistic dialogue with contemporary producers, he creates a
        bridge between the sonic memory of Tamazgha and modern musical
        aesthetics, offering a powerful and immersive listening experience.
      </p>
      <hr />
      <h2>A dialogue between past and future</h2>
      <p>
        Salah Fafah’s contribution goes beyond performance: it is a meeting
        point between generations, styles, and worlds. His work reflects a
        living tradition, continuously evolving while staying deeply connected
        to its roots.
      </p>
      <p>
        Through Sounds of Morocco, his music becomes a space of fusion, respect,
        and innovation.
      </p>
    </>
  ),
};

const simaneArticle: JournalArticle = {
  slug: journalSlugs.simane,
  title: "ARTIST ANNOUNCEMENT | SIMANE",
  category: "Artist Announcement",
  publishedAt: "2025-06-04T10:00:00.000Z",
  excerpt:
    "We are proud to officially introduce Simane, an emerging 21-year-old singer and songwriter from Tiznit, Souss Massa, shaping a unique sonic identity at the intersection of jazz fusion and Amazigh-inspired music.",
  cover: simane,
  alt: "Chapter I residency poster with a portrait of Simane in red and cyan light.",
  sourceUrl: "https://www.soundsofmorocco.com/news/artist-announcement-simane",
  body: (
    <>
      <p>
        We are proud to officially introduce <strong>Simane</strong>, an
        emerging artist from Tiznit, Souss Massa.
      </p>
      <p>
        Born on July 27, 2003, Simane is a 21-year-old singer and songwriter
        whose artistic journey is deeply rooted in passion, identity, and
        cultural expression. Self-taught for over six years, she has been
        developing her universe independently, shaping a distinctive voice and
        artistic direction.
      </p>
      <p>
        She officially began her professional career in 2023 with her first
        original project titled <strong>“Tamagit”</strong>, marking a defining
        step in her evolution as a contemporary Moroccan artist.
      </p>
      <hr />
      <h2>A voice rooted in Amazigh identity</h2>
      <p>
        A proud representative of Amazigh culture, Simane draws directly from
        her heritage to craft a unique sonic identity at the intersection of
        jazz fusion and Amazigh-inspired music.
      </p>
      <p>
        Her work reflects a deep connection to her roots through traditional
        melodies, instrumental choices, and lyrics performed in Amazigh. Each
        composition becomes a space where memory, culture, and modern expression
        meet.
      </p>
    </>
  ),
};

export const dispatches = [
  kassettaArticle,
  blend37Article,
  salahFafahArticle,
  simaneArticle,
];
export const archive = [
  freeEntryArticle,
  aliFaiqArticle,
  azizKonkriteArticle,
  somRadarArticle,
  moroccanArtistsArticle,
  residencyArticle,
  ...dispatches,
];
