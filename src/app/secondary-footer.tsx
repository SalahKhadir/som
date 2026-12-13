import { cacheLife } from "next/cache";
import { CurtainLink as Link } from "@/components/page-curtain";
import { SomLogo } from "@/components/som-logo";
import styles from "./secondary-footer.module.css";

type FooterLink = { label: string; href: string };

const links: readonly FooterLink[] = [
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Merch", href: "/merch" },
  { label: "Partners", href: "/partners" },
  { label: "Submit a Demo", href: "/submit" },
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
];

const email = "contact@soundsofmorocco.com";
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
      <div className={styles.imprint}>
        <div className={styles.brand}>
          <Link href="/">
            <SomLogo width={160} alt="Sounds of Morocco" />
          </Link>
          <p>
            A Moroccan cultural organisation and music label connecting heritage,
            contemporary creation and the global music scene.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className={styles.contact} aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="sr-only">
            Contact
          </h2>
          <a className={styles.email} href={`mailto:${email}`}>
            {email}
          </a>
          <p>Rabat, Morocco</p>
          <ul className={styles.socials} aria-label="Sounds of Morocco on social media">
            {socials.map(({ label, href, path }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className={styles.bottom}>
        <p>© {year} Sounds of Morocco. All rights reserved.</p>
        <ul className={styles.policies} aria-label="Policies">
          {policies.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
