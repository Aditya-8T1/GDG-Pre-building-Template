"use client";

import { useState } from "react";
import { groups, team, type Member } from "@/data/team";
import { getVertical, toneSoft, toneText, verticals, type VerticalId } from "@/data/verticals";
import { Avatar } from "./Avatar";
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

// Initials stand in for a photo. The small tile is the person's vertical.
function Portrait({ member, size }: { member: Member; size: number }) {
  const badge = Math.round(size * 0.4);
  return (
    <span className="relative inline-block shrink-0 self-start transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
      <Avatar name={member.name} tone={member.tone} size={size} />
      <Tile
        shape={getVertical(member.vertical).shape}
        size={badge}
        className="absolute -right-2 -bottom-2 rounded-lg ring-[3px] ring-card"
      />
    </span>
  );
}

// Core team: a large tinted card with room for the bio.
function FeatureCard({ member }: { member: Member }) {
  return (
    <li className={`group card flex flex-col p-6 sm:p-7 ${toneSoft[member.tone]}`}>
      <Portrait member={member} size={88} />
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
    </li>
  );
}

// Vertical leads: a standard card.
function LeadCard({ member }: { member: Member }) {
  return (
    <li
      className={`group card flex flex-col p-5 transition-[transform,border-color] duration-200 hover:-translate-y-1 ${hoverBorder[member.tone]}`}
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
    </li>
  );
}

// Members: a compact row, so a long list stays quick to scan.
function MemberRow({ member }: { member: Member }) {
  return (
    <li className={`group card flex min-w-0 items-center gap-4 p-4 transition-colors ${hoverBorder[member.tone]}`}>
      <Portrait member={member} size={48} />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-extrabold tracking-tight">{member.name}</h3>
        <p className="truncate text-sm text-muted">
          {member.role} · {getVertical(member.vertical).name}
        </p>
        <p className="truncate text-sm">
          <span className="text-muted">Building </span>
          {member.building}
        </p>
      </div>
    </li>
  );
}

const layouts = {
  core: { Card: FeatureCard, grid: "grid gap-4 md:grid-cols-3" },
  leads: { Card: LeadCard, grid: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4" },
  members: { Card: MemberRow, grid: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3" },
} as const;

// The Team page body: a vertical filter, then people grouped by role.
// Each group has its own card style, so the page has a clear order of importance.
export function TeamExplorer() {
  const [vertical, setVertical] = useState<VerticalId | "all">("all");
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
            <h2 id={`group-${group.id}`} className="h-section">
              {group.title}
            </h2>
            <p className="mt-1 text-muted">{group.note}</p>
            <ul className={`mt-5 ${grid}`}>
              {members.map((m) => (
                <Card key={m.name} member={m} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
