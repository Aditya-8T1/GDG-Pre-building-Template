"use client";

import { useState, useSyncExternalStore } from "react";

// Next.js keeps a page alive but hidden when you navigate away, so that the back
// button is instant. Animations cannot finish while a page is hidden, which can
// leave a list holding on to rows that were on their way out.
//
// This hook returns a number that goes up by one each time the page is shown
// again. Used as a React "key" on an animated list, it rebuilds that list fresh
// from the current data, with no leftovers.
//
// How it counts: React re-subscribes to a store every time a hidden page is
// shown, so the store simply counts its subscriptions.
function createCounter() {
  let shows = 0;
  return {
    subscribe: () => {
      shows += 1;
      return () => {};
    },
    get: () => Math.max(shows, 1),
  };
}

export function useShowKey(): number {
  const [counter] = useState(createCounter);
  return useSyncExternalStore(counter.subscribe, counter.get, () => 1);
}
