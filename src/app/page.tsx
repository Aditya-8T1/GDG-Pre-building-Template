import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { EventKinds } from "@/components/EventKinds";
import { HeroMosaic } from "@/components/HeroMosaic";
import { PageTransition } from "@/components/PageTransition";
import { HomeEvents } from "@/components/HomeEvents";
import { SectionHeading } from "@/components/SectionHeading";
import { Words } from "@/components/Words";
import { site } from "@/data/site";
import { team } from "@/data/team";

export default function HomePage() {
  const shown = team.slice(0, 5);

  return (
    <PageTransition>
      {/* ---------- Hero ---------- */}
      <section className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <p className="enter tag text-fg">
            <span className="size-2 rounded-full bg-g-green" aria-hidden />
            Registrations open for Hack the Block
          </p>

          {/* PLACEHOLDER HEADLINE: rewrite this in your own words. */}
          <h1 className="h-display mt-5">
            <Words text="Many parts." />
            <br />
            <Words text="One" start={2} />
            <Words text="community" start={3} className="word-accent text-blue-t" />
            <br />
            <Words text="of builders." start={4} />
          </h1>

          <p className="enter mt-5 max-w-md text-lg text-muted" style={{ "--i": 6 } as React.CSSProperties}>
            Eight verticals, four kinds of events, one place to learn, build and ship. Every tile here is
            something we run.
          </p>

          <div className="enter mt-7 flex flex-wrap items-center gap-x-5 gap-y-3" style={{ "--i": 7 } as React.CSSProperties}>
            <a href={site.joinUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              Join the community
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="/events" className="text-link inline-flex min-h-11 items-center gap-1.5">
              Explore events <ArrowRight className="size-4" aria-hidden />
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

      {/* ---------- The four kinds of events ---------- */}
      <section aria-labelledby="kinds-heading" className="container-page mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHeading id="kinds-heading" tone="red" shape="square">
            Four ways to show up
          </SectionHeading>
          <Link href="/events" className="text-link inline-flex min-h-11 items-center gap-1.5 text-sm">
            All events <ArrowRight className="size-4" aria-hidden />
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
            <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">The people behind it</h2>
            <p className="mt-1 text-muted">Three core members, eight vertical leads and a lot of builders.</p>
            <Link href="/team" className="text-link mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm">
              Meet the team <ArrowRight className="size-4" aria-hidden />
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
