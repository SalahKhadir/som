"use client";

import { useEffect, useRef } from "react";
import { mountSands } from "../../../coming-soon/chromatic-sands";
import "../../../coming-soon/chromatic-sands.css";

export function SandsBackground() {
  const field = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (field.current && canvas.current) {
      return mountSands(field.current, canvas.current);
    }
  }, []);

  return (
    <div className="sands-field" ref={field} data-ready="false" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
