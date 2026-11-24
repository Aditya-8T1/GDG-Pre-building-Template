"use client";

import { useRef } from "react";
import Link from "next/link";
import { easeOut, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { upcomingEvents } from "@/data/events";
import { verticals, type Tone, type Vertical } from "@/data/verticals";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { useNow } from "@/lib/useNow";
import { Tile } from "./Tile";

// The idea of the whole site, shown once in motion: "many parts, one community".
// The eight vertical tiles start scattered and out of line. As you scroll the
// section into view they travel to their places and line up; scroll back up and
// they drift apart again. The animation is tied to the scroll position, so the
// reader is the one driving it.

const tones: Exclude<Tone, "neutral">[] = ["blue", "red", "yellow", "green"];

// Where each tile starts, relative to its final place.
// x is in "vw" (so it shrinks on phones), y is in px, turn is in degrees.
const scatter = [
  { x: -14, y: -70, turn: -150, scale: 0.6 },
  { x: 9, y: 110, turn: 120, scale: 1.25 },
  { x: -6, y: 150, turn: -90, scale: 0.75 },
  { x: 16, y: -40, turn: 200, scale: 1.2 },
  { x: -18, y: 60, turn: 140, scale: 1.3 },
  { x: 7, y: -110, turn: -200, scale: 0.7 },
  { x: -9, y: -130, turn: 100, scale: 1.15 },
  { x: 15, y: 90, turn: -120, scale: 0.65 },
];

export function VerticalsAssembly() {
  const section = useRef<HTMLElement>(null);
  const now = useNow();
  const upcoming = upcomingEvents(now);

  // 0 when the top of the section enters the bottom of the screen,
  // 1 when the middle of the section reaches the middle of the screen.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start 95%", "center 55%"] });

  return (
    <section ref={section} aria-labelledby="verticals-heading" className="container-page mt-20 sm:mt-28">
      <div className="max-w-2xl">
        <h2 id="verticals-heading" className="h-display">
          Eight verticals, eight shapes
        </h2>
        <p className="mt-4 text-lg text-muted">
          Every vertical has its own shape. You will find it on each event that team runs, so one look tells
          you who is behind it.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-14">
        {verticals.map((vertical, i) => (
          <Piece
            key={vertical.id}
            vertical={vertical}
            index={i}
            progress={scrollYProgress}
            upcoming={upcoming.filter((e) => e.vertical === vertical.id).length}
          />
        ))}
      </ul>
    </section>
  );
}

type PieceProps = { vertical: Vertical; index: number; progress: MotionValue<number>; upcoming: number };

function Piece({ vertical, index, progress, upcoming }: PieceProps) {
  const calm = useCalmMotion();
  const from = scatter[index];

  // Each tile sets off slightly after the one before it.
  const start = index * 0.04;
  const end = 0.66 + index * 0.04;
  const travel = useTransform(progress, [start, end], [0, 1], { ease: easeOut });

  const x = useTransform(travel, [0, 1], [`${from.x}vw`, "0vw"]);
  const y = useTransform(travel, [0, 1], [from.y, 0]);
  const rotate = useTransform(travel, [0, 1], [from.turn, 0]);
  const scale = useTransform(travel, [0, 1], [from.scale, 1]);
  const tileOpacity = useTransform(travel, [0, 0.35], [0, 1]);
  // The name fades in once its tile has almost landed.
  const textOpacity = useTransform(progress, [end - 0.12, end + 0.04], [0, 1]);

  return (
    <li>
      <Link href={`/events?vertical=${vertical.id}`} className="group block rounded-tile">
        {/* With reduced motion these are plain elements, so nothing moves. */}
        <Moving calm={calm} className="block w-fit" style={{ x, y, rotate, scale, opacity: tileOpacity }}>
          <Tile
            tone={tones[index % 4]}
            shape={vertical.shape}
            size={84}
            className="size-16 transition-[rotate] duration-500 ease-out group-hover:rotate-90 sm:size-[84px]"
          />
        </Moving>
        <Moving calm={calm} className="mt-4 block" style={{ opacity: textOpacity }}>
          <span className="h-card block text-lg leading-tight sm:text-xl">{vertical.name}</span>
          <span className="mt-1 block text-sm text-muted">{vertical.blurb}</span>
          <span className="mt-2 block text-sm font-semibold underline decoration-line decoration-2 underline-offset-4 group-hover:decoration-current">
            {upcoming === 0 ? "See past events" : upcoming === 1 ? "1 upcoming event" : `${upcoming} upcoming events`}
          </span>
        </Moving>
      </Link>
    </li>
  );
}

type MovingProps = {
  calm: boolean;
  className: string;
  style: React.ComponentProps<typeof motion.span>["style"];
  children: React.ReactNode;
};

function Moving({ calm, className, style, children }: MovingProps) {
  if (calm) return <span className={className}>{children}</span>;
  return (
    <motion.span className={className} style={style}>
      {children}
    </motion.span>
  );
}
