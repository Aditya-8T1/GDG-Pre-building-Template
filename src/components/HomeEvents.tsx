"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pastEvents, upcomingEvents } from "@/data/events";
import { getEventType, getVertical, toneBorder, toneText } from "@/data/verticals";
import { longDate, time } from "@/lib/dates";
import { useNow } from "@/lib/useNow";
import { Countdown } from "./Countdown";
import { Tile } from "./Tile";

// Home page sections that depend on today's date:
// the next event and the latest recap.
export function HomeEvents() {
  const now = useNow();
  const upcoming = upcomingEvents(now);
  const next = upcoming[0];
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
          <article className="enter card flex flex-col bg-green-soft p-5 sm:p-7" style={{ "--i": 9 } as React.CSSProperties}>
            <p className="flex items-center gap-2 text-sm font-semibold text-green-t">
              <Tile tone="green" shape={getVertical(recap.vertical).shape} size={24} />
              Latest recap · {recap.title}
            </p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{recap.recap.headline}</h2>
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
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-green-t underline-offset-4 hover:underline"
              >
                Read the recap <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/events?view=memories"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
              >
                All memories <ArrowRight className="size-4" aria-hidden />
              </Link>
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
      className={`enter card flex flex-col justify-between gap-6 border-2 p-5 sm:p-7 ${toneBorder[type.tone]}`}
      style={{ "--i": 8 } as React.CSSProperties}
    >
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
