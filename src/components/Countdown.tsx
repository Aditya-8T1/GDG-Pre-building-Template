"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSecondTick } from "@/lib/useNow";
import { useShowKey } from "@/lib/useShowKey";

const pad = (n: number) => String(n).padStart(2, "0");

// One number in the countdown. When the value changes, the old number tips
// backwards out of view and the new one tips forward into place, like a card on
// a departure board. The "key" tells Motion that a different number is a
// different element, which is what triggers the flip.
function FlipNumber({ value, className }: { value: string; className: string }) {
  const showKey = useShowKey(); // drops any half-flipped number when the page is shown again
  return (
    <span className={`relative block h-[1em] text-2xl leading-none font-extrabold tabular-nums sm:text-3xl ${className}`}>
      <AnimatePresence key={showKey} initial={false} mode="popLayout">
        <motion.span
          key={value}
          className="block"
          style={{ transformPerspective: 260 }}
          initial={{ rotateX: 90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: -90, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.3, 0.7, 0.2, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// Counts down to an event's start time.
// How it works: every second we read the clock, subtract it from the target,
// and split what is left into days, hours, minutes and seconds.
export function Countdown({ target, accentClass = "text-fg" }: { target: string; accentClass?: string }) {
  const nowSeconds = useSecondTick();

  let parts: [string, string][] = [
    ["--", "days"],
    ["--", "hours"],
    ["--", "mins"],
    ["--", "secs"],
  ];

  if (nowSeconds !== null) {
    const left = Math.max(0, Math.floor(new Date(target).getTime() / 1000) - nowSeconds);
    parts = [
      [pad(Math.floor(left / 86400)), "days"],
      [pad(Math.floor((left % 86400) / 3600)), "hours"],
      [pad(Math.floor((left % 3600) / 60)), "mins"],
      [pad(left % 60), "secs"],
    ];
  }

  // Once the start time has passed, the countdown gives way to a live badge.
  if (nowSeconds !== null && Math.floor(new Date(target).getTime() / 1000) <= nowSeconds) {
    return (
      <p className="inline-flex items-center gap-2.5 self-start rounded-tile border border-line bg-bg px-4 py-3 text-lg font-extrabold">
        <span className="size-2.5 rounded-full bg-g-green" aria-hidden />
        Happening now
      </p>
    );
  }

  return (
    <div role="timer" aria-label="Time until the event starts" className="flex gap-2">
      {parts.map(([value, unit], i) => (
        <div key={unit} className="min-w-[3.6rem] rounded-tile border border-line bg-bg px-3 py-2 text-center">
          <FlipNumber value={value} className={i === 3 ? accentClass : ""} />
          <span className="mt-1 block text-xs text-muted">{unit}</span>
        </div>
      ))}
    </div>
  );
}
