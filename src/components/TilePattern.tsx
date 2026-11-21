import type { Shape, Tone } from "@/data/verticals";
import { Tile } from "./Tile";

// A block of tiles used wherever a photo would normally go.
// It keeps pages on-brand and fast until real photos are added.
// The layout is fixed (no randomness), so server and browser render the same thing.
const layout: ("mark" | "solid" | "quiet")[] = [
  "solid", "quiet", "mark", "quiet", "solid", "quiet",
  "quiet", "mark", "quiet", "solid", "quiet", "mark",
  "mark", "quiet", "solid", "quiet", "mark", "quiet",
];

type Props = {
  tone: Exclude<Tone, "neutral">;
  shape: Shape;
  cells?: number; // how many tiles to draw (max 18)
  className?: string;
};

export function TilePattern({ tone, shape, cells = 12, className = "" }: Props) {
  return (
    <div aria-hidden className={`grid grid-cols-6 gap-1.5 ${className}`}>
      {layout.slice(0, cells).map((kind, i) => (
        <Tile
          key={i}
          size={58}
          className="h-auto w-full"
          tone={kind === "quiet" ? "neutral" : tone}
          shape={kind === "solid" ? undefined : shape}
        />
      ))}
    </div>
  );
}
