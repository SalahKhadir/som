import { home } from "@/content/home";
import { HeroVideo } from "./hero-video";
import styles from "./monumental.module.css";

export function MonumentalHero() {
  return (
    <div className={styles.hero}>
      <HeroVideo />
      <div className={styles.composition}>
        <h1 className={styles.wordmark}>SOM</h1>
        <p className={styles.description}>{home.coverDescription}</p>
      </div>
    </div>
  );
}
