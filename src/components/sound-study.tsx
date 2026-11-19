"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

const studies = [
  { name: "Resonance", image: "resonance", colour: "pink" },
  { name: "Fold", image: "fold", colour: "cyan" },
  { name: "Orbit", image: "orbit", colour: "paper" },
] as const;

function StudyButton({
  direction,
  onClick,
}: {
  direction: "Previous" | "Next";
  onClick: () => void;
}) {
  const Icon = direction === "Previous" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      className="study-button"
      aria-label={direction + " visual study"}
      onClick={onClick}
    >
      <Icon size={19} aria-hidden="true" />
    </button>
  );
}

export function SoundStudy({ signature }: { signature: ReactNode }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const study = studies[index];
  const number = String(index + 1).padStart(2, "0");

  function step(offset: number) {
    setIndex((current) => (current + offset + studies.length) % studies.length);
  }

  return (
    <figure
      className="study"
      id="studies"
      aria-label="Interactive visual studies"
      tabIndex={-1}
    >
      <div className="study-sheet" data-colour={study.colour}>
        <div className="sheet-top mono">
          <span>Form studies</span>
          <span>Fig. {number}</span>
        </div>
        <LazyMotion features={domAnimation}>
          <m.img
            className="study-art"
            key={study.image}
            src={`/studies/${study.image}.webp`}
            width={1080}
            height={900}
            alt=""
            fetchPriority={index === 0 ? "high" : "auto"}
            initial={index === 0 || reduced !== false ? false : { scale: 0.97 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.22 }}
          />
        </LazyMotion>
        <div className="sheet-bottom">
          <span className="plate-name">{study.name}</span>
          {signature}
        </div>
      </div>
      <figcaption>
        <div>
          <span className="mono study-index" aria-hidden="true">
            {number} / 03
          </span>
          <span>Prototype artwork</span>
        </div>
        <span role="status" className="sr-only">
          {study.name}, study {index + 1} of {studies.length}
        </span>
        <div className="study-controls">
          <StudyButton direction="Previous" onClick={() => step(-1)} />
          <StudyButton direction="Next" onClick={() => step(1)} />
        </div>
      </figcaption>
    </figure>
  );
}
