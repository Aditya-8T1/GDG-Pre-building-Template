import Link from "next/link";
import { navLinks, site, socials } from "@/data/site";
import { verticals, type Tone } from "@/data/verticals";
import { Tile } from "./Tile";

// The four colours repeat across the eight vertical tiles.
const tones: Exclude<Tone, "neutral">[] = ["blue", "red", "yellow", "green"];

// The footer closes the page the way the hero mosaic opens it:
// one big line, then all eight verticals as a row of tiles.
export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page pt-14 sm:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="h-display max-w-xl">
            Come build
            <br />
            with us.
          </p>
          <a href={site.joinUrl} target="_blank" rel="noreferrer" className="btn btn-cta">
            Join the community
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* Every vertical, one tile each. Each tile opens that vertical's events. */}
        <ul aria-label="Browse events by vertical" className="mt-10 grid grid-cols-4 gap-2 sm:grid-cols-8 sm:gap-3">
          {verticals.map((v, i) => (
            <li key={v.id}>
              <Link href={`/events?vertical=${v.id}`} className="group block rounded-tile">
                <Tile
                  tone={tones[i % tones.length]}
                  shape={v.shape}
                  size={58}
                  className="h-auto w-full transition-transform duration-200 group-hover:-translate-y-1 group-focus-visible:-translate-y-1"
                />
                <span className="mt-2 block text-xs leading-tight text-muted group-hover:text-fg">{v.name}</span>
              </Link>
            </li>
          ))}
        </ul>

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
