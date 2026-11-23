import type { Metadata } from "next";
import type { PropsWithChildren } from "react";
import { HomeContent } from "../../home-content";
import { KineticPreview } from "./kinetic-preview";
import styles from "./kinetic.module.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

function KineticLine({ children }: PropsWithChildren) {
  return <span className={styles.line}>{children}</span>;
}

export default function KineticTypePage() {
  return (
    <KineticPreview>
      <HomeContent Line={KineticLine} />
    </KineticPreview>
  );
}
