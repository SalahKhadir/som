import { cubicBezier } from "motion/react";

export type Point = { x: number; y: number };

const spread = cubicBezier(0.35, 0, 0.35, 1);

function circle(x: number, y: number, r: number) {
  return `M ${x - r} ${y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
}

/**
 * Clip for a full-viewport layer, with rings travelling out from a struck point.
 * Each edge is a delay from 0 to 1, outermost first, and alternates between
 * showing and hiding the layer. An odd count ends on the opposite state:
 * "cover" starts hidden and fills the viewport, "reveal" starts full and empties.
 */
export function echoClip(
  phase: "cover" | "reveal",
  progress: number,
  { x, y }: Point,
  edges: readonly number[],
) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const reach =
    Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 1;
  const travel = 1 - edges[edges.length - 1];
  const rings = edges.map((delay) => {
    const t = Math.max(0, Math.min(1, (progress - delay) / travel));
    return circle(x, y, reach * spread(t));
  });
  const layer = phase === "reveal" ? `M 0 0 H ${width} V ${height} H 0 Z ` : "";
  return `path(evenodd, "${layer}${rings.join(" ")}")`;
}
