"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pastEvents, upcomingEvents } from "@/data/events";
import { eventTypes, getEventType, getVertical, toneBorder, toneText } from "@/data/verticals";
import { longDate, time } from "@/lib/dates";
import { useNow } from "@/lib/useNow";
import { Countdown } from "./Countdown";
import { EventRow } from "./EventRow";
import { Tile } from "./Tile";
import { TilePattern } from "./TilePattern";

// Home page sections that depend on today's date:
// the next event, the latest recap, and the short upcoming list.
export function HomeEvents() {
  const now = useNow();
  const upcoming = upcomingEvents(now);
  const next = upcoming[0];
  const more = upcoming.slice(1, 4);
  const recap = pastEvents(now).find((e) => e.recap);

  return (
    <>
      <section aria-labelledby="next-heading" className="container-page grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        {/* Next event */}
        {next ? (
          <NextEventCard slug={next.slug} />
        ) : (
          <div className="card p-6">
            <h2 id="next-heading" className="h-section">
              Nothing on the calendar yet
            </h2>
            <p className="mt-2 text-muted">New events are announced on our community channels first.</p>
          </div>
        )}

        {/* Latest recap */}
        {recap?.recap ? (
          <article className="card overflow-hidden bg-green-soft">
            <div className="p-4 pb-0">
              <TilePattern tone="green" shape={getVertical(recap.vertical).shape} cells={12} />
            </div>
            <div className="p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-green-t">
                <Tile tone="green" shape={getVertical(recap.vertical).shape} size={24} />
                Latest recap · {recap.title}
              </p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight">{recap.recap.headline}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{recap.recap.body}</p>
              <Link
                href={`/events/${recap.slug}`}
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-green-t underline-offset-4 hover:underline"
              >
                Read the recap <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </article>
        ) : null}
      </section>

      {/* Upcoming list on a tinted band */}
      <section aria-labelledby="upcoming-heading" className="mt-10 bg-blue-soft py-12">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="upcoming-heading" className="h-section">
              Upcoming events
            </h2>
            <Link href="/events" className="text-link inline-flex min-h-11 items-center gap-1.5 text-sm">
              All events <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          {/* Shortcuts into the Events page, already filtered */}
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Browse by event type">
            {eventTypes.map((t) => (
              <li key={t.id}>
                <Link
                  href={`/events?type=${t.id}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-tile border border-line bg-bg px-3 text-sm font-medium hover:border-fg"
                >
                  <Tile tone={t.tone} size={16} />
                  {t.plural}
                </Link>
              </li>
            ))}
          </ul>

          {more.length > 0 ? (
            <ul className="card mt-4 overflow-hidden">
              {more.map((e) => (
                <EventRow key={e.slug} event={e} />
              ))}
            </ul>
          ) : (
            <p className="card mt-4 p-5 text-muted">More events will be announced soon.</p>
          )}
        </div>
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
    <article className={`card flex flex-col justify-between gap-6 border-2 p-5 sm:p-7 ${toneBorder[type.tone]}`}>
      <div>
        <p className={`flex items-center gap-2 text-sm font-semibold ${toneText[type.tone]}`}>
          <Tile tone={type.tone} shape={vertical.shape} size={24} />
          Next event · {type.name} · {vertical.name}
        </p>
        <h2 id="next-heading" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {event.title}
        </h2>
        <p className="mt-2 text-muted">
          {longDate(event.start)}, {time(event.start)} · {event.venue}
        </p>
        <p className="mt-2 max-w-md">{event.summary}</p>
      </div>

      <Countdown target={event.start} accentClass={toneText[type.tone]} />

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <a href={event.registerUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
          Register
          <span className="sr-only"> for {event.title} (opens in a new tab)</span>
        </a>
        <Link href={`/events/${event.slug}`} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">
          Event details <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
