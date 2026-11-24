import Image from "next/image";
import type { Photo } from "@/data/events";
import type { Shape, Tone } from "@/data/verticals";
import { EventPoster, seedFrom } from "./EventPoster";

type SlotProps = {
  photo: Photo;
  tone: Exclude<Tone, "neutral">;
  shape: Shape;
  large?: boolean;
  wide?: boolean; // a 16:9 lead picture
  showCaption?: boolean;
  sizes?: string; // how wide the picture is on screen, so the browser picks a small enough file
};

// One picture in a gallery. Real photos are shown with next/image, which serves
// a resized copy for each screen. A slot without a photo shows generated artwork
// in the event's colour and shape, so the layout never has a hole in it.
export function PhotoSlot({
  photo,
  tone,
  shape,
  large = false,
  wide = false,
  showCaption = true,
  sizes = "25vw",
}: SlotProps) {
  const ratio = wide
    ? "aspect-[16/9]"
    : large
      ? "aspect-[4/3]"
      : "aspect-square";
  return (
    <figure>
      {photo.src ? (
        <div
          className={`relative overflow-hidden rounded-tile bg-tile ${ratio}`}
        >
          {/* When the caption is shown it already describes the photo, so the
              image itself gets an empty alt and screen readers say it once. */}
          <Image
            src={photo.src}
            alt={showCaption ? "" : photo.caption}
            fill
            sizes={sizes}
            quality={85}
            className="object-cover"
          />
        </div>
      ) : (
        <EventPoster
          tone={tone}
          shape={shape}
          seed={seedFrom(photo.caption)}
          label={`Artwork standing in for a photo: ${photo.caption}`}
          className={`w-full rounded-tile ${ratio}`}
        />
      )}
      {showCaption ? (
        <figcaption className="mt-1.5 text-sm leading-snug text-muted">
          {photo.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

// The full photo grid on a past event's page.
// The first photo is larger, so the grid has a clear lead picture.
type Props = {
  photos: Photo[];
  tone: Exclude<Tone, "neutral">;
  shape: Shape;
};

export function RecapGallery({ photos, tone, shape }: Props) {
  // Five pictures fill a 4-column grid with a large lead picture. Any other
  // count gets a wide lead picture with the rest in one row beneath it, so
  // the grid never has an empty corner.
  if (photos.length === 5) {
    return (
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {photos.map((photo, i) => (
          <li
            key={photo.caption}
            className={i === 0 ? "col-span-2 row-span-2" : ""}
          >
            <PhotoSlot
              photo={photo}
              tone={tone}
              shape={shape}
              large={i === 0}
              sizes={
                i === 0
                  ? "(min-width: 1024px) 560px, 100vw"
                  : "(min-width: 1024px) 270px, 50vw"
              }
            />
          </li>
        ))}
      </ul>
    );
  }
  const [lead, ...rest] = photos;
  const columns =
    { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" }[rest.length] ??
    "grid-cols-2 sm:grid-cols-4";
  return (
    <div className="space-y-3">
      {lead ? (
        <PhotoSlot
          photo={lead}
          tone={tone}
          shape={shape}
          wide
          sizes="(min-width: 1024px) 760px, 100vw"
        />
      ) : null}
      {rest.length > 0 ? (
        <ul className={`grid gap-3 ${columns}`}>
          {rest.map((photo) => (
            <li key={photo.caption}>
              <PhotoSlot
                photo={photo}
                tone={tone}
                shape={shape}
                sizes="(min-width: 1024px) 250px, 33vw"
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

// The first real photo of an event, if it has one. Used as its cover.
export function coverPhoto(photos: Photo[] | undefined): Photo | undefined {
  return photos?.find((p) => p.src);
}
