import Image from "next/image";
import { journalSlugs } from "@/content/journal-slugs";
import type { JournalArticle } from "./articles";
import styles from "./journal.module.css";
import cover from "./plates/grammy-tribute.webp";
import groupPhoto from "./plates/moroccan-artists.jpeg";
import mirza from "./plates/mirza-aziza.jpeg";
import fadoul from "./plates/al-zman-saib.jpeg";
import ghiwane from "./plates/nass-el-ghiwane.jpeg";
import hadda from "./plates/hadda-ouakki.jpeg";

const sizes = "(min-width: 760px) 50vw, 90vw";

export const moroccanArtistsArticle: JournalArticle = {
  slug: journalSlugs.moroccanArtists,
  title: "4 Moroccan Artists Who Deserved a GRAMMY",
  category: "Feature",
  author: "SOM Music & Culture",
  publishedAt: "2026-12-12",
  excerpt: "A tribute to the pioneers who shaped Moroccan music and deserve greater recognition on the international stage.",
  cover,
  alt: "SOM Archive poster for 4 Moroccan Artists Who Deserved a GRAMMY, with portraits and record sleeves.",
  body: (
    <>
      <p>Morocco has never lacked musical talent. From psychedelic rock and funk to revolutionary folk music and Amazigh traditions, generations of Moroccan artists have created sounds that crossed borders, challenged conventions and shaped the country’s cultural identity.</p>
      <p>Yet many of these pioneers remain underrepresented in international music conversations.</p>
      <p>At SOM Music &amp; Culture, we look back at four artists and groups whose musical legacies deserve to be celebrated far beyond Morocco.</p>

      <h2>1. Jalil Bennis &amp; The Golden Hands</h2>
      <p className={styles.artistDateline}>Casablanca, Morocco — 1967</p>
      <Image src={mirza} sizes={sizes} alt="The Mirza / Aziza record sleeve with an orange title panel above a portrait of The Golden Hands." />
      <p>In the vibrant musical scene of 1960s Casablanca, Jalil Bennis and The Golden Hands were part of a generation experimenting with rock, blues and international sounds.</p>
      <p>Their 1967 recording of <i>Mirza</i>, also known as <i>Aziza</i>, brought a Moroccan interpretation to a song originally popularised by Nino Ferrer.</p>
      <p>At a time when rock music was spreading across the world, these musicians were creating their own identity, blending international influences with local expression.</p>
      <p>Their story represents an important chapter in the history of Moroccan rock.</p>
      <p>Listen to: <a href="https://youtu.be/Z22UZn9TNWo?is=RNorTxQ1Z8jo4hfq">Mirza / Aziza (1967)</a></p>

      <h2>2. Fadoul</h2>
      <p className={styles.artistDateline}>Casablanca, Morocco — 1971</p>
      <Image src={fadoul} sizes={sizes} alt="Al Zman Saib artwork with a black-and-white stage photograph and red Arabic lettering." />
      <p>Fadoul was one of the most distinctive voices of Morocco’s underground funk and rock scene.</p>
      <p>Combining raw Rhythm &amp; Blues energy with funk, soul and lyrics in Darija, he transformed international musical influences into something unmistakably Moroccan.</p>
      <p>His recording <i>Al Zman Saib</i>, released in 1971, reworked Free’s <i>All Right Now</i> through his own musical language. Another notable recording, <i>Sid Redad</i>, drew inspiration from James Brown.</p>
      <p>Decades later, the rediscovery and reissue of his music introduced Fadoul to new international audiences.</p>
      <p>His sound was ahead of its time, and his legacy continues to travel.</p>
      <p>Listen to: <a href="https://youtu.be/7nOj97E0VCI?is=7AEqk0FmbWAkObag">Al Zman Saib (1971)</a></p>

      <h2>3. Nass El Ghiwane</h2>
      <p className={styles.artistDateline}>Casablanca, Morocco — Early 1970s</p>
      <Image src={ghiwane} sizes={sizes} alt="Four seated musicians with percussion and string instruments in front of stacked amplifiers." />
      <p>Few groups have had an impact on Moroccan musical culture comparable to Nass El Ghiwane.</p>
      <p>Emerging from the artistic and theatrical environment of Casablanca’s Hay Mohammadi district, the group developed a distinctive sound rooted in Moroccan musical traditions.</p>
      <p>By combining Gnawa influences, traditional instruments, poetic lyrics and powerful social themes, Nass El Ghiwane created music that spoke directly to the experiences of ordinary people.</p>
      <p>Their songs became part of Morocco’s collective memory, influencing generations of musicians across North Africa.</p>
      <p>Their music was more than entertainment: it was cultural expression, poetry and social commentary.</p>
      <p>Listen to: <a href="https://youtu.be/vo7TJPfCNcM?is=YAowDuAX4NCMpEnA">Essiniya / Allah Ya Moulana</a></p>

      <h2>4. Hadda Ouakki</h2>
      <p className={styles.artistDateline}>Middle Atlas, Morocco</p>
      <Image src={hadda} sizes={sizes} alt="Portrait of Hadda Ouakki wearing a jeweled headband and long earrings." />
      <p>Moroccan musical heritage cannot be understood without recognising the voices that carried its Amazigh traditions.</p>
      <p>Hadda Ouakki is one of the major figures of Amazigh music, particularly associated with Tamawayt from the Middle Atlas region.</p>
      <p>Through her powerful voice and interpretation of traditional musical forms, she helped bring Amazigh musical expression to wider audiences.</p>
      <p>Her career represents the strength of women’s voices in Moroccan music and the importance of preserving regional musical identities.</p>
      <p>Her contribution reminds us that Moroccan music is not one sound, one language or one tradition. It is a rich collection of cultures and expressions.</p>
      <p>Listen to: <a href="https://youtu.be/xoKi79XEAe8?is=TT5TT2oo3KVhqzkZ">Her Tamawayt repertoire</a>.</p>

      <h2>Beyond Awards: Recognising Moroccan Musical Heritage</h2>
      <Image src={groupPhoto} sizes={sizes} alt="Four men gathered in front of shelves of records." />
      <p>These four stories represent only a small part of Morocco’s musical history.</p>
      <p>From the electric guitars of Casablanca to the poetic sounds of Nass El Ghiwane and the Amazigh traditions of the Middle Atlas, Moroccan artists have continuously created music with a distinct identity and international potential.</p>
      <p>The Grammy question is not simply about winning an award. It is about visibility, representation and the recognition of musical cultures that have too often remained outside the international spotlight.</p>
      <p>So, which Moroccan artist would you nominate for a GRAMMY?</p>
      <p><strong>SOM Music &amp; Culture</strong><br />Connecting Moroccan heritage, contemporary creation and the global music community.</p>
      <hr />
      <p><em>Editorial note: The Grammy title is used as a cultural question and tribute, not as a claim that these artists were nominated or eligible for a Grammy Award.</em></p>
    </>
  ),
};
