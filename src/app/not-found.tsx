import Link from "next/link";
import { Tile } from "@/components/Tile";
import type { Shape, Tone } from "@/data/verticals";

// The 404 page: the tile puzzle with one piece missing.
const pieces: ({ tone: Tone; shape: Shape } | null)[] = [
  { tone: "blue", shape: "square" },
  { tone: "neutral", shape: "circle" },
  { tone: "yellow", shape: "dome" },
  { tone: "neutral", shape: "triangle" },
  null, // the missing piece
  { tone: "red", shape: "quarter" },
  { tone: "green", shape: "dots" },
  { tone: "blue", shape: "ring" },
  { tone: "neutral", shape: "stripes" },
];

export default function NotFound() {
  return (
    <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p className="font-semibold text-muted">Error 404</p>
        <h1 className="h-display mt-2">This piece is missing</h1>
        <p className="mt-4 max-w-md text-lg text-muted">
          There is no page at this address. The link may be old, or the event may have moved.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <Link href="/events" className="btn btn-outline">
            See all events
          </Link>
        </div>
      </div>

      <div aria-hidden className="grid w-full max-w-xs grid-cols-3 gap-2.5 lg:max-w-sm lg:justify-self-end">
        {pieces.map((piece, i) =>
          piece ? (
            <Tile
              key={i}
              tone={piece.tone}
              shape={piece.shape}
              size={58}
              className="enter-pop h-auto w-full"
            />
          ) : (
            <span
              key={i}
              className="missing-piece aspect-square rounded-[20%] border-2 border-dashed border-shape"
            />
          ),
        )}
      </div>
    </div>
  );
}
