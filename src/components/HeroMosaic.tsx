"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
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
// It behaves like a puzzle:
//   1. Opening: the grid starts scrambled, the tiles pop in, then it solves itself.
//   2. Idle:    every few seconds a whole row or column slides one step, like one
//               face of a Rubik's cube. The tile pushed off one end returns at the other.
//               Now and then a single tile turns in 90 degree clicks instead.
//   3. Scroll:  on desktop, the tiles drift apart as you scroll past the hero.

const COLUMNS = 4;
const ROWS = 3;
const TOTAL = COLUMNS * ROWS;

// Events claim slots in this order, which spreads the colours across the grid.
const SLOT_ORDER = [0, 5, 10, 3, 8, 2, 7, 11];

const INTRO_DELAY_MS = 1900; // let the tiles pop in before solving
const SOLVE_STEP_MS = 520;
const IDLE_STEP_MS = 3400;
const SPIN_CLICK_MS = 520;

type Move = { axis: "row" | "col"; index: number; dir: 1 | -1 };

// "order[slot] = cell" says which cell sits in which slot.
// Sliding a row moves each of its cells one slot along. The cell at the end
// wraps around to the start, and we report it so it can fade out and back in.
function slide(order: number[], move: Move): { order: number[]; wrapped: number } {
  const next = [...order];
  const length = move.axis === "row" ? COLUMNS : ROWS;
  const slotAt = (step: number) => (move.axis === "row" ? move.index * COLUMNS + step : step * COLUMNS + move.index);
  for (let step = 0; step < length; step++) {
    const to = (step + move.dir + length) % length;
    next[slotAt(to)] = order[slotAt(step)];
  }
  const wrapped = order[slotAt(move.dir === 1 ? length - 1 : 0)];
  return { order: next, wrapped };
}

const reverse = (move: Move): Move => ({ ...move, dir: move.dir === 1 ? -1 : 1 });

// The opening scramble: a fixed list of moves applied to the solved grid.
// It is fixed, not random, so the server and the browser draw the same first frame.
const SCRAMBLE: Move[] = [
  { axis: "row", index: 0, dir: 1 },
  { axis: "col", index: 2, dir: 1 },
  { axis: "row", index: 2, dir: -1 },
  { axis: "col", index: 0, dir: -1 },
  { axis: "row", index: 1, dir: 1 },
];
const SOLVED = Array.from({ length: TOTAL }, (_, i) => i);
const SCRAMBLED = SCRAMBLE.reduce((order, move) => slide(order, move).order, SOLVED);
// To solve it, play the same moves backwards, in reverse order.
const SOLUTION = [...SCRAMBLE].reverse().map(reverse);

type Cell = {
  key: string;
  href: string;
  title: string;
  detail: string;
  event?: GdgEvent;
  tone: Tone;
  shape: Shape;
};

type Grid = {
  order: number[];
  generation: number[]; // bumped when a cell wraps, so React treats it as a new element
  turns: number[]; // quarter turns per cell
  direction: { x: number; y: number }; // which way the last slide went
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

  const [grid, setGrid] = useState<Grid>({
    order: SCRAMBLED,
    generation: SOLVED.map(() => 0),
    turns: SOLVED.map(() => 0),
    direction: { x: 1, y: 0 },
  });
  const [phase, setPhase] = useState<"intro" | "solving" | "idle">("intro");

  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const busy = useRef(false); // true while the pointer or keyboard focus is on the mosaic

  const play = (move: Move) =>
    setGrid((g) => {
      const { order, wrapped } = slide(g.order, move);
      const generation = [...g.generation];
      generation[wrapped] += 1;
      return {
        ...g,
        order,
        generation,
        direction: move.axis === "row" ? { x: move.dir, y: 0 } : { x: 0, y: move.dir },
      };
    });

  const turn = (cell: number) =>
    setGrid((g) => {
      const turns = [...g.turns];
      turns[cell] += 1;
      return { ...g, turns };
    });

  // Opening: wait for the pop-in, then solve the puzzle one move at a time.
  // With reduced motion the grid simply stays as it is.
  useEffect(() => {
    if (reduced) return;
    const timers = SOLUTION.map((move, i) =>
      window.setTimeout(() => {
        setPhase("solving");
        play(move);
      }, INTRO_DELAY_MS + i * SOLVE_STEP_MS),
    );
    timers.push(window.setTimeout(() => setPhase("idle"), INTRO_DELAY_MS + SOLUTION.length * SOLVE_STEP_MS + 400));
    return () => timers.forEach(window.clearTimeout);
  }, [reduced]);

  // Idle: one move every few seconds. It stops when the mosaic is off screen,
  // the tab is hidden, someone is using it, or reduced motion is on.
  useEffect(() => {
    if (phase !== "idle" || !inView || reduced) return;
    const pending: number[] = [];
    const id = window.setInterval(() => {
      if (busy.current || document.hidden) return;
      if (Math.random() < 0.3) {
        // A single tile turns: two clicks, a pause, two more, ending upright again.
        const cell = Math.floor(Math.random() * TOTAL);
        [0, 1, 3, 4].forEach((beat) => pending.push(window.setTimeout(() => turn(cell), beat * SPIN_CLICK_MS)));
      } else {
        const axis = Math.random() < 0.5 ? "row" : "col";
        play({
          axis,
          index: Math.floor(Math.random() * (axis === "row" ? ROWS : COLUMNS)),
          dir: Math.random() < 0.5 ? 1 : -1,
        });
      }
    }, IDLE_STEP_MS);
    return () => {
      window.clearInterval(id);
      pending.forEach(window.clearTimeout);
    };
  }, [phase, inView, reduced]);

  // Scroll drift: 0 at the top of the page, 1 after 600px of scrolling.
  const desktop = useMediaQuery(DESKTOP_POINTER);
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, [0, 600], [0, 1], { clamp: true });
  const drift = desktop && !reduced;

  // Slides are quicker while solving, slow and soft once idle.
  const spring =
    phase === "idle"
      ? { type: "spring" as const, stiffness: 110, damping: 19 }
      : { type: "spring" as const, stiffness: 210, damping: 24 };

  return (
    <ul
      ref={ref}
      aria-label="Upcoming events and verticals"
      className="relative grid grid-cols-4 gap-2 sm:gap-2.5"
      onPointerEnter={() => (busy.current = true)}
      onPointerLeave={() => (busy.current = false)}
      onFocus={() => (busy.current = true)}
      onBlur={() => (busy.current = false)}
    >
      {/* AnimatePresence lets a tile that leaves the grid fade out before it is removed.
          "custom" passes the slide direction to the leaving and arriving tile. */}
      <AnimatePresence mode="popLayout" initial={false} custom={grid.direction}>
        {grid.order.map((cellIndex, slot) => {
          const cell = cells[cellIndex];
          const column = slot % COLUMNS;
          // Keep the label inside the mosaic on the outer columns.
          const align = column === 0 ? "left-0" : column === 3 ? "right-0" : "left-1/2 -translate-x-1/2";
          return (
            <motion.li
              key={`${cell.key}-${grid.generation[cellIndex]}`}
              layout // animates the tile from its old slot to its new one
              custom={grid.direction}
              variants={wrapVariants}
              initial="arrive"
              animate="rest"
              exit="leave"
              transition={{ duration: 0.45, layout: spring }}
              className="group relative hover:z-10 focus-within:z-10"
            >
              <DriftLayer slot={slot} progress={progress} enabled={drift}>
                <motion.div
                  animate={{ rotate: grid.turns[cellIndex] * 90 }}
                  transition={{ type: "spring", stiffness: 170, damping: 15 }}
                >
                  <Link
                    href={cell.href}
                    aria-label={`${cell.title}. ${cell.detail}`}
                    style={{ "--i": slot } as React.CSSProperties}
                    className={`block rounded-tile transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 ${
                      phase === "intro" ? "enter-pop" : ""
                    }`}
                  >
                    {cell.event ? (
                      <EventTile event={cell.event} size={58} className="h-auto w-full" />
                    ) : (
                      <Tile tone={cell.tone} shape={cell.shape} size={58} className="h-auto w-full" />
                    )}
                  </Link>
                </motion.div>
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
      </AnimatePresence>
    </ul>
  );
}

// How the wrapping tile leaves and comes back: it carries on in the direction of
// the slide while fading out, then fades in from the opposite side.
const wrapVariants = {
  arrive: (d: Grid["direction"]) => ({ opacity: 0, x: `${-d.x * 70}%`, y: `${-d.y * 70}%`, scale: 0.8 }),
  rest: { opacity: 1, x: "0%", y: "0%", scale: 1 },
  leave: (d: Grid["direction"]) => ({ opacity: 0, x: `${d.x * 70}%`, y: `${d.y * 70}%`, scale: 0.8 }),
};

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
  const lean = ((slot * 7) % 5) - 2; // a small fixed rotation per slot, -2 to 2

  const x = useTransform(progress, [0, 1], [0, dx]);
  const y = useTransform(progress, [0, 1], [0, dy]);
  const rotate = useTransform(progress, [0, 1], [0, lean * 4]);

  if (!enabled) return <div>{children}</div>;
  return <motion.div style={{ x, y, rotate }}>{children}</motion.div>;
}
