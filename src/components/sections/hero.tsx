import Link from "next/link";
import { Plane, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO, DESTINATIONS, WHY_STATS } from "@/lib/content";
import { CoverScene } from "@/components/season/cover-scene";

// Destination nodes placed on the route-map SVG (viewBox 0 0 520 480).
// Arcs are drawn from the Ludhiana origin out to each — the signature moment.
const ORIGIN = { x: 250, y: 252 };
const NODES = [
  { name: "Canada", x: 70, y: 74, delay: 0.5 },
  { name: "U.K", x: 250, y: 48, delay: 0.72 },
  { name: "Europe", x: 434, y: 100, delay: 0.94 },
  { name: "U.S.A", x: 66, y: 250, delay: 1.16 },
  { name: "Australia", x: 452, y: 374, delay: 1.38 },
  { name: "New Zealand", x: 212, y: 432, delay: 1.6 },
];

// Quadratic arc from origin to a node, bowed outward for a great-circle feel.
function arc(x: number, y: number) {
  const mx = (ORIGIN.x + x) / 2;
  const my = (ORIGIN.y + y) / 2;
  const dx = x - ORIGIN.x;
  const dy = y - ORIGIN.y;
  const len = Math.hypot(dx, dy) || 1;
  const bow = 0.26 * len;
  const cx = mx - (dy / len) * bow;
  const cy = my + (dx / len) * bow;
  return `M${ORIGIN.x},${ORIGIN.y} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x},${y}`;
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-hero-aurora bg-grain text-white">
      {/* Drifting aurora light-fields (decorative). */}
      <div
        aria-hidden
        className="hero-aurora-blob pointer-events-none absolute -left-24 -top-24 h-[32rem] w-[32rem] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(200,149,43,0.28), transparent 62%)",
        }}
      />
      <div
        aria-hidden
        className="hero-aurora-blob pointer-events-none absolute -right-16 top-10 h-[30rem] w-[30rem] rounded-full opacity-60 blur-3xl"
        style={{
          animationDelay: "-9s",
          background:
            "radial-gradient(circle at center, rgba(75,102,153,0.45), transparent 60%)",
        }}
      />

      <div className="container relative grid items-center gap-14 py-20 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        {/* ── Copy column ─────────────────────────────────────────── */}
        <div className="max-w-xl">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3.5 py-1.5 text-overline font-semibold uppercase text-gold-200 ring-1 ring-inset ring-white/15 backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-300" />
            </span>
            {HERO.eyebrow}
          </span>

          <h1
            className="animate-fade-up mt-6 text-display font-medium text-white"
            style={{ animationDelay: "80ms" }}
          >
            {HERO.titleLead}{" "}
            <span className="text-gold-gradient">{HERO.titleAccent}</span>{" "}
            {HERO.titleTail}
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-prose text-lead text-white/72"
            style={{ animationDelay: "160ms" }}
          >
            {HERO.body}
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "240ms" }}
          >
            <Button asChild variant="gold" size="lg">
              <Link href="/contact">
                {HERO.primaryCta} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 bg-white/[0.03] text-white hover:border-white/40 hover:bg-white/10"
            >
              <Link href="/contact">{HERO.secondaryCta}</Link>
            </Button>
          </div>

          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-2"
            style={{ animationDelay: "320ms" }}
          >
            <span className="text-sm text-white/45">We handle:</span>
            {DESTINATIONS.map((d) => (
              <span
                key={d.name}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1 text-sm text-white/85 ring-1 ring-inset ring-white/10"
              >
                <span aria-hidden>{d.flag}</span> {d.name}
              </span>
            ))}
          </div>
        </div>

        {/* ── Route-map visual ────────────────────────────────────── */}
        <div
          className="animate-fade-up relative mx-auto w-full max-w-md lg:max-w-none"
          style={{ animationDelay: "180ms" }}
        >
          <div className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 shadow-lift backdrop-blur-sm">
            <div className="bg-dots pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-[0.04]" />
            <svg
              viewBox="0 0 520 500"
              role="img"
              aria-label="Flight routes from Ludhiana to Canada, the U.K, Europe, the U.S.A, Australia and New Zealand"
              className="relative w-full"
            >
              <defs>
                <linearGradient id="arcgrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E0BE5A" />
                  <stop offset="100%" stopColor="#C8952B" />
                </linearGradient>
              </defs>

              {NODES.map((n) => (
                <path
                  key={`arc-${n.name}`}
                  d={arc(n.x, n.y)}
                  pathLength={1}
                  fill="none"
                  stroke="url(#arcgrad)"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeOpacity={0.7}
                  className="arc-path"
                  style={{ animationDelay: `${n.delay}s` }}
                />
              ))}

              {NODES.map((n) => (
                <g key={`node-${n.name}`}>
                  <circle cx={n.x} cy={n.y} r={4.5} fill="#F5E9C6" />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={9}
                    fill="none"
                    stroke="#E0BE5A"
                    strokeOpacity={0.4}
                  />
                  <text
                    x={n.x}
                    y={n.y - 15}
                    textAnchor="middle"
                    fill="#ffffff"
                    fillOpacity={0.82}
                    style={{ font: "600 15px var(--font-sans)" }}
                  >
                    {n.name}
                  </text>
                </g>
              ))}

              {/* Origin — Ludhiana */}
              <circle cx={ORIGIN.x} cy={ORIGIN.y} r={7} fill="#C8952B" />
              <circle
                cx={ORIGIN.x}
                cy={ORIGIN.y}
                r={14}
                fill="none"
                stroke="#C8952B"
                strokeOpacity={0.5}
              />
              <text
                x={ORIGIN.x}
                y={ORIGIN.y + 32}
                textAnchor="middle"
                fill="#ffffff"
                style={{ font: "700 15px var(--font-sans)" }}
              >
                Ludhiana
              </text>
            </svg>

            <span className="animate-float pointer-events-none absolute right-8 top-8 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-navy-900 shadow-gold">
              <Plane className="h-5 w-5 -rotate-45" />
            </span>
          </div>

          {/* Frosted trust chip overlapping the panel */}
          <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl border border-white/12 bg-navy-800/80 px-4 py-3 shadow-lift backdrop-blur-md">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-gold-200">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="tnum text-lg font-semibold text-white">
                {WHY_STATS[1].value}
              </p>
              <p className="text-xs text-white/60">{WHY_STATS[1].label}</p>
            </div>
          </div>
        </div>
      </div>

      <CoverScene />
    </section>
  );
}
