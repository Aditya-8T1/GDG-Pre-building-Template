import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GdgEvent } from "@/data/events";
import { getEventType, getVertical, toneText } from "@/data/verticals";
import { longDate } from "@/lib/dates";
import { PhotoSlot } from "./RecapGallery";
import { Tile } from "./Tile";

// One past event in the Memories view: its name, what happened, and a strip of photos.
export function MemoryBlock({ event }: { event: GdgEvent }) {
  const type = getEventType(event.type);
  const vertical = getVertical(event.vertical);
  const photos = event.recap?.gallery.slice(0, 4) ?? [];

  return (
    <li>
      <article className="card grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_1.35fr] lg:items-center">
        <div>
          <p className={`flex items-center gap-2.5 text-sm font-semibold ${toneText[type.tone]}`}>
            <Tile tone={type.tone} shape={vertical.shape} size={32} />
            {type.name} · {vertical.name}
          </p>
          <h2 className="mt-3 text-2xl leading-tight font-extrabold tracking-tight">
            <Link href={`/events/${event.slug}`} className="underline-offset-4 hover:underline">
              {event.title}
            </Link>
          </h2>
          <p className="mt-1 text-sm text-muted">
            {longDate(event.start)} · {event.venue}
          </p>
          {event.recap ? <p className="mt-3 font-semibold">{event.recap.headline}</p> : null}
          <p className="mt-1 line-clamp-2 text-sm text-muted">{event.recap?.body ?? event.summary}</p>
          <Link
            href={`/events/${event.slug}`}
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
          >
            Relive it <ArrowRight className="size-4" aria-hidden />
            <span className="sr-only">: {event.title}</span>
          </Link>
        </div>

        {photos.length > 0 ? (
          <ul
            className="grid grid-cols-4 gap-2 sm:gap-2.5 max-sm:[&_figcaption]:hidden"
            aria-label={`Photos from ${event.title}`}
          >
            {photos.map((caption, i) => (
              <li key={caption}>
                <PhotoSlot caption={caption} tone={type.tone} shape={vertical.shape} coloured={i % 2 === 0} />
              </li>
            ))}
          </ul>
        ) : null}
      </article>
    </li>
  );
}
