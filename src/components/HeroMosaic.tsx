"use client";

import Link from "next/link";
import { upcomingEvents } from "@/data/events";
import { getEventType, getVertical, verticals } from "@/data/verticals";
import { dayOfMonth, shortMonth } from "@/lib/dates";
import { useNow } from "@/lib/useNow";
import { Tile } from "./Tile";

// The hero mosaic is a live picture of the chapter, not decoration:
//   a coloured tile = an upcoming event (click to open it)
//   a grey tile     = a vertical (click to browse its events)
// The grid has 12 slots. Events claim slots in this order, which spreads
// the colours across the grid. Whatever is left over becomes grey verticals.
const SLOT_ORDER = [0, 5, 10, 3, 8, 2, 7, 11];
const TOTAL = 12;

export function HeroMosaic() {
  const now = useNow();
  const upcoming = upcomingEvents(now).slice(0, SLOT_ORDER.length);
  const colouredSlots = SLOT_ORDER.slice(0, upcoming.length).sort((a, b) => a - b);

  let eventIndex = 0;
  let verticalIndex = 0;

  const cells = Array.from({ length: TOTAL }, (_, i) => {
    const event = colouredSlots.includes(i) ? upcoming[eventIndex++] : undefined;
    if (event) {
      const type = getEventType(event.type);
      const vertical = getVertical(event.vertical);
      return {
        key: event.slug,
        href: `/events/${event.slug}`,
        tone: type.tone,
        shape: vertical.shape,
        title: event.title,
        detail: `${type.name} · ${vertical.name} · ${dayOfMonth(event.start)} ${shortMonth(event.start)}`,
      };
    }
    const vertical = verticals[verticalIndex++ % verticals.length];
    return {
      key: `v-${i}`,
      href: `/events?vertical=${vertical.id}`,
      tone: "neutral" as const,
      shape: vertical.shape,
      title: vertical.name,
      detail: "Browse this vertical",
    };
  });

  return (
    <ul aria-label="Upcoming events and verticals" className="grid grid-cols-4 gap-2 sm:gap-2.5">
      {cells.map((cell, i) => {
        const column = i % 4;
        // Keep the label inside the mosaic on the outer columns.
        const align = column === 0 ? "left-0" : column === 3 ? "right-0" : "left-1/2 -translate-x-1/2";
        return (
          <li key={cell.key} className="group relative">
            <Link
              href={cell.href}
              aria-label={`${cell.title}. ${cell.detail}`}
              className="block rounded-tile transition-transform duration-200 hover:-translate-y-1 focus-visible:-translate-y-1"
            >
              <Tile tone={cell.tone} shape={cell.shape} size={58} className="h-auto w-full" />
            </Link>
            {/* Label shown on hover and keyboard focus */}
            <span
              aria-hidden
              className={`pointer-events-none absolute bottom-full z-10 mb-2 hidden w-max max-w-[13rem] rounded-tile bg-fg px-3 py-2 text-xs text-bg shadow-lg group-focus-within:block group-hover:block ${align}`}
            >
              <span className="block font-bold">{cell.title}</span>
              <span className="block opacity-80">{cell.detail}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
