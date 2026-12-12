"use client";

import { motion, useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { useId, useLayoutEffect, useRef } from "react";
import styles from "./about.module.css";

type Stop = { x: number; y: number; scroll: number; scale: number; angle: number };

const angles = [-13, 0, 0, 0];
const turns = [28, -42, 34];
const sweeps = [-0.45, 1.2, -0.55];
const lifts = [-1, 0.27, -1];
const shapeRatio = 1287 / 1244;

function smoothstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function AboutShapeJourney() {
  const contourId = useId();
  const element = useRef<HTMLDivElement>(null);
  const echo = useRef<HTMLDivElement>(null);
  const update = useRef<((scroll: number) => void) | null>(null);
  const { scrollY } = useScroll();
  const transform = useMotionValue("none");
  const fillOpacity = useMotionValue(1);
  const contourOpacity = useMotionValue(0);
  const logoTransform = useMotionValue("none");
  const logoOpacity = useMotionValue(0);

  useMotionValueEvent(scrollY, "change", (scroll) => update.current?.(scroll));

  useLayoutEffect(() => {
    const artwork = element.current;
    const article = artwork?.closest("article");
    if (!artwork || !article) return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const anchors = Array.from(article.querySelectorAll<HTMLElement>("[data-shape-stop]"));
    if (anchors.length !== angles.length) return;

    let stops: Stop[] = [];
    let contourStrength = 1;
    let lift = 0;
    let landed = true;

    function ring() {
      echo.current?.childNodes.forEach((node, index) => {
        (node as HTMLElement).animate(
          [
            { opacity: 0.9, transform: "scale(0.62)" },
            { opacity: 0, transform: "scale(1.5)" },
          ],
          { duration: 1100, delay: index * 150, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
        );
      });
    }

    function render(scroll: number) {
      let index = 0;
      while (index + 2 < stops.length && scroll >= stops[index + 1].scroll) index++;
      const from = stops[index];
      const to = stops[index + 1];
      const t = Math.max(0, Math.min(1, (scroll - from.scroll) / Math.max(1, to.scroll - from.scroll)));
      const eased = smoothstep(t);
      const arc = Math.sin(Math.PI * t) ** 2;
      const x = from.x + (to.x - from.x) * eased + lift * sweeps[index] * arc;
      const y = from.y + (to.y - from.y) * t + lift * lifts[index] * arc;
      const angle = from.angle + (to.angle - from.angle) * eased + turns[index] * arc;
      const scale = (from.scale + (to.scale - from.scale) * eased) * (1 + 0.04 * arc);
      const arrival = smoothstep((t - 0.77) / 0.23);
      const departure = 1 - smoothstep(t / 0.25);
      const heroFill = index === 0 ? departure : 0;
      const logoFill = Math.max(arrival, index === 0 ? 0 : departure);

      transform.set(`translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${angle}deg) scale(${scale})`);
      fillOpacity.set(heroFill);
      contourOpacity.set((1 - Math.max(heroFill, logoFill)) * contourStrength);
      logoTransform.set(`translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`);
      logoOpacity.set(logoFill);
      if (logoFill > 0.96 && !landed) ring();
      landed = logoFill > 0.96 || (landed && logoFill > 0.3);
    }

    function measure() {
      if (!article || !artwork || motionPreference.matches) return;
      const bounds = article.getBoundingClientRect();
      const artWidth = artwork.offsetWidth;
      if (!artWidth) return;
      const compact = bounds.width < 736;
      contourStrength = compact ? 0.68 : 1;
      lift = compact ? 14 : Math.min(62, bounds.width * 0.045);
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
  }, [contourOpacity, fillOpacity, logoOpacity, logoTransform, transform]);

  return (
    <div className={styles.shapeTrack} aria-hidden="true">
      <svg className={styles.shapeFilter} width="0" height="0">
        <defs>
          <filter id={contourId} primitiveUnits="userSpaceOnUse">
            <feMorphology in="SourceAlpha" operator="erode" radius="3.5" result="interior" />
            <feComposite in="SourceGraphic" in2="interior" operator="out" />
          </filter>
        </defs>
      </svg>
      <motion.div
        className={styles.travelingShape}
        ref={element}
        data-about-shape
        style={{ transform }}
      >
        <motion.div className={styles.shapeFill} style={{ opacity: fillOpacity }} />
        <motion.div
          className={styles.shapeContour}
          style={{ opacity: contourOpacity, filter: `url("#${contourId}")` }}
        >
          <div className={styles.shapeFill} />
        </motion.div>
      </motion.div>
      <motion.div
        className={`${styles.travelingShape} ${styles.landingLogo}`}
        data-about-landing-logo
        style={{ transform: logoTransform, opacity: logoOpacity }}
      />
      <motion.div
        className={`${styles.travelingShape} ${styles.echo}`}
        ref={echo}
        style={{ transform: logoTransform }}
      >
        <span />
        <span />
      </motion.div>
    </div>
  );
}
