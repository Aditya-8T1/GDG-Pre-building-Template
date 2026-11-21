"use client";

import { useSyncExternalStore } from "react";

// The pages are pre-built as static HTML, so the server cannot know "today".
// While building, we use this fixed date. In the browser, we use the real clock.
// useSyncExternalStore lets React swap between the two without a mismatch error.
const BUILD_REFERENCE = new Date("2026-11-21T12:00:00+05:30").getTime();

let pageLoadTime: number | undefined;
const getClient = () => (pageLoadTime ??= Date.now());
const getServer = () => BUILD_REFERENCE;
const noSubscribe = () => () => {};

/** The time the page was opened. Used to split events into upcoming and past. */
export function useNow(): number {
  return useSyncExternalStore(noSubscribe, getClient, getServer);
}

// A second store that ticks once a second, for the countdown.
function subscribeTick(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}
const getSecond = () => Math.floor(Date.now() / 1000);
const getServerSecond = () => null;

/** Current time in whole seconds, updating every second. Null while server-rendering. */
export function useSecondTick(): number | null {
  return useSyncExternalStore(subscribeTick, getSecond, getServerSecond);
}
