"use client";

import Link from "next/link";
import { pastEvents, upcomingEvents } from "@/data/events";
import { getEventType, getVertical, toneText } from "@/data/verticals";
import { longDate, time } from "@/lib/dates";
import { useNow } from "@/lib/useNow";
import Image from "next/image";
import { Countdown } from "./Countdown";
import { coverPhoto } from "./RecapGallery";
import { EventPoster } from "./EventPoster";
import { Tile } from "./Tile";

// Home page sections that depend on today's date:
// the next event and the latest recap.
export function HomeEvents() {
  const now = useNow();
  const upcoming = upcomingEvents(now);
  const next = upcoming[0];
  const recap = pastEvents(now).find((e) => e.recap);
  const recapCover = coverPhoto(recap?.recap?.gallery);

  return (
    <>
      <section
        aria-labelledby="next-heading"
        className="container-page grid gap-4 lg:grid-cols-[1.45fr_1fr]"
      >
        {/* Next event */}
        {next ? (
          <NextEventCard slug={next.slug} />
        ) : (
          <div className="card p-6">
            <h2 id="next-heading" className="h-section">
              Nothing on the calendar yet
            </h2>
            <p className="mt-2 text-muted">
              New events are announced on our community channels first.
            </p>
          </div>
        )}

        {/* Latest recap */}
        {recap?.recap ? (
          <article
            className="enter card flex flex-col overflow-hidden"
            style={{ "--i": 9 } as React.CSSProperties}
          >
            {recapCover?.src ? (
              <div className="relative h-40 w-full sm:h-48">
                <Image
                  src={recapCover.src}
                  alt={recapCover.caption}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  quality={85}
                  className="object-cover"
                />
              </div>
            ) : (
              <EventPoster
                tone={getEventType(recap.type).tone}
                shape={getVertical(recap.vertical).shape}
                wide
                className="h-28 w-full sm:h-32"
              />
            )}
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <p className="flex items-center gap-2 text-sm font-semibold text-green-t">
                <Tile
                  tone="green"
                  shape={getVertical(recap.vertical).shape}
                  size={24}
                />
                Latest recap · {recap.title}
              </p>
              <h2 className="h-card mt-3 text-2xl sm:text-3xl">
                {recap.recap.headline}
              </h2>
              <p className="mt-2 text-muted">{recap.recap.body}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {recap.recap.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <Tile tone="green" size={10} className="mt-1.5" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-x-6 pt-4">
                <Link
                  href={`/events/${recap.slug}`}
                  className="text-link inline-flex min-h-11 items-center text-sm"
                >
                  Read the recap
                </Link>
                <Link
                  href="/events?view=memories"
                  className="quiet-link inline-flex min-h-11 items-center text-sm"
                >
                  All memories
                </Link>
              </div>
            </div>
          </article>
        ) : null}
      </section>
    </>
  );
}

function NextEventCard({ slug }: { slug: string }) {
  const now = useNow();
  const event = upcomingEvents(now).find((e) => e.slug === slug)!;
  const type = getEventType(event.type);
  const vertical = getVertical(event.vertical);

  return (
    <article
      className="enter card flex flex-col overflow-hidden"
      style={{ "--i": 8 } as React.CSSProperties}
    >
      <EventPoster
        tone={type.tone}
        shape={vertical.shape}
        wide
        className="h-28 w-full sm:h-32"
      />
      <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-7">
        <div>
          <p
            className={`flex items-center gap-2 text-sm font-semibold ${toneText[type.tone]}`}
          >
            <Tile tone={type.tone} shape={vertical.shape} size={24} />
            Next up: A{" "}
            {type.id === "community" ? "Community Meetup" : type.name} from the{" "}
            {vertical.name} Vertical
          </p>
          <h2 id="next-heading" className="h-card mt-3 text-3xl sm:text-5xl">
            {event.title}
          </h2>
          <p className="mt-2 text-muted">
            {longDate(event.start)}, {time(event.start)} · {event.venue}
          </p>
          <p className="mt-2 max-w-md">{event.summary}</p>
        </div>

        <Countdown target={event.start} accentClass={toneText[type.tone]} />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={event.registerUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Register
            <span className="sr-only">
              {" "}
              for {event.title} (opens in a new tab)
            </span>
          </a>
          <Link
            href={`/events/${event.slug}`}
            className="quiet-link inline-flex min-h-11 items-center text-sm"
          >
            Event details
          </Link>
        </div>
      </div>
    </article>
  );
}
