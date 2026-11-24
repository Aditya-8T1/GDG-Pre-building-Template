import Link from "next/link";
import type { GdgEvent } from "@/data/events";
import { getEventType, getVertical, toneText } from "@/data/verticals";
import { longDate } from "@/lib/dates";
import { PhotoSlot } from "./RecapGallery";
import { EventTile } from "./EventTile";

// One past event in the Memories view: its name, what happened, and a strip of photos.
export function MemoryBlock({ event }: { event: GdgEvent }) {
  const type = getEventType(event.type);
  const vertical = getVertical(event.vertical);
  const photos = event.recap?.gallery.slice(0, 4) ?? [];

  return (
    // No scroll fade here: the list already animates each card in, and a card
    // half-faded at the bottom of the screen would fail contrast checks.
    <article className="card grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_1.35fr] lg:items-center">
        <div>
          <p className={`flex items-center gap-2.5 text-sm font-semibold ${toneText[type.tone]}`}>
            <EventTile event={event} size={32} />
            {type.name} · {vertical.name}
          </p>
          <h2 className="h-card mt-3 text-2xl leading-tight sm:text-3xl">
            <Link href={`/events/${event.slug}`} className="underline-offset-4 hover:underline">
              {event.title}
            </Link>
          </h2>
          <p className="mt-1 text-sm text-muted">
            {longDate(event.start)} · {event.venue}
          </p>
          {event.recap ? <p className="mt-3 font-semibold">{event.recap.headline}</p> : null}
          <p className="mt-1 text-sm text-muted">{event.recap?.body ?? event.summary}</p>
          <Link
            href={`/events/${event.slug}`}
            className="text-link mt-2 inline-flex min-h-11 items-center text-sm"
          >
            Relive it
            <span className="sr-only">: {event.title}</span>
          </Link>
        </div>

        {photos.length > 0 ? (
          <ul
            className="grid grid-cols-4 gap-2 sm:gap-2.5 max-sm:[&_figcaption]:hidden"
            aria-label={`Photos from ${event.title}`}
          >
            {photos.map((photo) => (
              <li key={photo.caption}>
                <PhotoSlot
                  photo={photo}
                  tone={type.tone}
                  shape={vertical.shape}
                  sizes="(min-width: 1024px) 180px, 25vw"
                />
              </li>
            ))}
          </ul>
        ) : null}
    </article>
  );
}
