"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Point = [number, number];

function noise(i: number, seed: number) {
  return (
    0.5 +
    0.25 * Math.sin(i * 0.9 + seed) +
    0.15 * Math.sin(i * 2.1 + seed * 2.3) +
    0.1 * Math.sin(i * 4.3 + seed * 5.1)
  );
}

/** One smooth closed shape through the midpoints of the given outline. */
function smooth(outline: Point[]) {
  const mid = (a: Point, b: Point) =>
    `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  const n = outline.length;
  let d = `M${mid(outline[n - 1], outline[0])}`;
  outline.forEach((p, i) => {
    d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, outline[(i + 1) % n])}`;
  });
  return `${d}Z`;
}

interface CapShape {
  /** A different seed gives a different snow line. */
  seed: number;
  /** Most it rises above, and hangs below, the edge (px). */
  up: number;
  down: number;
  /** Where it starts, measured in from each side (px; negative = outside). */
  inset: number;
  /** Thins out over this many px at each end; 0 = full height throughout. */
  taper: number;
}

/** Snow resting on an edge at y = 0 — `edgeCap` in the design source. */
function edgeCap(width: number, { seed, up, down, inset, taper }: CapShape) {
  const span = width - inset * 2;
  const n = Math.max(8, Math.round(span / 13));
  const top: Point[] = [];
  const bottom: Point[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = inset + span * t;
    const end = Math.min(t, 1 - t) * span;
    const thin = taper ? Math.sqrt(Math.min(1, end / taper)) : 1;
    top.push([x, -up * thin * (0.4 + 0.6 * noise(i, seed))]);
    bottom.push([x, down * thin * (0.3 + 0.7 * noise(i * 1.7, seed + 3))]);
  }
  return smooth([...top, ...bottom.reverse()]);
}

/**
 * Still snow along the top edge of its positioned parent. `className` places
 * the box; the edge is the box's top plus `--season-edge` (default 0).
 */
export function SnowCap({
  className,
  ...shape
}: CapShape & { className?: string }) {
  const box = React.useRef<HTMLSpanElement>(null);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    const el = box.current;
    if (!el) return;
    // offsetWidth ignores the cards' reveal/hover transforms.
    const resize = new ResizeObserver(() => setWidth(el.offsetWidth));
    resize.observe(el);
    return () => resize.disconnect();
  }, []);

  const fill = `season-snow-${shape.seed}`;
  return (
    <span
      ref={box}
      aria-hidden
      className={cn("season-only season-snow", className)}
    >
      {width ? (
        <svg>
          <defs>
            <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" />
              <stop offset="1" />
            </linearGradient>
          </defs>
          <path d={edgeCap(width, shape)} fill={`url(#${fill})`} />
        </svg>
      ) : null}
    </span>
  );
}
