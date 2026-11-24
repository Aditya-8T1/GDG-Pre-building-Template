"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

// Until the organisers share the official GDG logo, this dashed box holds its place.
// The brand rules say never to redraw the logo, so we do not fake one.
function LogoPlaceholder() {
  return (
    <span
      role="img"
      aria-label="GDG logo placeholder"
      className="inline-flex h-7 w-11 items-center justify-center rounded-md border border-dashed border-muted text-[10px] font-semibold tracking-wide text-muted uppercase"
    >
      Logo
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Slide the bar away when scrolling down, bring it back on any scroll up.
  // The listener is "passive" and only compares two numbers, so it costs nothing.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return; // ignore tiny movements
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      data-print="hide"
      style={{ viewTransitionName: "site-header" }}
      className={`sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur transition-transform duration-500 ease-out focus-within:translate-y-0 ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <LogoPlaceholder />
          <span className="text-[15px] font-semibold">
            GDG on Campus <span className="font-normal text-muted">RVCE</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 sm:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`border-b-2 py-1 text-sm font-semibold ${
                  isActive(link.href) ? "border-fg text-fg" : "border-transparent text-muted hover:text-fg"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a href={site.joinUrl} target="_blank" rel="noreferrer" className="btn btn-cta hidden sm:inline-flex">
            Join us
          </a>
          {/* Phone menu button */}
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-tile hover:bg-tile sm:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Phone menu */}
      {open ? (
        <div id="mobile-menu" className="border-t border-line sm:hidden">
          <ul className="container-page flex flex-col py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex min-h-11 items-center text-base font-semibold ${
                    isActive(link.href) ? "text-fg" : "text-muted"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <a href={site.joinUrl} target="_blank" rel="noreferrer" className="btn btn-cta w-full">
                Join us
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
