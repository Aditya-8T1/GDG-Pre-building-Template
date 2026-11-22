"use client";

import Link from "next/link";
import { isLive, upcomingEvents } from "@/data/events";
import { useNow } from "@/lib/useNow";

// The small status line above the headline. It reads the next event from the
// data, so it never goes stale: it changes by itself as events start and pass.
export function HeroChip() {
  const now = useNow();
  const next = upcomingEvents(now)[0];

  if (!next) {
    return (
      <p className="enter tag text-fg">
        <span className="size-2 rounded-full bg-shape" aria-hidden />
        New events are announced soon
      </p>
    );
  }

  return (
    <p className="enter">
      <Link href={`/events/${next.slug}`} className="tag text-fg transition-colors hover:border-fg">
        <span className="size-2 rounded-full bg-g-green" aria-hidden />
        {isLive(next, now) ? `Happening now: ${next.title}` : `Registrations open for ${next.title}`}
      </Link>
    </p>
  );
}
