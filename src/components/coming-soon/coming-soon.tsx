import Image from "next/image";
import logo from "../../../public/branding/logos/logo_BlackBG_web.png";
import { MotionToggle } from "./motion-toggle";
import styles from "./coming-soon.module.css";

export function ComingSoon() {
  return (
    <main className={styles.canvas} data-coming-soon data-motion="running">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={`${styles.cloud} ${styles.cloudPrimary}`} />
        <div className={`${styles.cloud} ${styles.cloudSecondary}`} />
        <div className={`${styles.cloud} ${styles.cloudAccent}`} />
      </div>
      <div className={styles.grain} aria-hidden="true" />

      <div className={styles.composition}>
        <div className={styles.logoWrap}>
          <Image
            src={logo}
            alt="Sounds of Morocco"
            className={styles.logo}
            sizes="(max-width: 767px) 48vw, 328px"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        <div className={styles.copyGroup}>
          <h1 className={styles.heading}>COMING SOON</h1>
          <p className={styles.supporting}>Our new experience is on the way.</p>
        </div>
      </div>

      <MotionToggle />
    </main>
  );
}
