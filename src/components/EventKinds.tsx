"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { upcomingEvents } from "@/data/events";
import { eventTypes, getVertical, toneSoft, toneText } from "@/data/verticals";
import { dayOfMonth, shortMonth } from "@/lib/dates";
import { useNow } from "@/lib/useNow";
import { Tile } from "./Tile";

// One panel per event type, each in its own colour.
// Every panel shows the next upcoming event of that type, so it carries real
// information instead of a generic description card.
export function EventKinds() {
  const now = useNow();
  const upcoming = upcomingEvents(now);

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {eventTypes.map((type, i) => {
        const next = upcoming.find((e) => e.type === type.id);
        return (
          <li key={type.id} className="reveal" style={{ "--i": i } as React.CSSProperties}>
            <Link
              href={`/events?type=${type.id}`}
              className={`group relative flex h-full min-h-64 flex-col overflow-hidden rounded-card p-5 transition-transform duration-500 ease-out hover:-translate-y-1.5 ${toneSoft[type.tone]}`}
            >
              {/* A large tile, tilted and cropped by the corner of the panel */}
              {/* "scroll-turn" rotates the tile as the panel scrolls past (CSS).
                  The hover classes add a swing on top of that. */}
              <Tile
                tone={type.tone}
                size={132}
                className={`scroll-turn absolute -top-9 -right-9 transition-[rotate,scale] duration-500 ease-out group-hover:scale-125 ${
                  i % 2 === 0 ? "group-hover:rotate-45" : "group-hover:-rotate-45"
                }`}
              />

              <span className={`mt-16 text-2xl font-extrabold tracking-tight ${toneText[type.tone]}`}>
                {type.plural}
              </span>
              <span className="mt-1 text-sm">{type.blurb}</span>

              {/* Next event of this type */}
              <span className="mt-auto flex items-center gap-3 pt-5">
                {next ? (
                  <>
                    <Tile tone={type.tone} shape={getVertical(next.vertical).shape} size={36} />
                    <span className="min-w-0 flex-1 text-sm">
                      <span className="block text-muted">
                        Next · {dayOfMonth(next.start)} {shortMonth(next.start)}
                      </span>
                      <span className="block leading-snug font-bold">{next.title}</span>
                    </span>
                  </>
                ) : (
                  <span className="flex-1 text-sm text-muted">Nothing scheduled yet</span>
                )}
                <ArrowUpRight
                  className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </span>
              <span className="sr-only">See all {type.plural.toLowerCase()}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
