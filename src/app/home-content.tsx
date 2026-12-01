import {
  Fragment,
  type ComponentType,
  type PropsWithChildren,
  type ReactNode,
} from "react";
import Image from "next/image";
import { SomIntro } from "@/components/intro/som-intro";
import { SiteHeader } from "@/components/site-header";
import { home } from "@/content/home";
import organisationLogo from "../../public/branding/logos/logo_BlackBG_web.png";
import { EditorialCover } from "./concepts/final/experimental-editorial";
import editorial from "./concepts/final/final.module.css";
import { HomeFooter } from "./home-footer";
import { HomeTeam } from "./home-team";
import styles from "./home.module.css";

export type HeadingLine = ComponentType<PropsWithChildren>;

export function HomeContent({
  Line = Fragment,
  hero,
}: {
  Line?: HeadingLine;
  hero?: ReactNode;
}) {
  const [introduction, ...description] = home.organisation;

  return (
    <div className={`${editorial.page} ${styles.homePage}`} data-theme="midnight">
      <SomIntro />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader overlay={Boolean(hero)} />
      <main id="main" tabIndex={-1}>
        {hero ?? <EditorialCover staticEcho Line={Line} />}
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
              <Line>Rooted in culture. </Line>
              <Line><em>Driven by sound.</em></Line>
            </h2>
            <div className={styles.description}>
              <p className={styles.standfirst}>{introduction}</p>
              {description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
        <HomeTeam Line={Line} />
      </main>
      <HomeFooter />
    </div>
  );
}
