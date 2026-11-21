"use client";

import { useSyncExternalStore } from "react";

/** True when the CSS media query matches. Always false while server-rendering. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// Big screen with a mouse or trackpad. Heavier effects (scroll drift, card tilt)
// only run here. Phones and tablets get the lighter set.
export const DESKTOP_POINTER = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
