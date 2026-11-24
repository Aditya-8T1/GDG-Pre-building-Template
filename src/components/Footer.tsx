import Link from "next/link";
import { navLinks, site, socials } from "@/data/site";
import { verticals, type Tone } from "@/data/verticals";
import { Tile } from "./Tile";

// The four colours repeat across the eight vertical tiles.
const tones: Exclude<Tone, "neutral">[] = ["blue", "red", "yellow", "green"];

// The footer closes the page the way the hero mosaic opens it:
// one big line, with all eight verticals as a small block of tiles.
export function Footer() {
  return (
    <footer data-print="hide" className="mt-16 border-t border-line">
      <div className="container-page pt-14 sm:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-10">
          <div className="reveal">
            <p className="h-display">
              Come build
              <br />
              with us.
            </p>
            <a href={site.joinUrl} target="_blank" rel="noreferrer" className="btn btn-cta mt-6">
              Join the community
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          {/* Every vertical, one small tile each. Each tile opens that vertical's events. */}
          <div>
            <p className="reveal text-sm text-muted">Browse by vertical</p>
            <ul aria-label="Browse events by vertical" className="mt-3 grid w-max grid-cols-4 gap-2">
              {verticals.map((v, i) => (
                <li key={v.id} className="wave group relative" style={{ "--i": i } as React.CSSProperties}>
                  <Link
                    href={`/events?vertical=${v.id}`}
                    aria-label={`${v.name} events`}
                    className="block rounded-tile transition-transform duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5"
                  >
                    <Tile tone={tones[i % tones.length]} shape={v.shape} size={52} />
                  </Link>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden w-max -translate-x-1/2 rounded-lg bg-fg px-2.5 py-1 text-xs font-semibold text-bg group-focus-within:block group-hover:block"
                  >
                    {v.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pages and community links on one quiet line */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-t border-line py-4 text-sm">
          <p className="font-semibold">{site.name}</p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-muted hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-muted hover:text-fg">
                    {s.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="container-page py-4 text-xs text-muted">
          {site.college} · {site.disclaimer}
        </p>
      </div>
    </footer>
  );
}
