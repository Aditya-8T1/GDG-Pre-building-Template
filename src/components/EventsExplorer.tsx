"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { pastEvents, upcomingEvents } from "@/data/events";
import {
  eventTypes,
  getEventType,
  getVertical,
  verticals,
  type EventTypeId,
  type VerticalId,
} from "@/data/verticals";
import { useNow } from "@/lib/useNow";
import { useShowKey } from "@/lib/useShowKey";
import { EventRow, eventRowItemClass } from "./EventRow";
import { MemoryBlock } from "./MemoryBlock";
import { Tile } from "./Tile";

// The Events list with search and filters.
// How filtering works: four choices (search text, type, vertical, upcoming or
// memories) live in the page address. On every render we read them and filter
// the mock data array. No server call is needed.

const filterButton = (active: boolean) =>
  `inline-flex min-h-10 items-center gap-2 rounded-tile border px-3 text-sm font-medium whitespace-nowrap transition-colors ${
    active ? "border-fg bg-fg text-bg" : "border-line bg-bg text-fg hover:border-fg"
  }`;

// Writes filter choices into the page address (for example /events?type=talk&q=lab)
// without reloading or adding a history entry. Passing null removes a parameter.
function writeParams(updates: Record<string, string | null>) {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(updates)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const query = params.toString();
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

export function EventsExplorer() {
  // The page address is the single source of truth for the filters.
  // Because of that: the back button restores them, a filtered view can be shared
  // as a link, and any link into this page (like a mosaic tile) always wins.
  const params = useSearchParams();
  const type: EventTypeId | "all" = eventTypes.find((t) => t.id === params.get("type"))?.id ?? "all";
  const vertical: VerticalId | "all" = verticals.find((v) => v.id === params.get("vertical"))?.id ?? "all";
  // Two views: upcoming events as a list, or past events as "memories" with photos.
  const when: "upcoming" | "past" = params.get("view") === "memories" ? "past" : "upcoming";

  const setType = (value: EventTypeId | "all") => writeParams({ type: value === "all" ? null : value });
  const setVertical = (value: VerticalId | "all") => writeParams({ vertical: value === "all" ? null : value });
  const setWhen = (value: "upcoming" | "past") => writeParams({ view: value === "past" ? "memories" : null });

  // The search box keeps its own copy of the text so typing stays instant.
  // The address is updated a moment after typing stops. "pending" holds a value we
  // have written that the address has not caught up with yet; until it does, we
  // ignore the address so it cannot overwrite what is being typed.
  const urlQuery = params.get("q") ?? "";
  const [query, setQueryText] = useState(urlQuery);
  const [pending, setPending] = useState<string | null>(null);
  if (pending !== null) {
    if (urlQuery === pending) setPending(null);
  } else if (urlQuery !== query) {
    setQueryText(urlQuery); // the address changed from outside: back button or a link
  }
  const writeTimer = useRef<number | undefined>(undefined);
  const setQuery = (value: string) => {
    setQueryText(value);
    setPending(value);
    window.clearTimeout(writeTimer.current);
    writeTimer.current = window.setTimeout(() => writeParams({ q: value || null }), 250);
  };

  // On phones the eight vertical filters are folded away until asked for.
  const [verticalsOpened, setVerticalsOpened] = useState(false);
  const showVerticals = verticalsOpened || vertical !== "all";
  const setShowVerticals = setVerticalsOpened;

  const showKey = useShowKey(); // rebuilds the animated list when the page is shown again
  const now = useNow();
  const pool = when === "upcoming" ? upcomingEvents(now) : pastEvents(now);

  const q = query.trim().toLowerCase();
  const results = pool.filter((e) => {
    if (type !== "all" && e.type !== type) return false;
    if (vertical !== "all" && e.vertical !== vertical) return false;
    if (!q) return true;
    const haystack = [e.title, e.summary, e.venue, getEventType(e.type).name, getVertical(e.vertical).name]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  const hasFilters = q !== "" || type !== "all" || vertical !== "all";
  // Pressing "/" anywhere on the page jumps to the search box.
  const searchBox = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const typing = event.target instanceof HTMLElement && event.target.closest("input, textarea, select");
      if (event.key !== "/" || typing || event.ctrlKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      searchBox.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const clear = () => {
    window.clearTimeout(writeTimer.current);
    setQueryText("");
    setPending("");
    writeParams({ q: null, type: null, vertical: null });
  };

  return (
    <div>
      {/* Search and upcoming / past switch */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="event-search" className="sr-only">
            Search events
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="event-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, venue or vertical"
            ref={searchBox}
            className="h-12 w-full rounded-tile border border-line bg-bg pr-12 pl-11 text-base placeholder:text-muted hover:border-fg [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                searchBox.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute top-1/2 right-1 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-tile text-muted hover:bg-tile hover:text-fg"
            >
              <X className="size-5" aria-hidden />
            </button>
          ) : (
            // A hint for the keyboard shortcut, on screens that have a keyboard
            <kbd
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-3.5 hidden -translate-y-1/2 rounded-md border border-line px-2 py-0.5 font-sans text-sm text-muted lg:block"
            >
              /
            </kbd>
          )}
        </div>

        <div role="group" aria-label="Show upcoming events or memories of past events" className="flex rounded-tile border border-line p-1">
          {(
            [
              ["upcoming", "Upcoming"],
              ["past", "Memories"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={when === value}
              onClick={() => setWhen(value)}
              className={`relative min-h-10 flex-1 rounded-lg px-4 text-sm font-semibold transition-colors ${
                when === value ? "text-bg" : "text-muted hover:text-fg"
              }`}
            >
              {/* The dark pill slides between the two options. layoutId tells Motion
                  it is the same element in both places, so it animates the move. */}
              {when === value ? (
                <motion.span
                  layoutId="view-switch-pill"
                  className="absolute inset-0 rounded-lg bg-fg"
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                />
              ) : null}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Colour = event type */}
      <div className="mt-5 grid gap-4 lg:grid-cols-[auto_1fr] lg:gap-x-8">
        <div>
          <p id="type-label" className="text-sm font-semibold">
            Colour is the event type
          </p>
          <div role="group" aria-labelledby="type-label" className="mt-2 flex flex-wrap gap-2">
            <button type="button" aria-pressed={type === "all"} onClick={() => setType("all")} className={filterButton(type === "all")}>
              All
            </button>
            {eventTypes.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={type === t.id}
                onClick={() => setType(type === t.id ? "all" : t.id)}
                className={filterButton(type === t.id)}
              >
                <Tile tone={t.tone} size={16} />
                {t.plural}
              </button>
            ))}
          </div>
        </div>

        {/* Shape = vertical */}
        <div className="min-w-0">
          <p id="vertical-label" className="hidden text-sm font-semibold sm:block">
            Shape is the vertical
          </p>
          <button
            type="button"
            aria-expanded={showVerticals}
            aria-controls="vertical-filters"
            onClick={() => setShowVerticals(!showVerticals)}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold sm:hidden"
          >
            <ChevronDown className={`size-4 transition-transform ${showVerticals ? "rotate-180" : ""}`} aria-hidden />
            Filter by vertical{vertical !== "all" ? `: ${getVertical(vertical).name}` : ""}
          </button>
          <div
            id="vertical-filters"
            role="group"
            aria-label="Filter by vertical"
            className={`mt-2 flex-wrap gap-2 sm:flex ${showVerticals ? "flex" : "hidden"}`}
          >
            <button
              type="button"
              aria-pressed={vertical === "all"}
              onClick={() => setVertical("all")}
              className={filterButton(vertical === "all")}
            >
              All
            </button>
            {verticals.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={vertical === v.id}
                onClick={() => setVertical(vertical === v.id ? "all" : v.id)}
                className={filterButton(vertical === v.id)}
              >
                <Tile shape={v.shape} size={20} />
                <span aria-hidden>{v.short}</span>
                <span className="sr-only">{v.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-muted">
          Showing {results.length} {when === "upcoming" ? "upcoming" : "past"} {results.length === 1 ? "event" : "events"}
        </p>
        {hasFilters ? (
          <button type="button" onClick={clear} className="text-link min-h-11 text-sm">
            Clear filters
          </button>
        ) : null}
      </div>

      {/* Switching between Upcoming and Memories fades one view out, then the other in. */}
      <AnimatePresence key={showKey} mode="wait" initial={false}>
        <motion.div
          key={when}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.16, 0.8, 0.2, 1] }}
        >
          {results.length === 0 ? (
            <div className="card mt-2 flex flex-col items-center px-6 py-14 text-center">
              <div className="flex gap-1.5" aria-hidden>
                <Tile shape="ring" size={36} />
                <Tile shape="dots" size={36} />
                <Tile shape="dome" size={36} />
              </div>
              <p className="mt-4 text-lg font-bold">No events match that</p>
              <p className="mt-1 text-muted">Try a different word, or clear the filters to see everything.</p>
              {hasFilters ? (
                <button type="button" onClick={clear} className="btn btn-outline mt-5">
                  Clear filters
                </button>
              ) : null}
            </div>
          ) : (
            // When a filter changes, rows that no longer match fade out and the rest
            // slide up to close the gap. "layout" makes Motion animate each row from
            // its old position to its new one.
            <ul className={when === "upcoming" ? "card relative mt-2 overflow-hidden" : "relative mt-2 space-y-4"}>
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((e) => (
                  <motion.li
                    key={e.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, layout: { type: "spring", stiffness: 200, damping: 27 } }}
                    className={when === "upcoming" ? eventRowItemClass : ""}
                  >
                    {when === "upcoming" ? <EventRow event={e} /> : <MemoryBlock event={e} />}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
