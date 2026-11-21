import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { HeroMosaic } from "@/components/HeroMosaic";
import { HomeEvents } from "@/components/HomeEvents";
import { Tile } from "@/components/Tile";
import { site } from "@/data/site";
import { team } from "@/data/team";
import { eventTypes } from "@/data/verticals";

export default function HomePage() {
  const shown = team.slice(0, 5);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <p className="tag text-fg">
            <span className="size-2 rounded-full bg-g-green" aria-hidden />
            Registrations open for Hack the Block
          </p>

          {/* PLACEHOLDER HEADLINE: rewrite this in your own words. */}
          <h1 className="h-display mt-5">
            Many parts.
            <br />
            One <span className="text-blue-t">community</span>
            <br />
            of builders.
          </h1>

          <p className="mt-5 max-w-md text-lg text-muted">
            Eight verticals, four kinds of events, one place to learn, build and ship. Every tile here is
            something we run.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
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
          <p className="mt-3 text-sm text-muted">
            Each coloured tile is an upcoming event. Colour is its type, shape is its vertical.
          </p>
        </div>
      </section>

      {/* ---------- Next event, recap, upcoming list ---------- */}
      <HomeEvents />

      {/* ---------- The four kinds of events ---------- */}
      <section aria-labelledby="kinds-heading" className="container-page mt-14">
        <h2 id="kinds-heading" className="h-section">
          Four ways to show up
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {eventTypes.map((t) => (
            <li key={t.id}>
              <Link
                href={`/events?type=${t.id}`}
                className="group card flex h-full flex-col p-5 transition-colors hover:border-fg"
              >
                <Tile tone={t.tone} size={36} className="transition-transform duration-200 group-hover:scale-110" />
                <span className="mt-4 text-lg font-extrabold tracking-tight">{t.plural}</span>
                <span className="mt-1 text-sm text-muted">{t.blurb}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold">
                  See {t.plural.toLowerCase()} <ArrowRight className="size-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Team teaser ---------- */}
      <section className="container-page mt-4">
        <div className="card flex flex-wrap items-center justify-between gap-5 p-5 sm:p-7">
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
    </>
  );
}
