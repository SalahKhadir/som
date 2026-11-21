import Link from "next/link";
import { cacheLife } from "next/cache";
import { SomLogo } from "@/components/som-logo";
import styles from "./secondary-footer.module.css";

type FooterLink = { label: string; href: string };

const explore: readonly FooterLink[] = [
  { label: "About", href: "/about" },
  { label: "Releases", href: "/releases" },
  { label: "Music", href: "/music" },
  { label: "Blog", href: "/blog" },
  { label: "Merch", href: "/merch" },
  { label: "Partners", href: "/partners" },
];

const streaming: readonly FooterLink[] = [
  { label: "Spotify", href: "https://spotify.com" },
  { label: "Apple Music", href: "https://music.apple.com" },
  { label: "SoundCloud", href: "https://soundcloud.com" },
  { label: "YouTube", href: "https://youtube.com" },
  { label: "Deezer", href: "https://deezer.com" },
];

const socials: readonly (FooterLink & { path: string })[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/soundsofmorocco_/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Soundsofmoroccoo",
    path: "M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z",
  },
  {
    label: "SoundCloud",
    href: "https://soundcloud.com",
    path: "M1.175 12.225c-.015 0-.023.01-.023.025l-.323 2.017.323 1.973c0 .015.008.025.023.025.014 0 .023-.01.023-.025l.366-1.973-.366-2.017c0-.015-.009-.025-.023-.025zm.887-.312c-.019 0-.031.013-.031.031l-.27 2.298.27 2.218c0 .018.012.031.031.031.018 0 .031-.013.031-.031l.307-2.218-.307-2.298c0-.018-.013-.031-.031-.031zm.932-.405c-.023 0-.04.017-.04.04l-.217 2.703.217 2.603c0 .023.017.04.04.04.022 0 .04-.017.04-.04l.247-2.603-.247-2.703c0-.023-.018-.04-.04-.04zm.956-.25c-.027 0-.048.021-.048.048l-.163 2.953.163 2.803c0 .027.021.048.048.048.026 0 .047-.021.047-.048l.186-2.803-.186-2.953c0-.027-.021-.048-.047-.048zm.972-.156c-.031 0-.056.025-.056.056l-.11 3.109.11 2.953c0 .031.025.056.056.056.03 0 .055-.025.055-.056l.125-2.953-.125-3.109c0-.031-.025-.056-.055-.056zm.987-.094c-.035 0-.063.028-.063.063l-.056 3.203.056 3.053c0 .035.028.063.063.063.034 0 .062-.028.062-.063l.064-3.053-.064-3.203c0-.035-.028-.063-.062-.063zm1.003-.031c-.039 0-.07.031-.07.07l-.003 3.234.003 3.103c0 .039.031.07.07.07.038 0 .069-.031.069-.07l.003-3.103-.003-3.234c0-.039-.031-.07-.069-.07zm1.019.031c-.043 0-.077.034-.077.077l.05 3.203-.05 3.053c0 .043.034.077.077.077.042 0 .076-.034.076-.077l.057-3.053-.057-3.203c0-.043-.034-.077-.076-.077zm1.034.094c-.047 0-.085.038-.085.085l.103 3.109-.103 2.953c0 .047.038.085.085.085.046 0 .084-.038.084-.085l.117-2.953-.117-3.109c0-.047-.038-.085-.084-.085zm1.05.156c-.051 0-.092.041-.092.092l.156 2.953-.156 2.803c0 .051.041.092.092.092.05 0 .091-.041.091-.092l.178-2.803-.178-2.953c0-.051-.041-.092-.091-.092zm1.065.25c-.055 0-.099.044-.099.099l.21 2.703-.21 2.603c0 .055.044.099.099.099.054 0 .098-.044.098-.099l.239-2.603-.239-2.703c0-.055-.044-.099-.098-.099zm1.081.405c-.059 0-.106.047-.106.106l.263 2.298-.263 2.218c0 .059.047.106.106.106.058 0 .105-.047.105-.106l.3-2.218-.3-2.298c0-.059-.047-.106-.105-.106zm1.097.312c-.063 0-.113.05-.113.113l.316 1.985-.316 1.973c0 .063.05.113.113.113.062 0 .112-.05.112-.113l.36-1.973-.36-1.985c0-.063-.05-.113-.112-.113zm5.765-1.665c-.314 0-.616.056-.895.158-.184-2.072-1.918-3.688-4.028-3.688-.549 0-1.073.112-1.546.314-.178.073-.226.148-.228.215v7.197c.002.07.056.127.127.134h6.57c.386 0 .699-.313.699-.699v-.001c0-1.933-1.567-3.5-3.5-3.5-.193 0-.383.016-.568.047z",
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/artist/4V2RwcUge3qCGrQHt8fd8Y",
    path: "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z",
  },
];

const emails = ["contact@soundsofmorocco.com", "weeyzz@soundsofmorocco.com"];
const policies = ["Privacy Policy", "Terms of Use", "Demo Policy"];

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    timeZone: "Africa/Casablanca",
  }).format(new Date());
}

export async function SecondaryFooter() {
  const year = await currentYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.brand}>
          <Link href="/">
            <SomLogo width={160} alt="Sounds of Morocco" />
          </Link>
          <p>
            A Moroccan music label bridging traditional sounds with the
            contemporary global stage.
          </p>
          <nav
            className={styles.socials}
            aria-label="Sounds of Morocco on social media"
          >
            {socials.map(({ label, href, path }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d={path} />
                </svg>
              </a>
            ))}
          </nav>
        </div>

        <nav className={styles.links} aria-labelledby="footer-explore">
          <h2 id="footer-explore">EXPLORE</h2>
          <ul>
            {explore.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className={styles.links} aria-labelledby="footer-stream">
          <h2 id="footer-stream">STREAM ON</h2>
          <ul>
            {streaming.map(({ label, href }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section className={styles.contact} aria-labelledby="footer-contact">
          <h2 id="footer-contact">CONTACT</h2>
          <ul>
            {emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            ))}
          </ul>
          <p>Rabat, Morocco</p>
          <Link className={styles.demo} href="/submit">
            Submit a Demo
          </Link>
        </section>
      </div>
      <div className={styles.bottom}>
        <p>
          © {year} Sounds of Morocco. All rights reserved.
        </p>
        <ul className={styles.policies} aria-label="Policies">
          {policies.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
