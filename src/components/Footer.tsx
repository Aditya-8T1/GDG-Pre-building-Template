import Link from "next/link";
import { navLinks, site, socials } from "@/data/site";
import { Tile } from "./Tile";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex gap-1.5" aria-hidden>
            <Tile tone="blue" shape="square" size={28} />
            <Tile tone="red" shape="circle" size={28} />
            <Tile tone="yellow" shape="dome" size={28} />
            <Tile tone="green" shape="dots" size={28} />
          </div>
          <p className="mt-4 text-lg font-extrabold tracking-tight">{site.name}</p>
          <p className="mt-1 max-w-xs text-sm text-muted">{site.college}</p>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-semibold">Pages</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold">Community</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-fg">
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="container-page py-5 text-xs text-muted">{site.disclaimer}</p>
      </div>
    </footer>
  );
}
