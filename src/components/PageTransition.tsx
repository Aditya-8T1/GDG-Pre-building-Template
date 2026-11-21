import { ViewTransition } from "react";

// Wrap a page's content in this to give it the page-change animation:
// the old page lifts away and the new one rises in (see globals.css).
// It lives in each page, not in the layout, because the layout stays mounted
// between pages and so never "enters" or "exits".
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
