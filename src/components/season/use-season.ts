"use client";

import * as React from "react";
import { SEASON } from "@/config/season";

const never = () => () => {};

/**
 * "unknown" while the prebuilt HTML hydrates: render the season AND the
 * everyday version, season.css shows the right one. After that it is "on" or
 * "off", and the version that does not apply is removed from the page.
 */
export function useSeason(): "unknown" | "on" | "off" {
  return React.useSyncExternalStore(
    never,
    () =>
      document.documentElement.hasAttribute("data-season") ? "on" : "off",
    () => (SEASON.on ? "unknown" : "off")
  );
}

const REDUCE = "(prefers-reduced-motion: reduce)";

function onReduceChange(notify: () => void) {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

/** True when moving decoration (Santa, snowfall, fireworks) may run. */
export function useSeasonMotion() {
  const season = useSeason();
  const still = React.useSyncExternalStore(
    onReduceChange,
    () => window.matchMedia(REDUCE).matches,
    () => true
  );
  return season === "on" && !still;
}
