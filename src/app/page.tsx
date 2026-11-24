import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { EventKinds } from "@/components/EventKinds";
import { HeroChip } from "@/components/HeroChip";
import { HeroMosaic } from "@/components/HeroMosaic";
import { PageTransition } from "@/components/PageTransition";
import { HomeEvents } from "@/components/HomeEvents";
import { SectionHeading } from "@/components/SectionHeading";
import { VerticalsAssembly } from "@/components/VerticalsAssembly";
import { Words } from "@/components/Words";
import { site } from "@/data/site";
import { team } from "@/data/team";

export default function HomePage() {
  const shown = team.slice(0, 5);

  return (
    <PageTransition>
      {/* ---------- Hero ---------- */}
      <section className="container-page grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div>
          <HeroChip />

          {/* The full stops are tiles: the building block of the site, set into the type. */}
          <h1 className="h-display mt-6 lg:text-[4.25rem]">
            <Words text="Many parts" dot="red" />
            <br />
            <Words text="One community" start={2} />
            <br />
            <Words text="of builders" start={4} dot="blue" />
          </h1>

          <p className="enter mt-6 max-w-md text-lg text-muted" style={{ "--i": 6 } as React.CSSProperties}>
            Eight verticals, four kinds of events, one place to learn, build and ship. Every tile here is
            something we run.
          </p>

          <div className="enter mt-7 flex flex-wrap items-center gap-x-5 gap-y-3" style={{ "--i": 7 } as React.CSSProperties}>
            <a href={site.joinUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              Join the community
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="/events" className="text-link inline-flex min-h-11 items-center">
              Explore events
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm lg:max-w-none">
          <HeroMosaic />
          <p className="enter mt-3 text-sm text-muted" style={{ "--i": 12 } as React.CSSProperties}>
            Each coloured tile is an upcoming event. Colour is its type, shape is its vertical.
          </p>
        </div>
      </section>

      {/* ---------- Next event and latest recap ---------- */}
      <HomeEvents />

      {/* ---------- The eight verticals, assembling as you scroll ---------- */}
      <VerticalsAssembly />

      {/* ---------- The four kinds of events ---------- */}
      <section aria-labelledby="kinds-heading" className="container-page mt-20 sm:mt-28">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHeading id="kinds-heading" tone="red">
            Four colours, four ways to show up
          </SectionHeading>
          <Link href="/events" className="text-link inline-flex min-h-11 items-center text-sm">
            All events
          </Link>
        </div>
        <div className="mt-5">
          <EventKinds />
        </div>
      </section>

      {/* ---------- Team teaser ---------- */}
      <section className="container-page mt-4">
        <div className="reveal card flex flex-wrap items-center justify-between gap-5 p-5 sm:p-7">
          <div>
            <h2 className="h-card text-xl sm:text-2xl">The people behind it</h2>
            <p className="mt-1 text-muted">Three core members, eight vertical leads and a lot of builders.</p>
            <Link href="/team" className="text-link mt-1 inline-flex min-h-11 items-center text-sm">
              Meet the team
            </Link>
          </div>
          <ul className="flex items-center pl-1" aria-label="Some of the team">
            {shown.map((m) => (
              <li key={m.name} className="-ml-1">
                <Avatar name={m.name} tone={m.tone} size={46} className="ring-[3px] ring-card" />
              </li>
            ))}
            <li className="-ml-1">
              <span className="inline-flex size-[46px] items-center justify-center rounded-[10px] bg-tile text-sm font-bold ring-[3px] ring-card">
                +{team.length - shown.length}
                <span className="sr-only"> more people</span>
              </span>
            </li>
          </ul>
        </div>
      </section>
    </PageTransition>
  );
}
