import type { Shape, Tone } from "@/data/verticals";
import { toneSoft } from "@/data/verticals";
import { Tile } from "./Tile";

type SlotProps = {
  caption: string;
  tone: Exclude<Tone, "neutral">;
  shape: Shape;
  coloured?: boolean; // coloured tile or grey tile in the middle
  large?: boolean;
  showCaption?: boolean;
};

// One photo slot. There are no real photos yet, so it is a tinted block with a
// tile and a caption. To add a photo later, replace the inner block with an <Image>.
export function PhotoSlot({ caption, tone, shape, coloured = true, large = false, showCaption = true }: SlotProps) {
  return (
    <figure className="flex h-full flex-col">
      <div
        role="img"
        aria-label={`Photo slot: ${caption}`}
        className={`flex min-h-16 flex-1 items-center justify-center rounded-tile ${toneSoft[tone]} ${
          large ? "aspect-[4/3]" : "aspect-square"
        }`}
      >
        <Tile tone={coloured ? tone : "neutral"} shape={shape} size={large ? 72 : 36} />
      </div>
      {showCaption ? <figcaption className="mt-1.5 line-clamp-1 text-sm text-muted">{caption}</figcaption> : null}
    </figure>
  );
}

// The full photo grid on a past event's page.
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
          <PhotoSlot caption={caption} tone={tone} shape={shape} coloured={i % 2 === 0} large={i === 0} />
        </li>
      ))}
    </ul>
  );
}
