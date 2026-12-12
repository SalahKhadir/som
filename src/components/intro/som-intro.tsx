"use client";

import { animate, cubicBezier } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { echoClip } from "../echo";
import styles from "./som-intro.module.css";

// Matches the last strike in som-intro.module.css.
const echoStart = 1.5;
const echoDuration = 1;
// Closes the curtain if React has not hydrated in time to open it.
const deadline = 3.2;

// Claim the visit during HTML parsing so a refresh mid-intro goes straight home.
// Input is handled here too, so visitors can leave before hydration.
const openOnArrival = `(() => {
  const curtain = document.getElementById("som-intro");
  try {
    if (sessionStorage.getItem("som-intro-seen")) return;
    sessionStorage.setItem("som-intro-seen", "1");
  } catch { return; }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  curtain.dataset.started = performance.now();
  curtain.open = true;
  const close = () => curtain.close();
  curtain.dataset.deadline = setTimeout(close, ${deadline * 1000});
  const events = new AbortController();
  for (const type of ["keydown", "focusin", "pointerdown", "wheel", "touchmove"])
    addEventListener(type, close, { signal: events.signal, capture: true, passive: true });
  curtain.addEventListener("close", () => {
    clearTimeout(curtain.dataset.deadline);
    events.abort();
  }, { once: true });
})()`;

// Centre of the O on the 2000 × 695 official PNG.
const strikePoint = { x: 0.47675, y: 0.5043 };

// Delays for the edges of the echo, outermost first. They alternate between
// opening and closing the black, so an odd count leaves the page uncovered.
const edges = [0, 0.08, 0.12, 0.21, 0.24];
const settle = cubicBezier(0.3, 0, 0.1, 1);

export function SomIntro() {
  const curtainRef = useRef<HTMLDialogElement>(null);
  const groundRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const curtain = curtainRef.current;
    const ground = groundRef.current;
    const mark = markRef.current;
    if (!curtain?.open || !ground || !mark) return;

    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const dismiss = () => curtain.close();
    if (preference.matches) {
      dismiss();
      return;
    }
    window.clearTimeout(Number(curtain.dataset.deadline));

    const elapsed =
      (performance.now() - Number(curtain.dataset.started)) / 1000;

    let from: DOMRect | undefined;
    let shift = { x: 0, y: 0, scale: 1 };

    const measure = () => {
      mark.style.removeProperty("transform");
      from = mark.getBoundingClientRect();
      const to = document
        .querySelector("#main h1 img")
        ?.getBoundingClientRect();
      if (to?.width)
        shift = {
          x: to.left - from.left,
          y: to.top - from.top,
          scale: to.width / from.width,
        };
      return from;
    };

    const echo = animate(0, 1, {
      delay: Math.max(0, echoStart - elapsed),
      duration: echoDuration,
      ease: "linear",
      onUpdate(progress) {
        if (!progress) return;
        const start = from ?? measure();
        const travel = settle(Math.min(1, progress / 0.4));
        const left = shift.x * travel;
        const top = shift.y * travel;
        const scale = 1 + (shift.scale - 1) * travel;
        mark.style.transform = `translate(${left}px, ${top}px) scale(${scale})`;

        ground.style.clipPath = echoClip(
          "reveal",
          progress,
          {
            x: start.left + left + start.width * scale * strikePoint.x,
            y: start.top + top + start.height * scale * strikePoint.y,
          },
          edges,
        );
      },
      onComplete: dismiss,
    });

    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const stop = () => {
      echo.stop();
      listeners.abort();
    };
    preference.addEventListener("change", dismiss, options);
    window.addEventListener("resize", () => from && measure(), options);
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
        <div ref={groundRef} className={styles.ground} />
        <div ref={markRef} className={styles.mark} aria-hidden="true">
          <span className={`${styles.part} ${styles.s}`} />
          <span className={`${styles.part} ${styles.m}`} />
          <span className={`${styles.part} ${styles.outerWave}`} />
          <span className={`${styles.part} ${styles.innerWave}`} />
          <span className={`${styles.part} ${styles.o}`} />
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
