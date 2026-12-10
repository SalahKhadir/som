import Image from "next/image";
import type { ReactNode } from "react";
import { home } from "@/content/home";
import logo from "../../../public/branding/logos/logo_BlackBG_web.png";
import hero from "../_monumental-hero/monumental.module.css";
import { SandsBackground } from "./sands-background";
import styles from "./sands.module.css";

export function ChromaticSandsHero({ background }: { background?: ReactNode }) {
  return (
    <div className={`${hero.hero} ${styles.sands}`}>
      {background ?? <SandsBackground />}
      <div className={hero.composition}>
        <h1 className={styles.logo}>
          <Image src={logo} alt="Sounds of Morocco" sizes="(max-width: 640px) 78vw, 500px" preload />
        </h1>
        <p className={hero.description}>{home.coverDescription}</p>
      </div>
    </div>
  );
}
