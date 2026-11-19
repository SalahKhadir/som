"use client";

import { animate } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import styles from "./som-intro.module.css";

const duration = 4.8;

// Claim the visit during HTML parsing so a refresh mid-intro goes straight home.
const openOnArrival = `(() => {
  const curtain = document.getElementById("som-intro");
  try {
    if (sessionStorage.getItem("som-intro-seen")) return;
    sessionStorage.setItem("som-intro-seen", "1");
  } catch { return; }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  curtain.dataset.started = performance.now();
  curtain.open = true;
  const deadline = setTimeout(() => curtain.close(), ${duration * 1000});
  curtain.addEventListener("close", () => clearTimeout(deadline), { once: true });
})()`;

export function SomIntro() {
  const curtainRef = useRef<HTMLDialogElement>(null);
  const assemblyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const curtain = curtainRef.current;
    if (!curtain?.open) return;

    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const dismiss = () => curtain.close();
    const elapsed =
      (performance.now() - Number(curtain.dataset.started)) / 1000;
    if (preference.matches || elapsed >= duration) {
      dismiss();
      return;
    }

    const sequence = animate([
      [assemblyRef.current!, { opacity: [1, 0] }, { at: 3.4, duration: 0 }],
      [
        curtain,
        { transform: ["translateY(0%)", "translateY(-100%)"] },
        { at: 3.9, duration: 0.9, ease: [0.76, 0, 0.18, 1] },
      ],
    ]);
    sequence.time = elapsed;

    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const stop = () => {
      sequence.cancel();
      listeners.abort();
    };
    preference.addEventListener("change", dismiss, options);
    window.addEventListener("pagehide", dismiss, options);
    curtain.addEventListener("close", stop, options);
    return stop;
  }, []);

  return (
    <>
      <dialog
        ref={curtainRef}
        id="som-intro"
        className={styles.curtain}
        aria-label="Sounds of Morocco intro"
        suppressHydrationWarning
      >
        <div className={styles.wordmark} aria-hidden="true">
          <div ref={assemblyRef} className={styles.assembly}>
            <span className={`${styles.letter} ${styles.s}`} />
            <span className={`${styles.letter} ${styles.o}`} />
            <span className={`${styles.letter} ${styles.m}`} />
          </div>
        </div>
      </dialog>
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: openOnArrival }}
      />
    </>
  );
}
