"use client";

/* eslint-disable @next/next/no-img-element -- the logo SVGs are served as-is; there is nothing to optimise */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

// The official Google Developer Groups logo, as published on gdg.community.dev.
// It is used exactly as supplied: one file for light backgrounds, one for dark,
// swapped with the theme. On narrow screens only the symbol is shown, which is
// the same artwork framed to the symbol. The logo is never redrawn or recoloured.
function GdgLogo() {
  return (
    <>
      {/* Symbol only, below the large breakpoint */}
      <span className="lg:hidden">
        <img src="/brand/gdg-mark-light.svg" alt="" width={543} height={301} className="h-6 w-auto dark:hidden" />
        <img src="/brand/gdg-mark-dark.svg" alt="" width={543} height={301} className="hidden h-6 w-auto dark:block" />
      </span>
      {/* Full lockup on wide screens */}
      <span className="hidden lg:block">
        <img src="/brand/gdg-logo-light.svg" alt="" width={3003} height={300} className="h-[22px] w-auto dark:hidden" />
        <img src="/brand/gdg-logo-dark.svg" alt="" width={3003} height={300} className="hidden h-[22px] w-auto dark:block" />
      </span>
    </>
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
        <Link
          href="/"
          aria-label="GDG on Campus RVCE, home"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <GdgLogo />
          {/* The chapter name: in full next to the symbol, or after the lockup */}
          <span className="text-[15px] font-semibold lg:hidden">
            GDG on Campus <span className="font-normal text-muted">RVCE</span>
          </span>
          <span className="hidden items-center gap-2.5 text-[15px] font-semibold lg:flex">
            <span aria-hidden className="h-5 w-px bg-line" />
            <span>
              On Campus <span className="font-normal text-muted">RVCE</span>
            </span>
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
