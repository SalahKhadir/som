"use client";

import { motion, useScroll, useTransform } from "motion/react";
import styles from "./scroll-progress.module.css";

export function ScrollProgress() {
  const { scrollYProgress, scrollYLength } = useScroll();
  const opacity = useTransform(scrollYLength, (length) => (length > 4 ? 1 : 0));

  return (
    <motion.div
      aria-hidden="true"
      className={styles.bar}
      style={{ scaleX: scrollYProgress, opacity }}
    />
  );
}
