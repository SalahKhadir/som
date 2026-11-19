"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import { Poster } from "./poster";
import styles from "./experimental.module.css";

const modes = ["Pulse", "Fold", "Echo"] as const;
type Mode = (typeof modes)[number];

export function SignalDesk({
  children,
  stripNote,
}: {
  children: ReactNode;
  stripNote?: string;
}) {
  const [mode, setMode] = useState<Mode>("Pulse");
  const reduced = useReducedMotion();

  return (
    <section
      className={styles.desk}
      data-mode={mode}
      aria-label="Interactive poster"
    >
      <Poster stripNote={stripNote}>{children}</Poster>
      <fieldset className={styles.controls}>
        <legend className="sr-only">Poster variation</legend>
        <span aria-hidden="true" className={styles.controlLabel}>
          Poster variation
        </span>
        <LazyMotion features={domAnimation}>
          {modes.map((option) => (
            <label key={option}>
              <input
                type="radio"
                name="variation"
                checked={mode === option}
                onChange={() => setMode(option)}
              />
              <span className={styles.key}>
                {mode === option && (
                  <m.span
                    aria-hidden="true"
                    className={styles.selection}
                    layoutId="poster-selection"
                    transition={{ duration: reduced === false ? 0.16 : 0 }}
                  />
                )}
                <span>{option}</span>
              </span>
            </label>
          ))}
        </LazyMotion>
      </fieldset>
    </section>
  );
}
