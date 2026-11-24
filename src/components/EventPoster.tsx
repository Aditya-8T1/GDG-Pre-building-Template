import type { Shape, Tone } from "@/data/verticals";
import { ShapeMark } from "./Tile";

// A generated cover image for an event, used wherever a photo would go.
// It is drawn from the same two ingredients as everything else: the event's
// colour (its type) and shape (its vertical). A "seed" picks one of several
// layouts, so every event and every gallery slot gets its own composition while
// clearly belonging to the same family. Real photos can replace these later.

// Three shades per Google colour: the base, a deeper one and a light tint.
const palette: Record<Exclude<Tone, "neutral">, { base: string; deep: string; light: string }> = {
  blue: { base: "#4285f4", deep: "#1967d2", light: "#aecbfa" },
  red: { base: "#ea4335", deep: "#c5221f", light: "#f6aea9" },
  yellow: { base: "#fbbc04", deep: "#f29900", light: "#fde293" },
  green: { base: "#34a853", deep: "#188038", light: "#a8dab5" },
};

// Turns any text (an event slug, a caption) into a small stable number.
export function seedFrom(text: string): number {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) % 9973;
  return hash;
}

type Piece = { x: number; y: number; scale: number; turn: number; shade: "deep" | "light" | "white" };

// Each layout is a list of pieces placed on a 320 x 200 canvas.
const layouts: Piece[][] = [
  [
    { x: 150, y: -10, scale: 4.4, turn: 0, shade: "deep" },
    { x: 22, y: 20, scale: 1.5, turn: 0, shade: "light" },
  ],
  [
    { x: -40, y: -30, scale: 4.6, turn: 90, shade: "light" },
    { x: 214, y: 106, scale: 1.4, turn: 0, shade: "deep" },
    { x: 214, y: 20, scale: 1.4, turn: 0, shade: "white" },
  ],
  [
    { x: 40, y: 12, scale: 3, turn: 0, shade: "deep" },
    { x: 132, y: 30, scale: 3, turn: 180, shade: "light" },
  ],
  [
    { x: 6, y: 42, scale: 2, turn: 0, shade: "light" },
    { x: 106, y: 42, scale: 2, turn: 90, shade: "deep" },
    { x: 206, y: 42, scale: 2, turn: 180, shade: "white" },
  ],
  [
    { x: 96, y: -70, scale: 5.6, turn: 270, shade: "deep" },
    { x: 20, y: 122, scale: 1.1, turn: 0, shade: "white" },
    { x: 88, y: 122, scale: 1.1, turn: 0, shade: "light" },
  ],
];

// A wide, short version for the top edge of a card: the shape repeated in a row,
// each one turned a quarter further than the last.
const strip: Piece[] = [0, 1, 2, 3, 4, 5].map((i) => ({
  x: -22 + i * 64,
  y: 10,
  scale: 1.2,
  turn: i * 90,
  shade: (["deep", "light", "white"] as const)[(i + 1) % 3],
}));

type Props = {
  tone: Exclude<Tone, "neutral">;
  shape: Shape;
  seed?: number;
  wide?: boolean; // use the strip layout
  className?: string;
  label?: string; // if given, screen readers announce it; otherwise it is decorative
};

export function EventPoster({ tone, shape, seed = 0, wide = false, className = "", label }: Props) {
  const colours = palette[tone];
  const pieces = wide ? strip : layouts[seed % layouts.length];
  const height = wide ? 90 : 200;

  return (
    <svg
      viewBox={`0 0 320 ${height}`}
      preserveAspectRatio="xMidYMid slice" // fill any box, cropping the edges
      className={`block ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <rect width="320" height={height} fill={colours.base} />
      {pieces.map((piece, i) => (
        <g
          key={i}
          transform={`translate(${piece.x} ${piece.y}) scale(${piece.scale}) rotate(${piece.turn} 29 29)`}
          style={{ color: piece.shade === "white" ? "#ffffff" : colours[piece.shade] }}
        >
          <ShapeMark shape={shape} />
        </g>
      ))}
    </svg>
  );
}
