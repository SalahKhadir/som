import Image from "next/image";
import { journalSlugs } from "@/content/journal-slugs";
import type { JournalArticle } from "./articles";
import cover from "./plates/aziz-konkrite-cover.png";
import portrait from "./plates/aziz-konkrite.png";

export const azizKonkriteArticle: JournalArticle = {
  slug: journalSlugs.azizKonkrite,
  title: "SOM RADAR: Aziz Konkrite — Reimagining Moroccan Sounds Through Electronic Music",
  category: "Feature",
  author: "SOM Music & Culture",
  publishedAt: "2026-12-23",
  excerpt: "From Moroccan musical archives to contemporary dancefloors, Aziz Konkrite explores the meeting point between cultural heritage, experimentation and electronic music.",
  cover,
  alt: "SOM RADAR cover showing Aziz Konkrite seated with a stack of records on his lap.",
  body: (
    <>
      <p>Morocco has a rich and diverse musical heritage, shaped by generations of artists, regional traditions and cultural exchanges. Today, a new generation of musicians and producers is exploring new ways to reinterpret this heritage through contemporary sounds.</p>
      <p>In this edition of SOM RADAR, we spotlight Aziz Konkrite, a Franco-Moroccan DJ, producer, beatmaker and sound archivist whose artistic approach connects Moroccan musical traditions with electronic experimentation.</p>

      <h2>From Hip-Hop Culture to Moroccan Sound Archives</h2>
      <Image
        src={portrait}
        sizes="(min-width: 760px) 50vw, 90vw"
        alt="Aziz Konkrite holding records in front of a collection of framed photographs and objects."
      />
      <p>Aziz Konkrite’s musical journey is rooted in hip-hop, funk, soul and DIY culture. His curiosity for different musical styles, combined with a passion for record digging, gradually shaped his approach to sound and music production.</p>
      <p>Over the years, his exploration of Moroccan music became a central part of his artistic identity. Through collecting records, researching musical archives and discovering sounds from different regions of Morocco, he developed a personal relationship with the country’s musical heritage.</p>
      <p>Rather than approaching these recordings as simple historical references, he sees them as material for musical exploration and reinterpretation.</p>

      <h2>SIBA SAWT-SYSTEM: A Dialogue Between Heritage and Electronic Music</h2>
      <p>At the heart of his artistic universe is SIBA SAWT-SYSTEM, a project built around years of musical research and exploration of Moroccan sound archives.</p>
      <p>The project brings together different elements of Moroccan musical culture, including Chaâbi, Aïta, Raggada, Amarg and Gnaoua, combining them with electronic production, samples, basslines and experimental rhythms.</p>
      <p>Through this approach, Aziz Konkrite creates a dialogue between traditional recordings and contemporary electronic music.</p>
      <p>His work is not simply about mixing traditional sounds with modern production. It is about transforming musical memories into new forms of expression and creating a distinctive sonic identity.</p>

      <h2>Moroccan Broken Electronics: Exploring New Sonic Territories</h2>
      <p>One of the most interesting aspects of Aziz Konkrite’s work is the way he approaches musical heritage through experimentation.</p>
      <p>His productions move between electronic textures, broken rhythms, archival samples and sounds rooted in Moroccan traditions.</p>
      <p>This approach challenges conventional boundaries between traditional music and electronic culture. It creates a sound that can be both deeply connected to Moroccan musical memory and oriented towards contemporary underground dancefloors.</p>
      <p>Through this exploration, Aziz Konkrite contributes to a wider conversation about how cultural heritage can evolve within today’s global electronic music scene.</p>

      <h2>Beyond the Studio: A Live Electronic Experience</h2>
      <p>Aziz Konkrite’s artistic universe extends beyond music production and record collecting.</p>
      <p>His live performances bring together electronic machines, samples and sounds inspired by Moroccan musical traditions, translating his research into a dynamic musical experience.</p>
      <p>Moving between DJ culture, electronic production and sound archiving, his work explores the relationship between different musical generations, cultures and artistic expressions.</p>
      <p>
        Watch Aziz Konkrite at{" "}
        <a href="https://youtu.be/c7TrjnMpKD4?feature=shared">Visa For Music 2025</a>
        {" "}and{" "}
        <a href="https://youtu.be/j7w_bcXDwBc?is=hDXMNpV5PmiMb3eE">MaMA Festival 2025 at La Machine du Moulin Rouge</a>.
      </p>

      <h2>Why Keep Aziz Konkrite on Your Radar?</h2>
      <p>Aziz Konkrite represents an approach to contemporary Moroccan music that looks towards the future without disconnecting from its roots.</p>
      <p>Through research, experimentation and electronic production, he explores new ways of bringing Moroccan musical heritage into contemporary creative spaces.</p>
      <p>His work reminds us that musical archives are not only traces of the past. They can also become starting points for new sounds, ideas and artistic directions.</p>
      <p>As Morocco’s electronic music scene continues to evolve, artists exploring these connections deserve to be heard and discovered beyond borders.</p>
      <p>SOM RADAR is our editorial series dedicated to discovering artists, DJs, producers and creative voices contributing to the evolution of music and contemporary culture.</p>
      <p>Discover. Explore. Support independent artists.</p>
      <p><strong>— SOM Music &amp; Culture</strong></p>
    </>
  ),
};
