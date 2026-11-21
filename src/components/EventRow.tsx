import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { GdgEvent } from "@/data/events";
import { getEventType, getVertical } from "@/data/verticals";
import { dayOfMonth, shortMonth, time } from "@/lib/dates";
import { Tile } from "./Tile";

// Hover tint per event colour. Written out in full so Tailwind can find the classes.
const hoverSoft = {
  blue: "hover:bg-blue-soft",
  red: "hover:bg-red-soft",
  yellow: "hover:bg-yellow-soft",
  green: "hover:bg-green-soft",
} as const;

// One line in an events list: tile, date, title, vertical, arrow.
// The whole row is a single link, which is easier to tap and to tab through.
export function EventRow({ event, past = false }: { event: GdgEvent; past?: boolean }) {
  const type = getEventType(event.type);
  const vertical = getVertical(event.vertical);

  return (
    <li className="border-t border-line first:border-t-0">
      <Link
        href={`/events/${event.slug}`}
        className={`group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 px-4 py-3.5 transition-colors sm:grid-cols-[auto_4.5rem_1fr_auto_auto] sm:px-5 ${hoverSoft[type.tone]}`}
      >
        <Tile
          tone={type.tone}
          shape={vertical.shape}
          size={44}
          className="transition-transform duration-200 group-hover:scale-110"
        />

        <p className="hidden sm:block">
          <span className="text-lg font-extrabold tabular-nums">{dayOfMonth(event.start)}</span>{" "}
          <span className="text-sm text-muted">{shortMonth(event.start)}</span>
        </p>

        <div className="min-w-0">
          <p className="text-[15px] leading-snug font-bold sm:text-base">{event.title}</p>
          <p className="truncate text-sm text-muted">
            <span className="sm:hidden">
              {dayOfMonth(event.start)} {shortMonth(event.start)} ·{" "}
            </span>
            {type.name} · {past ? "Recap available" : time(event.start)} · {event.venue}
          </p>
        </div>

        <span className="tag hidden sm:inline-flex">{vertical.name}</span>

        <ArrowUpRight
          className="size-5 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
          aria-hidden
        />
      </Link>
    </li>
  );
}
