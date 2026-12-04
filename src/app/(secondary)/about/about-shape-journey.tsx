"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import styles from "./about.module.css";

type Stop = { x: number; y: number; scroll: number; scale: number; angle: number };

const angles = [-13, 0, 0, 0];
const turns = [55, -75, 65];
const sweeps = [-0.65, 0.85, -0.75];
const shapeRatio = 1287 / 1244;

function beat(progress: number, center: number, width: number) {
  const distance = Math.min(1, Math.abs(progress - center) / width);
  return (1 + Math.cos(Math.PI * distance)) / 2;
}

function sweep(from: Stop, to: Stop, time: number, lift: number, bend: number) {
  const eased = time * time * (3 - 2 * time);
  return {
    eased,
    x: from.x + (to.x - from.x) * eased + bend * Math.sin(Math.PI * eased),
    y: from.y + (to.y - from.y) * time - lift * Math.sin(2 * Math.PI * eased),
  };
}

export function AboutShapeJourney() {
  const element = useRef<HTMLDivElement>(null);
  const update = useRef<((scroll: number) => void) | null>(null);
  const { scrollY } = useScroll();
  const transform = useMotionValue("none");
  const opacity = useMotionValue(1);
  const echoTransform = useMotionValue("none");
  const echoOpacity = useMotionValue(0);
  const logoTransform = useMotionValue("none");
  const logoFill = useMotionValue("inset(0 100% 0 0)");

  useMotionValueEvent(scrollY, "change", (scroll) => update.current?.(scroll));

  useLayoutEffect(() => {
    const artwork = element.current;
    const article = artwork?.closest("article");
    if (!artwork || !article) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const anchors = Array.from(article.querySelectorAll<HTMLElement>("[data-shape-stop]"));
    if (anchors.length !== angles.length) return;

    let stops: Stop[] = [];
    let travelFade = 0.58;
    let lift = 0;

    function render(scroll: number) {
      let index = 0;
      while (index + 2 < stops.length && scroll >= stops[index + 1].scroll) index++;
      const from = stops[index];
      const to = stops[index + 1];
      const t = Math.max(0, Math.min(1, (scroll - from.scroll) / Math.max(1, to.scroll - from.scroll)));
      const bend = lift * sweeps[index];
      const { x, y, eased } = sweep(from, to, t, lift, bend);
      const angle = from.angle + (to.angle - from.angle) * eased +
        turns[index] * Math.sin(Math.PI * eased);
      const accent = beat(t, 0.3, 0.17) * 0.6 + beat(t, 0.66, 0.24);
      const scale = (from.scale + (to.scale - from.scale) * eased) * (1 + 0.09 * accent);
      const arrival = Math.max(0, (t - 0.78) / 0.22);
      const departure = index === 0 ? 0 : Math.max(0, 1 - t / 0.2);
      const landing = Math.min(1, Math.max(arrival, departure));
      const fill = landing * landing * (3 - 2 * landing);

      transform.set(`translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${scale})`);
      opacity.set((1 - fill) * (1 - Math.sin(Math.PI * t) ** 2 * travelFade * (1 - 0.35 * accent)));
      logoTransform.set(`translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`);
      logoFill.set(`inset(0 ${100 * (1 - fill)}% 0 0)`);

      const echo = sweep(from, to, Math.max(0, t - 0.08 * accent), lift, bend);
      echoTransform.set(`translate3d(${echo.x}px, ${echo.y}px, 0) translate(-50%, -50%) rotate(${angle - 13 * accent}deg) scale(${scale})`);
      echoOpacity.set((1 - fill) * accent * (1 - travelFade * 0.6) * 0.38);
    }

    function measure() {
      if (!article || !artwork || motionPreference.matches) return;
      const bounds = article.getBoundingClientRect();
      const artWidth = artwork.offsetWidth;
      if (!artWidth) return;
      const compact = bounds.width < 736;
      travelFade = compact ? 0.89 : 0.58;
      lift = compact ? 18 : Math.min(95, bounds.width * 0.07);
      stops = anchors.map((anchor, index) => {
        const box = anchor.getBoundingClientRect();
        const y = box.top + box.height / 2;
        const width = Math.min(box.width, box.height * shapeRatio) * (index === 0 ? 1.15 : 1);
        return {
          x: box.left + box.width / 2 - bounds.left,
          y: y - bounds.top,
          scroll: Math.max(0, y + window.scrollY - window.innerHeight * 0.48),
          scale: width / artWidth,
          angle: angles[index],
        };
      });
      render(window.scrollY);
      update.current = render;
      article.dataset.shapeReady = "true";
    }

    function syncPreference() {
      if (!article) return;
      if (motionPreference.matches) {
        update.current = null;
        delete article.dataset.shapeReady;
      } else {
        measure();
      }
    }

    const observer = new ResizeObserver(measure);
    observer.observe(article);
    anchors.forEach((anchor) => observer.observe(anchor));
    window.addEventListener("resize", measure);
    motionPreference.addEventListener("change", syncPreference);
    syncPreference();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      motionPreference.removeEventListener("change", syncPreference);
      update.current = null;
      delete article.dataset.shapeReady;
    };
  }, [echoOpacity, echoTransform, logoFill, logoTransform, opacity, transform]);

  return (
    <div className={styles.shapeTrack} aria-hidden="true">
      <motion.div
        className={`${styles.travelingShape} ${styles.shapeEcho}`}
        data-about-shape-echo
        style={{ transform: echoTransform, opacity: echoOpacity }}
      />
      <motion.div
        className={styles.travelingShape}
        ref={element}
        data-about-shape
        style={{ transform, opacity }}
      />
      <motion.div
        className={`${styles.travelingShape} ${styles.landingLogo}`}
        data-about-landing-logo
        style={{ transform: logoTransform, clipPath: logoFill }}
      />
    </div>
  );
}
