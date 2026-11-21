"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { upcomingEvents, type GdgEvent } from "@/data/events";
import { getEventType, getVertical, verticals, type Shape, type Tone } from "@/data/verticals";
import { dayOfMonth, shortMonth } from "@/lib/dates";
import { DESKTOP_POINTER, useMediaQuery } from "@/lib/useMediaQuery";
import { useNow } from "@/lib/useNow";
import { EventTile } from "./EventTile";
import { Tile } from "./Tile";

// The hero mosaic is a live picture of the chapter, not decoration:
//   a coloured tile = an upcoming event (click to open it)
//   a grey tile     = a vertical (click to browse its events)
//
// Motion in here, in three layers:
//   1. Load-in:  each tile pops in, one after another (plain CSS, class "enter-pop").
//   2. Idle:     every few seconds two tiles trade places.
//   3. Scroll:   on desktop, the tiles drift apart as you scroll past the hero.

// The grid has 12 slots. Events claim slots in this order, which spreads
// the colours across the grid. Whatever is left over becomes grey verticals.
const SLOT_ORDER = [0, 5, 10, 3, 8, 2, 7, 11];
const TOTAL = 12;
const COLUMNS = 4;
const SWAP_EVERY_MS = 2800;

type Cell = {
  key: string;
  href: string;
  title: string;
  detail: string;
  event?: GdgEvent;
  tone: Tone;
  shape: Shape;
};

export function HeroMosaic() {
  const now = useNow();
  const upcoming = upcomingEvents(now).slice(0, SLOT_ORDER.length);
  const colouredSlots = SLOT_ORDER.slice(0, upcoming.length).sort((a, b) => a - b);

  let eventIndex = 0;
  let verticalIndex = 0;
  const cells: Cell[] = Array.from({ length: TOTAL }, (_, i) => {
    const event = colouredSlots.includes(i) ? upcoming[eventIndex++] : undefined;
    if (event) {
      const type = getEventType(event.type);
      const vertical = getVertical(event.vertical);
      return {
        key: event.slug,
        href: `/events/${event.slug}`,
        title: event.title,
        detail: `${type.name} · ${vertical.name} · ${dayOfMonth(event.start)} ${shortMonth(event.start)}`,
        event,
        tone: type.tone,
        shape: vertical.shape,
      };
    }
    const vertical = verticals[verticalIndex++ % verticals.length];
    return {
      key: `v-${i}`,
      href: `/events?vertical=${vertical.id}`,
      title: vertical.name,
      detail: "Browse this vertical",
      tone: "neutral",
      shape: vertical.shape,
    };
  });

  // "order" says which cell sits in which slot. Swapping two numbers in it moves two tiles.
  const [order, setOrder] = useState(() => cells.map((_, i) => i));

  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const busy = useRef(false); // true while the pointer or keyboard focus is on the mosaic

  // Idle swaps. They stop when the mosaic is off screen, the tab is hidden,
  // someone is interacting with it, or reduced motion is on.
  useEffect(() => {
    if (!inView || reduced) return;
    const id = window.setInterval(() => {
      if (busy.current || document.hidden) return;
      setOrder((current) => {
        const a = Math.floor(Math.random() * TOTAL);
        let b = Math.floor(Math.random() * (TOTAL - 1));
        if (b >= a) b += 1; // make sure b is a different slot from a
        const next = [...current];
        [next[a], next[b]] = [next[b], next[a]];
        return next;
      });
    }, SWAP_EVERY_MS);
    return () => window.clearInterval(id);
  }, [inView, reduced]);

  // Scroll drift: 0 at the top of the page, 1 after 600px of scrolling.
  const desktop = useMediaQuery(DESKTOP_POINTER);
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, [0, 600], [0, 1], { clamp: true });
  const drift = desktop && !reduced;

  return (
    <ul
      ref={ref}
      aria-label="Upcoming events and verticals"
      className="grid grid-cols-4 gap-2 sm:gap-2.5"
      onPointerEnter={() => (busy.current = true)}
      onPointerLeave={() => (busy.current = false)}
      onFocus={() => (busy.current = true)}
      onBlur={() => (busy.current = false)}
    >
      {order.map((cellIndex, slot) => {
        const cell = cells[cellIndex];
        const column = slot % COLUMNS;
        // Keep the label inside the mosaic on the outer columns.
        const align = column === 0 ? "left-0" : column === 3 ? "right-0" : "left-1/2 -translate-x-1/2";
        return (
          // "layout" animates the tile from its old slot to its new one after a swap.
          <motion.li
            key={cell.key}
            layout
            transition={{ layout: { type: "spring", stiffness: 260, damping: 26 } }}
            className="group relative hover:z-10 focus-within:z-10"
          >
            <DriftLayer slot={slot} progress={progress} enabled={drift}>
              <Link
                href={cell.href}
                aria-label={`${cell.title}. ${cell.detail}`}
                style={{ "--i": cellIndex } as React.CSSProperties}
                className="enter-pop block rounded-tile transition-transform duration-200 hover:-translate-y-1 focus-visible:-translate-y-1"
              >
                {cell.event ? (
                  <EventTile event={cell.event} size={58} className="h-auto w-full" />
                ) : (
                  <Tile tone={cell.tone} shape={cell.shape} size={58} className="h-auto w-full" />
                )}
              </Link>
            </DriftLayer>
            {/* Label shown on hover and keyboard focus */}
            <span
              aria-hidden
              className={`pointer-events-none absolute bottom-full z-10 mb-2 hidden w-max max-w-[13rem] rounded-tile bg-fg px-3 py-2 text-xs text-bg shadow-lg group-focus-within:block group-hover:block ${align}`}
            >
              <span className="block font-bold">{cell.title}</span>
              <span className="block opacity-80">{cell.detail}</span>
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}

// Moves one tile outward from the centre of the grid as the page scrolls.
// useTransform maps the scroll progress straight to a transform, so nothing
// re-renders while scrolling.
function DriftLayer({
  slot,
  progress,
  enabled,
  children,
}: {
  slot: number;
  progress: MotionValue<number>;
  enabled: boolean;
  children: React.ReactNode;
}) {
  const column = slot % COLUMNS;
  const row = Math.floor(slot / COLUMNS);
  const dx = (column - 1.5) * 22; // tiles left of centre go left, right of centre go right
  const dy = (row - 1) * 22 - 14;
  const turn = ((slot * 7) % 5) - 2; // a small fixed rotation per slot, -2 to 2

  const x = useTransform(progress, [0, 1], [0, dx]);
  const y = useTransform(progress, [0, 1], [0, dy]);
  const rotate = useTransform(progress, [0, 1], [0, turn * 4]);

  if (!enabled) return <div>{children}</div>;
  return <motion.div style={{ x, y, rotate }}>{children}</motion.div>;
}
