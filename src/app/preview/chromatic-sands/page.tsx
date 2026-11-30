import type { Metadata } from "next";
import Image from "next/image";
import { SandsBackground } from "./sands-background";
import { home } from "@/content/home";
import logo from "../../../../public/branding/logos/logo_BlackBG_web.png";
import hero from "../../_monumental-hero/monumental.module.css";
import { HomeContent } from "../../home-content";
import styles from "./sands.module.css";

export const metadata: Metadata = {
  title: "Chromatic Sands | Sounds of Morocco",
  robots: { index: false, follow: false },
};

export default function ChromaticSandsPage() {
  return (
    <HomeContent hero={
      <div className={`${hero.hero} ${styles.sands}`}>
        <SandsBackground />
        <div className={hero.composition}>
          <h1 className={styles.logo}>
            <Image src={logo} alt="Sounds of Morocco" sizes="(max-width: 640px) 78vw, 500px" preload />
          </h1>
          <p className={hero.description}>{home.coverDescription}</p>
        </div>
      </div>
    } />
  );
}
