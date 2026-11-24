import type { Shape, Tone } from "@/data/verticals";
import { EventPoster, seedFrom } from "./EventPoster";

type SlotProps = {
  caption: string;
  tone: Exclude<Tone, "neutral">;
  shape: Shape;
  large?: boolean;
  showCaption?: boolean;
};

// One picture in a gallery. There are no real photos yet, so each slot shows a
// generated poster in the event's colour and shape. The caption decides which
// layout it gets, so neighbouring slots differ.
// To add a photo later, replace <EventPoster> with an <Image>.
export function PhotoSlot({ caption, tone, shape, large = false, showCaption = true }: SlotProps) {
  return (
    <figure>
      <EventPoster
        tone={tone}
        shape={shape}
        seed={seedFrom(caption)}
        label={`Artwork standing in for a photo: ${caption}`}
        className={`w-full rounded-tile ${large ? "aspect-[4/3]" : "aspect-square"}`}
      />
      {showCaption ? <figcaption className="mt-1.5 text-sm leading-snug text-muted">{caption}</figcaption> : null}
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
          <PhotoSlot caption={caption} tone={tone} shape={shape} large={i === 0} />
        </li>
      ))}
    </ul>
  );
}
