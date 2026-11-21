"use client";

import { useState } from "react";
import { groups, team, type Member } from "@/data/team";
import { getVertical, toneText, verticals, type VerticalId } from "@/data/verticals";
import { Avatar } from "./Avatar";
import { Tile } from "./Tile";

// Hover border per tone. Written out in full so Tailwind can find the classes.
const hoverBorder = {
  blue: "hover:border-g-blue",
  red: "hover:border-g-red",
  yellow: "hover:border-g-yellow",
  green: "hover:border-g-green",
} as const;

function MemberCard({ member }: { member: Member }) {
  const vertical = getVertical(member.vertical);

  return (
    <li
      className={`group card flex flex-col p-5 transition-[transform,border-color] duration-200 hover:-translate-y-1 ${hoverBorder[member.tone]}`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Initials stand in for a photo. The small tile is the person's vertical. */}
        <span className="relative transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
          <Avatar name={member.name} tone={member.tone} size={64} />
          <Tile shape={vertical.shape} size={26} className="absolute -right-2 -bottom-2 rounded-lg ring-[3px] ring-card" />
        </span>
        <span className="tag">{vertical.name}</span>
      </div>

      <h3 className="mt-4 text-lg leading-tight font-extrabold tracking-tight">{member.name}</h3>
      <p className={`text-sm font-semibold ${toneText[member.tone]}`}>{member.role}</p>
      <p className="mt-2 text-sm text-muted">{member.bio}</p>

      <p className="mt-3 rounded-lg bg-tile px-3 py-2 text-sm">
        <span className="text-muted">Currently building </span>
        {member.building}
      </p>

      <ul className="mt-auto flex gap-4 pt-3">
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
    </li>
  );
}

// The Team page body: a vertical filter, then people grouped by role.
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
            {v.name}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "person" : "people"}
      </p>

      {groups.map((group) => {
        const members = visible.filter((m) => m.group === group.id);
        if (members.length === 0) return null;
        return (
          <section key={group.id} aria-labelledby={`group-${group.id}`} className="mt-12">
            <h2 id={`group-${group.id}`} className="h-section">
              {group.title}
            </h2>
            <p className="mt-1 text-muted">{group.note}</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {members.map((m) => (
                <MemberCard key={m.name} member={m} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
