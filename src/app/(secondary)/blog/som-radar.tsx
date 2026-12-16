import Image from "next/image";
import { journalSlugs } from "@/content/journal-slugs";
import type { JournalArticle } from "./articles";
import styles from "./journal.module.css";
import cover from "./plates/som-radar.jpg";
import xoj from "./plates/3xoj.jpg";
import alias33 from "./plates/alias33.jpg";
import saladeduchef from "./plates/saladeduchef.jpg";
import acidAmazigh from "./plates/acid-amazigh.jpg";

const sizes = "(min-width: 760px) 50vw, 90vw";

export const somRadarArticle: JournalArticle = {
  slug: journalSlugs.somRadar,
  title: "SOM RADAR: 4 Moroccan DJs to Keep on Your Radar",
  category: "Feature",
  author: "SOM Music & Culture",
  publishedAt: "2026-12-16",
  excerpt: "Discover four Moroccan electronic music artists bringing their own perspectives, sounds and identities to the global club scene.",
  cover,
  alt: "SOM RADAR cover featuring SALADEDUCHEF and Acid Amazigh above ALIAS33 and 3XOJ.",
  body: (
    <>
      <p>Morocco’s electronic music scene continues to evolve, shaped by artists who explore different sounds, challenge musical boundaries and connect local influences with international club culture.</p>
      <p>From experimental approaches to contemporary club music to groove-driven House, cinematic Techno and the meeting point between Amazigh heritage and electronic sounds, a new generation of artists is contributing to the diversity of the scene.</p>
      <p>Through SOM RADAR, we highlight artists worth discovering, sharing and keeping on your radar.</p>
      <p>For this edition, we spotlight four Moroccan DJs and producers: 3XOJ, ALIAS33, SALADEDUCHEF and ACID AMAZIGH.</p>

      <h2>01. 3XOJ — Exploring Sound Beyond Boundaries</h2>
      <p className={styles.artistDateline}>
        Based in: Casablanca, Morocco<br />
        Originally from: Meknes, Morocco<br />
        Role: DJ &amp; Producer
      </p>
      <Image src={xoj} sizes={sizes} alt="Black-and-white portrait of 3XOJ resting his face in his hands." />
      <p>Raised in Meknes and currently based in Casablanca, 3XOJ is an electronic music DJ and producer whose approach is rooted in curiosity, experimentation and self-directed learning.</p>
      <p>Describing himself as an all-round self-taught creative, his musical identity is shaped by a wide range of styles and influences. His approach to music history and theory is particularly informed by a decolonial perspective, encouraging him to explore sounds and musical narratives beyond conventional frameworks.</p>
      <p>Rather than limiting himself to a single direction, 3XOJ brings together different influences through his understanding of contemporary club culture.</p>
      <p>His artistic approach reflects a broader interest in how music can connect histories, identities and different creative expressions.</p>

      <h2>02. ALIAS33 — Dark Sounds, Cinematic Energy</h2>
      <p className={styles.artistDateline}>
        Based in: Casablanca, Morocco<br />
        Role: DJ &amp; Producer<br />
        Also known as: Founder of AWAKE FEST
      </p>
      <Image src={alias33} sizes={sizes} alt="ALIAS33 under red light with headphones around his neck." />
      <p>Born and raised in Casablanca, ALIAS33 has developed a distinctive musical identity built around dark, driving and emotionally expressive electronic sounds.</p>
      <p>Moving between Indie Dance, Melodic Techno and Techno, his sets and productions combine melancholic, cinematic soundscapes with powerful percussive elements, creating an abstract and immersive listening experience.</p>
      <p>His connection with electronic music grew during his engineering studies in Switzerland. Experiences at festivals in Barcelona, Amsterdam and other international destinations helped shape his musical inspiration and artistic direction.</p>
      <p>Beyond his work behind the decks, ALIAS33 is also the visionary behind AWAKE FEST, one of Morocco’s recognised electronic music festivals. Since 2018, he has organised events that reflect his commitment to developing the local electronic music scene.</p>
      <p>His journey has taken him to established clubs and festivals across Morocco, as well as venues in Turkey, including KASTEL and SUMAHAN. He has also shared the stage with international electronic music artists such as Stephan Jolk and ENAI.</p>
      <p>Through both his artistic project and event organisation, ALIAS33 contributes to the development and visibility of electronic music in Morocco.</p>

      <h2>03. SALADEDUCHEF — Where Different Eras Meet</h2>
      <p className={styles.artistDateline}>
        Based in: Casablanca, Morocco<br />
        Role: DJ<br />
        Genres: House, Minimal &amp; Tech House
      </p>
      <Image src={saladeduchef} sizes={sizes} alt="SALADEDUCHEF wearing sunglasses and a dark blazer against a blue backdrop." />
      <p>Born and raised in Casablanca, SALADEDUCHEF is a DJ whose musical identity revolves around groove, rhythm and the connection between different generations of electronic music.</p>
      <p>With a passion for House, Minimal and Tech House, his sets bring together timeless classics and contemporary productions, creating musical journeys where different eras meet naturally.</p>
      <p>Whether performing in intimate clubs or on larger stages, his approach remains consistent: building energy progressively, reading the room and allowing the music to guide the experience.</p>
      <p>His artistic identity also extends beyond music. Working as a graphic designer and art director, he brings a visual perspective to his DJ project, shaping its branding, imagery and overall stage presence.</p>
      <p>By combining musical selection with a strong creative identity, SALADEDUCHEF approaches DJing as more than simply playing tracks. It is about creating an atmosphere and connecting with an audience through sound.</p>

      <h2>04. ACID AMAZIGH — Where Amazigh Heritage Meets Underground Electronic Music</h2>
      <p className={styles.artistDateline}>
        Based in: Berlin, Germany<br />
        Roots: Morocco<br />
        Role: DJ, Producer &amp; Musician
      </p>
      <Image src={acidAmazigh} sizes={sizes} alt="Acid Amazigh wearing a colourful patterned jacket with a fur-trimmed hood." />
      <p>Acid Amazigh is a Moroccan DJ, producer and musician based in Berlin, exploring the meeting point between traditional Moroccan sounds and contemporary underground electronic music.</p>
      <p>Influenced by Morocco’s rave scene and his Amazigh heritage, his artistic approach brings together elements of traditional musical expression and modern electronic production.</p>
      <p>His sets and productions weave together Amazigh melodies, folk traditions, ritual rhythms and electronic textures, creating immersive journeys shaped by memory, movement and cultural exchange.</p>
      <p>Rooted in Moroccan musical heritage while influenced by Berlin’s underground scene, Acid Amazigh explores how different musical worlds can coexist and interact.</p>
      <p>His work reflects an ongoing dialogue between past and present, tradition and experimentation, local identity and global electronic culture.</p>
      <p>Rather than treating heritage as something separate from contemporary music, he brings it into the electronic space, creating a sound that connects cultural memory with the energy of the dancefloor.</p>

      <h2>Beyond the Decks: Discovering the Moroccan Electronic Music Scene</h2>
      <p>These four artists represent different approaches to electronic music, but share a connection to Morocco and a desire to explore their own musical identities.</p>
      <p>From 3XOJ’s experimental and decolonial perspective to ALIAS33’s cinematic soundscapes, SALADEDUCHEF’s groove-driven selections and Acid Amazigh’s dialogue between Amazigh heritage and underground electronic music, their projects demonstrate the diversity of contemporary Moroccan DJ culture.</p>
      <p>Their journeys also highlight the connections between local scenes and international music communities, showing how artists can develop their identities while engaging with different cultural and musical environments.</p>
      <p>The Moroccan electronic music scene is not defined by a single sound. It is constantly evolving through experimentation, collaboration and exchange.</p>
      <p>SOM RADAR is our editorial series dedicated to discovering artists, DJs, producers and creative voices worth knowing.</p>

      <h2>Who should be on our next radar?</h2>
      <p>Know a Moroccan DJ, producer or electronic music artist we should discover?</p>
      <p>Share their name with us and help bring more artists into the spotlight.</p>
      <p>Let’s discover, connect and support the scene together.</p>
      <p><strong>SOM Music &amp; Culture</strong><br />A Moroccan cultural organisation and music label connecting heritage, contemporary creation and the global music scene.</p>
      <hr />
      <p><em>Editorial note: Artist biographies in this article are based on the information provided by the artists and their supplied profiles.</em></p>
    </>
  ),
};
