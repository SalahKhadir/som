"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import hero from "../../_monumental-hero/monumental.module.css";
import Grainient from "./Grainient";
import styles from "./sands.module.css";

export function SandsBackground() {
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div className={styles.field} data-ready={ready} aria-hidden="true">
        <Grainient
          onReady={setReady}
          angle={55}
          flow={0.8}
          silk={0.35}
          grainAmount={0.08}
          grainAnimated={false}
          speed={paused ? 0 : 0.52}
          intro={false}
          interactive={false}
          clickSwirl={false}
        />
      </div>
      {ready && (
        <button
          type="button"
          className={`${hero.playback} ${styles.control}`}
          aria-label={paused ? "Play background motion" : "Pause background motion"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
        </button>
      )}
    </>
  );
}
