"use client";

import * as React from "react";
import { SEASON } from "@/config/season";
import { hasPlayed, markPlayed } from "@/lib/season";
import { useSeasonMotion } from "@/components/season/use-season";
import { SantaHat, SantaSleigh } from "@/components/season/art";

/** The greeting that stands in for the bar's sentence during the season. */
export function BarGreeting() {
  return (
    <p data-santa-avoid className="season-only season-greeting">
      <b>
        {SEASON.greeting}
        <SantaHat className="season-hat" />
      </b>
      {SEASON.greetingTail ? (
        <>
          <i aria-hidden />{" "}
          <span>{SEASON.greetingTail}</span>
        </>
      ) : null}
    </p>
  );
}

/** Santa crosses the bar once per visit, behind the words. */
export function BarSanta() {
  return useSeasonMotion() && SEASON.santa ? <Flight /> : null;
}

const FADE = 16; // px over which he fades out before, and in after, the words

function Flight() {
  const sky = React.useRef<HTMLDivElement>(null);
  const [stage, setStage] = React.useState<"wait" | "fly" | "done">("wait");

  React.useEffect(() => {
    const el = sky.current;
    const bar = el?.parentElement;
    if (!el || !bar) return;
    if (hasPlayed("santa")) return setStage("done");

    const measure = () => {
      const box = el.getBoundingClientRect();
      if (!box.height) return false; // the bar is hidden on this screen
      const stops = ["#000 0"];
      bar.querySelectorAll("[data-santa-avoid]").forEach((words) => {
        // The hat pokes out of the greeting, so take the outermost edges.
        const rects = [words, ...words.querySelectorAll("*")]
          .map((n) => n.getBoundingClientRect())
          .filter((r) => r.width > 0); // hidden on this screen
        if (!rects.length) return;
        const from = Math.min(...rects.map((r) => r.left)) - box.left;
        const to = Math.max(...rects.map((r) => r.right)) - box.left;
        stops.push(
          `#000 ${from - FADE}px`,
          `transparent ${from}px`,
          `transparent ${to}px`,
          `#000 ${to + FADE}px`
        );
      });
      const mask = `linear-gradient(90deg, ${stops.join(", ")})`;
      el.style.setProperty("-webkit-mask-image", mask);
      el.style.setProperty("mask-image", mask);
      el.style.setProperty("--season-bar", `${box.width}px`);
      return true;
    };

    let live = true;
    const resize = new ResizeObserver(() => {
      if (!measure()) setStage("done");
    });
    // Wait for the fonts: they decide where the words really are.
    document.fonts.ready.then(() => {
      if (!live) return;
      if (!measure()) return setStage("done");
      markPlayed("santa");
      setStage("fly");
      resize.observe(el);
    });
    return () => {
      live = false;
      resize.disconnect();
    };
  }, []);

  if (stage === "done") return null;
  return (
    <div ref={sky} aria-hidden className="season-sky">
      {stage === "fly" ? (
        <div
          className="season-santa"
          onAnimationEnd={(e) => {
            if (e.animationName === "season-fly") setStage("done");
          }}
        >
          <SantaSleigh />
        </div>
      ) : null}
    </div>
  );
}
