"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { groups, team, type Member } from "@/data/team";
import { getVertical, toneSoft, toneText, verticals, type VerticalId } from "@/data/verticals";
import { useShowKey } from "@/lib/useShowKey";
import { Avatar } from "./Avatar";
import { SectionHeading } from "./SectionHeading";
import { Tile } from "./Tile";

// Hover border per tone. Written out in full so Tailwind can find the classes.
const hoverBorder = {
  blue: "hover:border-g-blue",
  red: "hover:border-g-red",
  yellow: "hover:border-g-yellow",
  green: "hover:border-g-green",
} as const;

function ProfileLinks({ member }: { member: Member }) {
  return (
    <ul className="flex gap-4">
      {member.links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline"
          >
            {link.label} ↗
            <span className="sr-only">
              {" "}
              profile of {member.name} (opens in a new tab)
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

// Initials stand in for a photo. Hover or focus the card and the portrait flips
// over like a card to show the person's vertical tile on its back.
// How the flip works: the two faces sit back to back in 3D. Each face hides its
// own back side, so turning the pair half a circle swaps which one you see.
// The small badge sits on a solid backing in the card's own colour ("backing"),
// so the avatar behind it cannot show through the tile's rounded corners.
function Portrait({ member, size, backing = "bg-card" }: { member: Member; size: number; backing?: string }) {
  // Phones have no hover, so a tap on the portrait flips it as well.
  const [flipped, setFlipped] = useState(false);
  const badge = Math.round(size * 0.4);
  const shape = getVertical(member.vertical).shape;
  return (
    // The flip is a visual extra. The vertical is also written in text on every
    // card, so nothing is lost for keyboard and screen reader users.
    <span
      className="relative inline-block shrink-0 self-start perspective-[700px]"
      onClick={() => setFlipped(!flipped)}
    >
      <span
        className={`relative block transition-transform duration-700 ease-out transform-3d group-focus-within:rotate-y-180 group-hover:rotate-y-180 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        <Avatar name={member.name} tone={member.tone} size={size} className="backface-hidden" />
        <span aria-hidden className="absolute inset-0 rotate-y-180 backface-hidden">
          <Tile tone={member.tone} shape={shape} size={size} />
        </span>
      </span>
      <span className={`absolute -right-2.5 -bottom-2.5 flex rounded-[10px] p-[3px] ${backing}`}>
        <Tile shape={shape} size={badge} />
      </span>
    </span>
  );
}

// Core team: a large tinted card with room for the bio.
function FeatureCard({ member }: { member: Member }) {
  return (
    <div className={`group card flex h-full flex-col p-6 sm:p-7 ${toneSoft[member.tone]}`}>
      <Portrait member={member} size={88} backing={toneSoft[member.tone]} />
      <h3 className="mt-6 text-2xl leading-tight font-extrabold tracking-tight">{member.name}</h3>
      <p className={`font-semibold ${toneText[member.tone]}`}>{member.role}</p>
      <p className="mt-3">{member.bio}</p>
      <p className="mt-3 text-sm">
        <span className="text-muted">Currently building </span>
        {member.building}
      </p>
      <div className="mt-auto pt-3">
        <ProfileLinks member={member} />
      </div>
    </div>
  );
}

// Vertical leads: a standard card.
function LeadCard({ member }: { member: Member }) {
  return (
    <div
      className={`reveal group card flex h-full flex-col p-5 transition-[translate,border-color] duration-300 ease-out hover:-translate-y-1 ${hoverBorder[member.tone]}`}
    >
      <div className="flex items-start justify-between gap-3">
        <Portrait member={member} size={64} />
        <span className="tag">{getVertical(member.vertical).name}</span>
      </div>
      <h3 className="mt-4 text-lg leading-tight font-extrabold tracking-tight">{member.name}</h3>
      <p className={`text-sm font-semibold ${toneText[member.tone]}`}>{member.role}</p>
      <p className="mt-2 text-sm text-muted">{member.bio}</p>
      <p className="mt-3 rounded-lg bg-tile px-3 py-2 text-sm">
        <span className="text-muted">Currently building </span>
        {member.building}
      </p>
      <div className="mt-auto pt-3">
        <ProfileLinks member={member} />
      </div>
    </div>
  );
}

// Members: a compact card, so a long list stays quick to scan.
// Text wraps onto a second line when it needs to. Nothing is cut off.
function MemberRow({ member }: { member: Member }) {
  const vertical = getVertical(member.vertical);
  return (
    <div className={`reveal group card flex h-full min-w-0 items-start gap-4 p-4 transition-colors ${hoverBorder[member.tone]}`}>
      <Portrait member={member} size={48} />
      <div className="min-w-0 flex-1">
        <h3 className="leading-snug font-extrabold tracking-tight">{member.name}</h3>
        <p className="text-sm text-muted">
          {member.role} · <span aria-hidden>{vertical.short}</span>
          <span className="sr-only">{vertical.name}</span>
        </p>
        <p className="mt-1 text-sm">
          <span className="text-muted">Building </span>
          {member.building}
        </p>
        <ul className="mt-1 flex gap-4 text-xs font-semibold">
          {member.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-8 items-center underline-offset-4 hover:underline"
              >
                {link.label} ↗
                <span className="sr-only">
                  {" "}
                  profile of {member.name} (opens in a new tab)
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const groupTone = { core: "blue", leads: "red", members: "green" } as const;

const layouts = {
  core: { Card: FeatureCard, grid: "grid gap-4 md:grid-cols-3" },
  leads: { Card: LeadCard, grid: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4" },
  members: { Card: MemberRow, grid: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3" },
} as const;

// The Team page body: a vertical filter, then people grouped by role.
// Each group has its own card style, so the page has a clear order of importance.
export function TeamExplorer() {
  const [vertical, setVertical] = useState<VerticalId | "all">("all");
  const showKey = useShowKey(); // rebuilds the animated lists when the page is shown again
  const visible = team.filter((m) => vertical === "all" || m.vertical === vertical);

  const button = (active: boolean) =>
    `inline-flex min-h-10 items-center gap-2 rounded-tile border px-3 text-sm font-medium whitespace-nowrap transition-colors ${
      active ? "border-fg bg-fg text-bg" : "border-line bg-bg text-fg hover:border-fg"
    }`;

  return (
    <div>
      <p id="team-filter-label" className="text-sm font-semibold">
        Filter by vertical
      </p>
      <div role="group" aria-labelledby="team-filter-label" className="mt-2 flex flex-wrap gap-2">
        <button type="button" aria-pressed={vertical === "all"} onClick={() => setVertical("all")} className={button(vertical === "all")}>
          Everyone
        </button>
        {verticals.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={vertical === v.id}
            onClick={() => setVertical(vertical === v.id ? "all" : v.id)}
            className={button(vertical === v.id)}
          >
            <Tile shape={v.shape} size={20} />
            <span aria-hidden>{v.short}</span>
            <span className="sr-only">{v.name}</span>
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "person" : "people"}
      </p>

      {groups.map((group) => {
        const members = visible.filter((m) => m.group === group.id);
        if (members.length === 0) return null;
        const { Card, grid } = layouts[group.id];
        return (
          <section key={group.id} aria-labelledby={`group-${group.id}`} className="mt-12">
            <SectionHeading id={`group-${group.id}`} tone={groupTone[group.id]} shape="stripes">
              {group.title}
            </SectionHeading>
            <p className="mt-1 text-muted">{group.note}</p>
            {/* Filtering: people who no longer match fade out, the rest slide into place. */}
            <ul className={`relative mt-5 ${grid}`}>
              <AnimatePresence key={showKey} mode="popLayout" initial={false}>
                {members.map((m) => (
                  <motion.li
                    key={m.name}
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.4, layout: { type: "spring", stiffness: 200, damping: 27 } }}
                    className="min-w-0"
                  >
                    <Card member={m} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </section>
        );
      })}
    </div>
  );
}
