import styles from "./print.module.css";

export function Exposure({ fromTop = false }: { fromTop?: boolean }) {
  return (
    <div
      className={fromTop ? `${styles.paper} ${styles.fromTop}` : styles.paper}
      aria-hidden="true"
    >
      <div className={styles.cold} />
      <div className={styles.warm} />
    </div>
  );
}
