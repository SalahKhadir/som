"use client";

import { useEffect, useRef, type PropsWithChildren } from "react";
import styles from "./kinetic.module.css";

export function KineticPreview({ children }: PropsWithChildren) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preview = root.current;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (!preview || preference.matches || !("IntersectionObserver" in window)) {
      return;
    }

    const headings = preview.querySelectorAll(`h2:has(> .${styles.line})`);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio < 0.2) continue;
          entry.target.classList.add(styles.entered);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );

    const observe = () => headings.forEach((heading) => observer.observe(heading));
    const curtain = preview.querySelector<HTMLDialogElement>("#som-intro");
    if (curtain?.open) curtain.addEventListener("close", observe, { once: true });
    else observe();

    function stop() {
      curtain?.removeEventListener("close", observe);
      observer.disconnect();
      headings.forEach((heading) => heading.classList.remove(styles.entered));
    }
    preference.addEventListener("change", stop, { once: true });
    return () => {
      preference.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return (
    <div className={styles.preview} ref={root}>
      {children}
    </div>
  );
}
