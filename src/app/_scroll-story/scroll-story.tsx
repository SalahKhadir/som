"use client";

import { useLayoutEffect, useRef, type PropsWithChildren } from "react";
import { transform, useMotionValueEvent, useScroll } from "motion/react";
import sands from "../_chromatic-sands/sands.module.css";
import styles from "./scroll-story.module.css";

const smoothstep = (t: number) => t * t * (3 - 2 * t);

const journeyProgress = transform([0.15, 1], [0, 1]);
const captionOpacity = transform([0.025, 0.19], [1, 0]);

export function ScrollStory({ children }: PropsWithChildren) {
  const root = useRef<HTMLDivElement>(null);
  const update = useRef<(y: number) => void>(undefined);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => update.current?.(y));

  useLayoutEffect(() => {
    const story = root.current!;
    const header = story.querySelector("header");
    const source = story.querySelector<HTMLElement>("main h1");
    const logo = source?.querySelector("img");
    const target = story.querySelector<HTMLImageElement>("#mission > img");
    const hero = source?.closest<HTMLElement>(`.${sands.sands}`);
    const field = hero?.querySelector<HTMLElement>(".sands-field");
    const copy = source?.nextElementSibling;
    if (
      !header ||
      !source ||
      !logo ||
      !target ||
      !hero ||
      !(copy instanceof HTMLElement)
    )
      return;

    const menu = header.querySelector("button[aria-expanded]");
    const curtain = story.querySelector<HTMLDialogElement>("#som-intro");
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const options = { signal: events.signal };
    let distance = 0;
    let dx = 0;
    let dy = 0;
    let ratio = 1;
    let lastProgress = -1;
    let pivot = 0;

    const showHeader = (y: number) => {
      header.inert = false;
      pivot = y;
    };

    const render = (y: number) => {
      const progress = Math.max(0, Math.min(1, y / distance));
      if (progress !== lastProgress) {
        const travel = smoothstep(journeyProgress(progress));
        const scale = 1 + (ratio - 1) * travel;
        logo.style.transform = `translate3d(${dx * travel}px, ${dy * travel}px, 0) scale(${scale})`;
        field?.style.setProperty("--story-zoom", String(1 + 0.055 * progress));
        // Clear the path before the travelling mark crosses its original caption.
        copy.style.opacity = String(captionOpacity(progress));
        lastProgress = progress;
      }

      if (
        y < 48 ||
        header.contains(document.activeElement) ||
        menu?.getAttribute("aria-expanded") === "true"
      ) {
        showHeader(y);
      } else if (header.inert) {
        pivot = Math.max(pivot, y);
        if (pivot - y >= 18) showHeader(y);
      } else {
        pivot = Math.min(pivot, y);
        if (y - pivot >= 36) {
          header.inert = true;
          pivot = y;
        }
      }
      header.toggleAttribute("data-scrolled", y > 80);
    };

    const measure = () => {
      if (events.signal.aborted || preference.matches || curtain?.open) return;
      const a = source.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      if (!a.width || !b.width) return;
      dx = b.left - a.left;
      dy = b.top - a.top;
      ratio = b.width / a.width;
      distance = Math.max(
        1,
        b.top + window.scrollY - window.innerHeight * 0.34,
      );
      lastProgress = -1;
      render(window.scrollY);
      story.dataset.journey = "active";
      update.current = render;
    };

    const reset = () => {
      update.current = undefined;
      delete story.dataset.journey;
      showHeader(window.scrollY);
      header.removeAttribute("data-scrolled");
      logo.style.removeProperty("transform");
      field?.style.removeProperty("--story-zoom");
      copy.style.removeProperty("opacity");
    };

    const sync = () => {
      if (preference.matches || curtain?.open) reset();
      else measure();
    };

    const resize = new ResizeObserver(measure);
    for (const element of [
      hero,
      source,
      target,
      target.parentElement!,
      story,
    ])
      resize.observe(element);
    window.addEventListener("resize", measure, options);
    window.addEventListener("pageshow", sync, options);
    document.fonts.addEventListener("loadingdone", measure, options);
    preference.addEventListener("change", sync, options);
    curtain?.addEventListener("close", sync, options);
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Tab" && header.inert) showHeader(window.scrollY);
      },
      { ...options, capture: true },
    );
    sync();
    return () => {
      events.abort();
      resize.disconnect();
      reset();
    };
  }, []);

  return (
    <div ref={root} className={styles.story}>
      {children}
    </div>
  );
}
