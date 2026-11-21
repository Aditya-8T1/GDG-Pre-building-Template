"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSecondTick } from "@/lib/useNow";

const pad = (n: number) => String(n).padStart(2, "0");

// One number in the countdown. When the value changes, the old number slides up
// and out while the new one slides in from below. The "key" tells Motion that a
// different number is a different element, which is what triggers the roll.
function RollingNumber({ value, className }: { value: string; className: string }) {
  return (
    <span className={`relative block h-[1em] overflow-hidden text-2xl leading-none font-extrabold tabular-nums sm:text-3xl ${className}`}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={value}
          className="block"
          initial={{ y: "70%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-70%", opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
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

  return (
    <div role="timer" aria-label="Time until the event starts" className="flex gap-2">
      {parts.map(([value, unit], i) => (
        <div key={unit} className="min-w-[3.6rem] rounded-tile border border-line bg-bg px-3 py-2 text-center">
          <RollingNumber value={value} className={i === 3 ? accentClass : ""} />
          <span className="mt-1 block text-xs text-muted">{unit}</span>
        </div>
      ))}
    </div>
  );
}
