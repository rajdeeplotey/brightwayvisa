"use client";

import * as React from "react";
import { SEASON } from "@/config/season";
import { hasPlayed, markPlayed } from "@/lib/season";
import { useSeasonMotion } from "@/components/season/use-season";

/** Falling snow and the one-time fireworks, on one canvas over the cover. */
export function CoverScene() {
  const motion = useSeasonMotion();
  return motion && (SEASON.snow || SEASON.fireworks) ? <Scene /> : null;
}

function Scene() {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useEffect(() => {
    if (ref.current) return startScene(ref.current);
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
    />
  );
}

const PHONE = 768; // narrower than this: fewer flakes, two small fireworks
const DESIGN_W = 1904; // the cover the design was drawn on
const DESIGN_H = 890;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));

/* ── Snow ─────────────────────────────────────────────────────────────── */

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  phase: number;
  sway: number;
  alpha: number;
}

function makeFlake(w: number, h: number, atTop: boolean): Flake {
  const size = Math.random();
  const r =
    size < 0.5 ? rnd(0.8, 1.5) : size < 0.88 ? rnd(1.5, 2.5) : rnd(2.8, 4.4);
  return {
    x: rnd(-40, w + 40),
    y: atTop ? rnd(-60, -5) : rnd(-60, h),
    r,
    speed: 24 + r * 19 + rnd(-6, 10),
    phase: rnd(0, Math.PI * 2),
    sway: rnd(8, 26),
    alpha: r > 2.8 ? rnd(0.35, 0.55) : rnd(0.55, 0.9),
  };
}

function flakeCount(w: number, h: number) {
  if (!SEASON.snow) return 0;
  if (w < PHONE) return 40;
  return Math.round(clamp((95 * w * h) / (DESIGN_W * DESIGN_H), 35, 110));
}

/* ── Fireworks ────────────────────────────────────────────────────────── */

const COLOURS = ["#F6D27A", "#E2BD55", "#FFFFFF", "#FF8A7A"];
const RISE = 0.45; // seconds the trail takes to climb
const BURST = 1.7; // seconds the lines take to open and fade
const HEADING_FADE = 14; // px: lines fade out this close to the heading

interface Burst {
  /** Centre, as a share of the cover's width and height. */
  x: number;
  y: number;
  at: number;
  spread: number;
  lines: { dx: number; dy: number; colour: string; width: number }[];
}

function makeBursts(w: number): Burst[] {
  const scale = Math.min(1, w / DESIGN_W);
  const plan =
    w < PHONE
      ? [
          [0.28, 0.09, 0.5, 54],
          [0.74, 0.13, 1.15, 54],
        ]
      : [
          [0.576, 0.108, 0.5, 88 * scale],
          [0.71, 0.094, 1.15, 104 * scale],
          [0.867, 0.24, 1.8, 84 * scale],
        ];
  return plan.map(([x, y, at, spread]) => ({
    x,
    y,
    at,
    spread,
    lines: Array.from({ length: 46 }, (_, i) => {
      const angle = (i / 46) * Math.PI * 2 + rnd(-0.06, 0.06);
      const reach = spread * rnd(0.5, 1);
      return {
        dx: Math.cos(angle) * reach,
        dy: Math.sin(angle) * reach,
        colour: COLOURS[i % 4],
        width: rnd(1.2, 2.2),
      };
    }),
  }));
}

/* ── The scene ────────────────────────────────────────────────────────── */

function startScene(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const cover = canvas.parentElement;
  if (!ctx || !cover) return;

  const heading = cover.querySelector("h1");
  let w = 0;
  let h = 0;
  let flakes: Flake[] = [];
  let bursts: Burst[] | null = null; // made on the first frame, if due
  let fireworksDue = SEASON.fireworks && !hasPlayed("fireworks");
  let onScreen = false;
  let raf = 0;
  let last = 0;
  let time = 0;

  function fit() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const sx = w ? box.width / w : 1;
    w = box.width;
    h = box.height;
    const sharp = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * sharp);
    canvas.height = Math.round(h * sharp);
    ctx!.setTransform(sharp, 0, 0, sharp, 0, 0);
    flakes.forEach((f) => (f.x *= sx));
    const n = flakeCount(w, h);
    while (flakes.length < n) flakes.push(makeFlake(w, h, false));
    flakes.length = n;
  }

  /** The heading's lines of text, in canvas coordinates. */
  function headingLines() {
    if (!heading) return [];
    const box = canvas.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(heading);
    return Array.from(range.getClientRects(), (r) => ({
      l: r.left - box.left,
      r: r.right - box.left,
      t: r.top - box.top,
      b: r.bottom - box.top,
    }));
  }

  function drawFireworks() {
    if (!bursts) return false;
    // On phones the bursts open beside and above the heading; any line that
    // would cross its words fades out instead.
    const words = headingLines();
    const clear = (x: number, y: number) =>
      words.reduce((least, b) => {
        const dx = Math.max(b.l - x, 0, x - b.r);
        const dy = Math.max(b.t - y, 0, y - b.b);
        return Math.min(least, Math.hypot(dx, dy) / HEADING_FADE);
      }, 1);
    const line = (x0: number, y0: number, x1: number, y1: number, a: number) => {
      const alpha =
        a *
        Math.min(
          clear(x0, y0),
          clear((x0 + x1) / 2, (y0 + y1) / 2),
          clear(x1, y1)
        );
      if (alpha <= 0) return;
      ctx!.globalAlpha = alpha;
      ctx!.beginPath();
      ctx!.moveTo(x0, y0);
      ctx!.lineTo(x1, y1);
      ctx!.stroke();
    };
    const open = (t: number) => 1 - Math.pow(1 - clamp(t / 1.1, 0, 1), 3);

    let live = false;
    ctx!.lineCap = "round";
    for (const b of bursts) {
      const t = time - b.at;
      if (t > BURST) continue;
      live = true;
      if (t < -RISE) continue;
      const x = b.x * w;
      const y = b.y * h;
      const size = Math.min(1, b.spread / 88);
      if (t < 0) {
        const tip = y - (150 * size * t) / RISE;
        ctx!.strokeStyle = COLOURS[0];
        ctx!.lineWidth = 1.6;
        line(x, tip + 34 * size, x, tip, 0.7);
        continue;
      }
      const tail = Math.max(0, t - 0.12);
      const alpha = Math.pow(1 - t / BURST, 1.4);
      for (const l of b.lines) {
        ctx!.strokeStyle = l.colour;
        ctx!.lineWidth = l.width;
        line(
          x + l.dx * open(tail),
          y + l.dy * open(tail) + 34 * size * tail * tail,
          x + l.dx * open(t),
          y + l.dy * open(t) + 34 * size * t * t,
          alpha
        );
      }
    }
    return live;
  }

  function drawSnow(dt: number) {
    ctx!.fillStyle = "#fff";
    flakes.forEach((f, i) => {
      f.y += f.speed * dt;
      f.x += Math.sin(time * 0.8 + f.phase) * f.sway * dt + 6 * dt;
      if (f.y > h + 10 || f.x > w + 60) {
        flakes[i] = makeFlake(w, h, true);
        return;
      }
      ctx!.globalAlpha = f.alpha * clamp((h - f.y) / 90, 0, 1);
      ctx!.beginPath();
      ctx!.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx!.fill();
    });
  }

  function frame(now: number) {
    const passed = (now - last) / 1000;
    last = now;
    time += passed; // real time, so the fireworks end on time on slow devices
    if (fireworksDue) {
      fireworksDue = false;
      bursts = makeBursts(w);
      markPlayed("fireworks");
    }
    ctx!.clearRect(0, 0, w, h);
    if (!drawFireworks()) bursts = null;
    drawSnow(Math.min(0.05, passed));
    ctx!.globalAlpha = 1;
    raf = flakes.length || bursts ? requestAnimationFrame(frame) : 0;
  }

  /** Draw only while the cover can be seen. */
  function update() {
    const run = onScreen && !document.hidden && w > 0;
    if (run && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    } else if (!run && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  const resize = new ResizeObserver(() => {
    fit();
    update();
  });
  const seen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  });
  fit();
  resize.observe(cover);
  seen.observe(cover);
  document.addEventListener("visibilitychange", update);

  return () => {
    cancelAnimationFrame(raf);
    resize.disconnect();
    seen.disconnect();
    document.removeEventListener("visibilitychange", update);
  };
}
