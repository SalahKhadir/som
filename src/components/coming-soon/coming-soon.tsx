import Image from "next/image";
import logo from "../../../public/branding/logos/logo_BlackBG_web.png";
import symbol from "../../../public/branding/logos/som-symbol-cream.webp";
import styles from "./coming-soon.module.css";

export function ComingSoon() {
  return (
    <main className={styles.canvas}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.duneField} />
        <div className={styles.centerCradle} />
      </div>
      <div className={styles.grain} aria-hidden="true" />

      <div className={styles.composition}>
        <div className={styles.logoWrap}>
          <Image
            src={logo}
            alt="Sounds of Morocco"
            className={`${styles.logoLayer} ${styles.logoS}`}
            sizes="(max-width: 767px) 54vw, 360px"
            loading="eager"
            fetchPriority="high"
          />
          <Image
            src={symbol}
            alt=""
            aria-hidden="true"
            className={`${styles.logoLayer} ${styles.logoArcsLeft}`}
            sizes="(max-width: 767px) 18vw, 119px"
            loading="eager"
          />
          <Image
            src={symbol}
            alt=""
            aria-hidden="true"
            className={`${styles.logoLayer} ${styles.logoRing}`}
            sizes="(max-width: 767px) 18vw, 119px"
            loading="eager"
          />
          <Image
            src={symbol}
            alt=""
            aria-hidden="true"
            className={`${styles.logoLayer} ${styles.logoArcsRight}`}
            sizes="(max-width: 767px) 18vw, 119px"
            loading="eager"
          />
          <Image
            src={logo}
            alt=""
            aria-hidden="true"
            className={`${styles.logoLayer} ${styles.logoM}`}
            sizes="(max-width: 767px) 54vw, 360px"
            loading="eager"
          />
        </div>

        <div className={styles.copyGroup}>
          <h1 className={styles.heading}>COMING SOON</h1>
          <p className={styles.supporting}>Our new experience is on the way.</p>
        </div>
      </div>
    </main>
  );
}
