import styles from "./page-shell.module.css";

export function PageShell({
  heading,
  identifier,
}: {
  heading: string;
  identifier: string;
}) {
  return (
    <header className={styles.shell}>
      <p>SOM / {identifier}</p>
      <h1>{heading}</h1>
    </header>
  );
}
