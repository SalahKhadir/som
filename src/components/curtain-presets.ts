export type CurtainPhase = "cover" | "reveal";

export type CurtainOrigin = { x: number; y: number };

type CurtainViewport = CurtainOrigin & { width: number; height: number };
type CurtainEffect = (phase: CurtainPhase, viewport: CurtainViewport) => [string, string];

type CurtainPreset = {
  id: string;
  weight: number;
  duration: number;
  effect: CurtainEffect;
};

type Direction = "right" | "left" | "down" | "up";

function bowedWipe(direction: Direction, bow: number): CurtainEffect {
  function clip(edge: number, phase: CurtainPhase) {
    const fixedEdge = phase === "cover" ? 0 : 100;
    function point(x: number, y: number) {
      switch (direction) {
        case "right": return `${x}% ${y}%`;
        case "left": return `${100 - x}% ${y}%`;
        case "down": return `${y}% ${x}%`;
        case "up": return `${y}% ${100 - x}%`;
      }
    }
    const curve = Array.from({ length: 17 }, (_, i) => {
      const y = i / 16;
      return point(edge + bow * 4 * y * (1 - y), y * 100);
    });
    return `polygon(${point(fixedEdge, 0)}, ${curve.join(", ")}, ${point(fixedEdge, 100)})`;
  }
  return (phase) => [clip(-bow, phase), clip(100, phase)];
}

const iris: CurtainEffect = (phase, { x, y, width, height }) => {
  const farX = Math.max(Math.abs(x), Math.abs(width - x));
  const farY = Math.max(Math.abs(y), Math.abs(height - y));
  const radius = Math.ceil(Math.hypot(farX, farY)) + 1;

  if (phase === "cover") {
    return [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
  }

  // The even-odd cutout grows through the curtain to uncover the new page.
  const cutout = (r: number) => `path(evenodd, "M 0 0 H ${width} V ${height} H 0 Z M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z")`;
  return [cutout(0), cutout(radius)];
};
const directions: Direction[] = ["right", "left", "up", "down"];

export const curtainPresets: readonly CurtainPreset[] = [
  ...directions.map((direction) => ({
    id: `clip-wipe-${direction}`, weight: 16.25, duration: 0.45, effect: bowedWipe(direction, 16),
  })),
  { id: "iris", weight: 35, duration: 0.48, effect: iris },
];

export function selectCurtainPreset(previous: string | null, draw: number): CurtainPreset {
  const eligible = curtainPresets.filter(({ id }) => id !== previous);
  const total = eligible.reduce((sum, { weight }) => sum + weight, 0);
  let remaining = draw * total;
  for (const preset of eligible) {
    remaining -= preset.weight;
    if (remaining < 0) return preset;
  }
  return eligible[eligible.length - 1];
}
