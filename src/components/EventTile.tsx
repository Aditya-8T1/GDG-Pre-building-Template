import { ViewTransition } from "react";
import type { GdgEvent } from "@/data/events";
import { getEventType, getVertical } from "@/data/verticals";
import { Tile } from "./Tile";

// An event's tile, with a name the browser can track across pages.
// When you click an event, the tile with this name on the old page and the one
// on the new page are treated as the same object, so it glides from the list
// into the event page header instead of vanishing and reappearing.
// Browsers without View Transitions support just show the new page as usual.
//
// Use this at most once per event on any single page: names must be unique.
export function EventTile({ event, size, className }: { event: GdgEvent; size: number; className?: string }) {
  return (
    <ViewTransition name={`event-tile-${event.slug}`} share="morph" default="none">
      <Tile
        tone={getEventType(event.type).tone}
        shape={getVertical(event.vertical).shape}
        size={size}
        className={className}
      />
    </ViewTransition>
  );
}
