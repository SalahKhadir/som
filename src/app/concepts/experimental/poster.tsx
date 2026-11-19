import type { ReactNode } from "react";
import styles from "./experimental.module.css";

export function Poster({
  children,
  stripNote = "Interactive prototype",
  strip = true,
}: {
  children: ReactNode;
  stripNote?: string;
  strip?: boolean;
}) {
  return (
    <div className={styles.poster}>
      {strip && (
        <div className={styles.strip}>
          <span>Graphic score</span>
          <span>{stripNote}</span>
        </div>
      )}
      {children}
    </div>
  );
}
