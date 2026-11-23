import Image from "next/image";
import { home } from "@/content/home";
import styles from "./monumental.module.css";

export function MonumentalHero() {
  return (
    <div className={styles.hero}>
      <div className={styles.composition}>
        <div className={styles.artwork}>
          <h1 className={styles.wordmark}>
            <Image
              src="/branding/logos/logo_BlackBG_web.png"
              width={2000}
              height={695}
              alt="Sounds of Morocco"
              sizes="(max-width: 60rem) 56vw, (max-height: 32rem) 56vw, (max-width: 95rem) 39vw, 37rem"
              preload
            />
          </h1>
        </div>
        <p className={styles.description}>{home.coverDescription}</p>
      </div>
    </div>
  );
}
