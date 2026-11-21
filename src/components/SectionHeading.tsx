import type { Shape, Tone } from "@/data/verticals";
import { Tile } from "./Tile";

// A section title led by a small tile. As the heading scrolls into view the tile
// rolls in from the left and the words follow it (CSS, see globals.css).
type Props = {
  id?: string;
  tone?: Tone;
  shape?: Shape;
  children: React.ReactNode;
};

export function SectionHeading({ id, tone = "blue", shape, children }: Props) {
  return (
    <h2 id={id} className="h-section flex items-center gap-3">
      <Tile tone={tone} shape={shape} size={26} className="heading-tile" />
      <span className="heading-text">{children}</span>
    </h2>
  );
}
