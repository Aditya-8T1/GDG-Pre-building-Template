import { useSyncExternalStore } from "react";

// True when movement should be left out: the visitor has asked their device for
// reduced motion, or the page has not started running in the browser yet.
// The server always answers "true", so the HTML it sends shows everything in
// its final place. The browser then switches motion on if it is allowed.
const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

// "whileLoading" is the answer used on the server and for the very first paint.
export function useCalmMotion(whileLoading = true): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => whileLoading,
  );
}
