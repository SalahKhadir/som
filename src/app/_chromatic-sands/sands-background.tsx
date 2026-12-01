"use client";

import { useState } from "react";
import Grainient from "./Grainient";
import styles from "./sands.module.css";

export function SandsBackground() {
  const [ready, setReady] = useState(false);

  return (
    <div className={styles.field} data-ready={ready} aria-hidden="true">
      <Grainient
        onReady={setReady}
        angle={26}
        flow={1.15}
        softness={0.78}
        silk={0.35}
        grainAmount={0.08}
        grainAnimated={false}
        intro={false}
        interactive={false}
        clickSwirl={false}
      />
    </div>
  );
}
