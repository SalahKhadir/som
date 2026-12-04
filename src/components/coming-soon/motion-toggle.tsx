"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./coming-soon.module.css";

export function MotionToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncVisibility = () => {
      setVisible(!query.matches);
    };
    syncVisibility();
    query.addEventListener("change", syncVisibility);
    return () => query.removeEventListener("change", syncVisibility);
  }, []);

  function toggle() {
    const root = buttonRef.current?.closest<HTMLElement>("[data-coming-soon]");
    if (!root) return;
    const nextPaused = !paused;
    root.dataset.motion = nextPaused ? "paused" : "running";
    setPaused(nextPaused);
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className={styles.motionControl}
      hidden={!visible}
      aria-pressed={paused}
      aria-label={paused ? "Resume background motion" : "Pause background motion"}
      onClick={toggle}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
        {paused ? (
          <path d="M2.5 1.75L10.25 6L2.5 10.25V1.75Z" />
        ) : (
          <path d="M2.25 2H4.75V10H2.25V2ZM7.25 2H9.75V10H7.25V2Z" />
        )}
      </svg>
      <span>{paused ? "Play motion" : "Pause motion"}</span>
    </button>
  );
}
