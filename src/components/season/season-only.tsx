"use client";

import * as React from "react";
import { useSeason } from "@/components/season/use-season";

/**
 * Drops its children once the season is known to be off. The outer child must
 * carry the `season-only` class so it is also hidden before hydration.
 */
export function SeasonOnly({ children }: { children: React.ReactNode }) {
  return useSeason() === "off" ? null : children;
}
