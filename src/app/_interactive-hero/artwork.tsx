"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef } from "react";
import print from "./landing.webp";
import portraitPrint from "./landing-portrait.webp";
import styles from "./artwork.module.css";

const shared = { alt: "", fill: true, unoptimized: true } as const;
const { props: landscape } = getImageProps({
  ...shared,
  src: print,
  loading: "eager",
  fetchPriority: "high",
  className: styles.lower,
});
const { props: portrait } = getImageProps({ ...shared, src: portraitPrint });

export function Artwork() {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = field.current!;
    const hero = element.parentElement!;
    const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let visible = false;
    let frame = 0;
    let x = 0;
    let y = 0;

    function render() {
      frame = 0;
      element.style.setProperty("--x", String(x));
      element.style.setProperty("--y", String(y));
    }
    function move(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      x = 2 * (event.clientX - rect.left) / rect.width - 1;
      y = 2 * (event.clientY - rect.top) / rect.height - 1;
      if (!frame) frame = requestAnimationFrame(render);
    }
    function reset() {
      cancelAnimationFrame(frame);
      x = y = 0;
      render();
    }
    function sync() {
      const active = motion.matches && visible && !document.hidden;
      element.toggleAttribute("data-active", active);
      if (active) {
        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", reset);
      } else {
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", reset);
        reset();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      visible = false;
      sync();
    };
  }, []);

  return (
    <div className={`sands-field ${styles.field}`} ref={field} aria-hidden="true">
      <div className={styles.print}>
        <picture>
          {/* The centre of the same print, wide enough to cover any viewport up to 3:4. */}
          <source media="(max-aspect-ratio: 3/4)" srcSet={portrait.src} />
          <img {...landscape} alt="" />
        </picture>
        <div className={styles.upper} />
      </div>
    </div>
  );
}
