"use client";

import { useSecondTick } from "@/lib/useNow";

const pad = (n: number) => String(n).padStart(2, "0");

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
          <span
            className={`block text-2xl leading-none font-extrabold tabular-nums sm:text-3xl ${
              i === 3 ? accentClass : ""
            }`}
          >
            {value}
          </span>
          <span className="text-xs text-muted">{unit}</span>
        </div>
      ))}
    </div>
  );
}
