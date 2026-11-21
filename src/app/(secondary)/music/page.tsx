import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import cover from "./moroccan-culture.webp";
import still from "./tamagit.webp";
import { appleAlbum, tracks } from "./tracks";
import styles from "./music.module.css";

export const metadata: Metadata = {
  title: "Music | Sounds of Morocco",
  description:
    "Explore Yas.Weeyzz’s Moroccan Culture track by track and watch the official Tamagit video with Simvne and Salah Fafah.",
};

export default function MusicPage() {
  return (
    <article className={styles.music}>
      <header className={styles.mast}>
        <div className={styles.rail}>
          <span>Music</span>
          <span>Featured album</span>
        </div>
        <div className={styles.spread}>
          <div className={styles.titleBlock}>
            <h1>
              Moroccan <em>Culture</em>
            </h1>
            <a
              className={styles.artist}
              href="https://open.spotify.com/artist/4V2RwcUge3qCGrQHt8fd8Y"
            >
              Yas.Weeyzz <ArrowUpRight aria-hidden="true" size={18} />
            </a>
            <p>
              Between the intro and outro, six tracks take their names from
              places across Morocco.
            </p>
            <div className={styles.actions}>
              <a
                href="https://open.spotify.com/album/1r3aIYPydcxhXoPyfSjq0z"
                className={styles.listen}
              >
                Listen on Spotify <ArrowUpRight aria-hidden="true" size={18} />
              </a>
              <a href="#track-index">
                Track index <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
          <div className={styles.sleeve}>
            <a
              href={appleAlbum}
              aria-label="Open Moroccan Culture on Apple Music"
            >
              <Image
                src={cover}
                alt="Moroccan Culture cover, a microphone framed by a carved arch"
                sizes="(min-width: 1600px) 550px, (min-width: 740px) 34vw, 73vw"
                loading="eager"
                fetchPriority="high"
              />
              <span className={styles.sleeveCaption}>
                <span>Open in Apple Music ↗</span>
                <span>2021 · LP</span>
              </span>
            </a>
          </div>
        </div>
      </header>

      <section
        id="track-index"
        className={styles.index}
        aria-labelledby="index-title"
        tabIndex={-1}
      >
        <div className={styles.indexHead}>
          <h2 id="index-title">
            Track <em>index</em>
          </h2>
          <p>
            Moroccan Culture
            <br />
            OPE MUSIC · 2021
          </p>
        </div>
        <ol className={styles.tracks}>
          {tracks.map((track, i) => (
            <li key={track.id}>
              <details name="music-track">
                <summary>
                  <span className={styles.number}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.trackName}>
                    {track.title} <small>{track.location ?? track.note}</small>
                  </span>
                  <span className={styles.time}>{track.duration}</span>
                  <Plus aria-hidden="true" size={17} />
                </summary>
                <div className={styles.notes}>
                  <p>
                    Yas.Weeyzz{track.guest && <> feat. {track.guest}</>}
                    {track.note === "Remix" && " · Remix"}
                  </p>
                  <a
                    href={`${appleAlbum}?i=${track.id}`}
                    aria-label={`Listen to ${track.title} on Apple Music`}
                  >
                    Listen on Apple Music{" "}
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.film} aria-labelledby="film-title">
        <a
          className={styles.frame}
          href="https://youtu.be/6BW0b6H_Mt4"
          aria-label="Watch Tamagit on YouTube"
        >
          <Image
            src={still}
            alt="A performer at a controller in a busy street, from the Tamagit music video"
            sizes="(min-width: 1600px) 820px, (min-width: 740px) 52vw, 90vw"
          />
        </a>
        <div>
          <p className={styles.kicker}>Official video</p>
          <h2 id="film-title">Tamagit</h2>
          <p>Yas.Weeyzz feat. Simvne &amp; Salah Fafah</p>
          <div className={styles.actions}>
            <a className={styles.listen} href="https://youtu.be/6BW0b6H_Mt4">
              Watch on YouTube <ArrowUpRight aria-hidden="true" size={18} />
            </a>
            <a href="https://www.youtube.com/@Soundsofmoroccoo">
              SOM channel <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>
      <aside className={styles.closing}>
        <p>
          Moroccan heritage <em>in electronic music.</em>
        </p>
        <Link href="/about">
          About the label <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </aside>
    </article>
  );
}
