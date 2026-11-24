"use client";

import { Moon, Sun } from "lucide-react";

// Flips <html data-theme="..."> and remembers the choice in localStorage.
// The icons are swapped with CSS, so this button needs no React state.
export function ThemeToggle() {
  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";

    function apply() {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Private browsing can block storage. The toggle still works for this visit.
      }
    }

    // Where the browser supports it, the new theme spreads out in a circle from
    // the button. Otherwise (or with reduced motion) the theme simply switches.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || typeof document.startViewTransition !== "function") {
      apply();
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-reach", `${reach}px`);
    root.classList.add("theme-switch");
    document.startViewTransition(apply).finished.finally(() => root.classList.remove("theme-switch"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="inline-flex size-11 items-center justify-center rounded-tile text-muted hover:bg-tile hover:text-fg"
    >
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
    </button>
  );
}

// Runs before the page paints, so there is no flash of the wrong theme.
// Uses the saved choice if there is one, otherwise the device setting.
export const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})();`;
