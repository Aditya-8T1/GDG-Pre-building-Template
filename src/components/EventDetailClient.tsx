"use client";

import { events, isPast, type GdgEvent } from "@/data/events";
import { getEventType, toneText } from "@/data/verticals";
import { CalendarPlus } from "lucide-react";
import { downloadCalendarFile } from "@/lib/calendar";
import { useNow } from "@/lib/useNow";
import { Countdown } from "./Countdown";
import { EventRow, eventRowItemClass } from "./EventRow";

// The parts of the event page that depend on today's date.

/** Register button and countdown for upcoming events, or an "ended" note for past ones. */
export function EventAction({ event }: { event: GdgEvent }) {
  const now = useNow();
  const tone = getEventType(event.type).tone;

  if (isPast(event, now)) {
    return (
      <p className="rounded-tile border border-line bg-tile px-4 py-3 text-sm">
        <span className="font-semibold">This event has ended.</span>{" "}
        <span className="text-muted">{event.recap ? "Read the recap below." : "A recap is on its way."}</span>
      </p>
    );
  }

  return (
    <div data-print="hide" className="flex flex-col gap-5">
      <Countdown target={event.start} accentClass={toneText[tone]} />
      <div>
        <div className="flex flex-wrap gap-2">
          <a href={event.registerUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
            Register for this event
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {/* Downloads a small calendar file that any calendar app can open */}
          <button type="button" onClick={() => downloadCalendarFile(event)} className="btn btn-outline">
            <CalendarPlus className="size-4" aria-hidden /> Add to calendar
          </button>
        </div>
        <p className="mt-2 text-sm text-muted">Free for all RVCE students. Registration opens in a new tab.</p>
      </div>
    </div>
  );
}

/** Up to three other events: same vertical or type first, upcoming before past. */
export function RelatedEvents({ event }: { event: GdgEvent }) {
  const now = useNow();

  const related = events
    .filter((e) => e.slug !== event.slug)
    .map((e) => ({
      e,
      past: isPast(e, now),
      score: (e.vertical === event.vertical ? 2 : 0) + (e.type === event.type ? 1 : 0),
    }))
    .sort((a, b) => Number(a.past) - Number(b.past) || b.score - a.score)
    .slice(0, 3);

  return (
    <ul className="card overflow-hidden">
      {related.map(({ e, past }) => (
        <li key={e.slug} className={eventRowItemClass}>
          <EventRow event={e} past={past} />
        </li>
      ))}
    </ul>
  );
}
