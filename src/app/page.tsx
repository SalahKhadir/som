import type { Metadata } from "next";
import Image from "next/image";
import { SomIntro } from "@/components/intro/som-intro";
import { home } from "@/content/home";
import organisationLogo from "../../public/branding/logos/logo_BlackBG_web.png";
import {
  EditorialCover,
  EditorialHeader,
} from "./concepts/final/experimental-editorial";
import editorial from "./concepts/final/final.module.css";
import { HomeFooter } from "./home-footer";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: process.env.SOM_SITE_URL ? { canonical: "/" } : undefined,
};

export default function HomePage() {
  const [introduction, ...description] = home.organisation;

  return (
    <div className={editorial.page} data-theme="midnight">
      <SomIntro />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <EditorialHeader homepage />
      <main id="main" tabIndex={-1}>
        <EditorialCover staticEcho />
        <section
          className={styles.organisation}
          id="mission"
          tabIndex={-1}
          aria-labelledby="organisation-title"
        >
          <Image
            src={organisationLogo}
            alt=""
            sizes="(min-width: 1332px) 208px, (min-width: 1024px) 15.625vw, (min-width: 752px) 120px, 96px"
          />
          <div>
            <p className={styles.sectionLabel}>
              01 <span>/</span> THE ORGANISATION
            </p>
            <h2 id="organisation-title">
              Rooted in culture. <em>Driven by sound.</em>
            </h2>
            <div className={styles.description}>
              <p className={styles.standfirst}>{introduction}</p>
              {description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
        <section
          className={styles.team}
          id="team"
          tabIndex={-1}
          aria-labelledby="team-title"
        >
          <h2 id="team-title">Our Team</h2>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
