import type { Shape, Tone } from "@/data/verticals";
import { toneSoft } from "@/data/verticals";
import { Tile } from "./Tile";

// A photo grid for past events.
// There are no real photos yet, so each slot is a tinted block with a tile and
// its caption. To add a photo later, replace the block with an <Image>.
// The first slot is larger, so the grid has a clear lead picture.
type Props = {
  captions: string[];
  tone: Exclude<Tone, "neutral">;
  shape: Shape;
};

export function RecapGallery({ captions, tone, shape }: Props) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {captions.map((caption, i) => (
        <li key={caption} className={i === 0 ? "col-span-2 row-span-2" : ""}>
          <figure className="flex h-full flex-col">
            <div
              role="img"
              aria-label={`Photo slot: ${caption}`}
              className={`flex min-h-28 flex-1 items-center justify-center rounded-tile ${toneSoft[tone]} ${
                i === 0 ? "aspect-[4/3]" : "aspect-square"
              }`}
            >
              <Tile tone={i % 2 === 0 ? tone : "neutral"} shape={shape} size={i === 0 ? 72 : 40} />
            </div>
            <figcaption className="mt-1.5 text-sm text-muted">{caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
