"use client";

import { inView } from "motion/react";
import { useLayoutEffect, useRef, type PropsWithChildren } from "react";
import styles from "./scroll-story.module.css";

export function SectionHeadingLine({ children }: PropsWithChildren) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const line = ref.current!;
    const heading = line.parentElement!;
    if (heading.getBoundingClientRect().top < window.innerHeight) return;

    line.dataset.waiting = "";
    const stop = inView(heading, () => {
      delete line.dataset.waiting;
    });
    return () => {
      stop();
      delete line.dataset.waiting;
    };
  }, []);

  return (
    <span className={styles.headingLine} ref={ref}>
      {children}
    </span>
  );
}
