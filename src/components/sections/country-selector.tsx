"use client";

import * as React from "react";
import { FileText, CheckCircle2, Clock, Info, ChevronDown } from "lucide-react";
import type { CountryInfo } from "@/lib/visa-data";
import { cn } from "@/lib/utils";

/**
 * Interactive destination picker for a visa category. Pills on desktop, a
 * native <select> on mobile (both drive the same state). Shows the selected
 * country's overview, eligibility / documents, processing time and notes.
 */
export function CountrySelector({
  countries,
  selectorLabel,
}: {
  countries: CountryInfo[];
  selectorLabel: string;
}) {
  const [i, setI] = React.useState(0);
  const active = countries[i] ?? countries[0];
  const single = countries.length === 1;

  return (
    <div>
      {!single ? (
        <>
          <p className="text-overline font-semibold uppercase text-gold-600 dark:text-gold-300">
            {selectorLabel}
          </p>

          {/* Mobile: native select */}
          <div className="relative mt-3 sm:hidden">
            <select
              aria-label={selectorLabel}
              value={i}
              onChange={(e) => setI(Number(e.target.value))}
              className="w-full appearance-none rounded-xl border border-input bg-background px-4 py-3 text-sm font-medium text-foreground shadow-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
            >
              {countries.map((c, idx) => (
                <option key={c.country} value={idx}>
                  {c.country}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          </div>

          {/* Desktop: pill row */}
          <div
            role="tablist"
            aria-label={selectorLabel}
            className="mt-3 hidden flex-wrap gap-2 sm:flex"
          >
            {countries.map((c, idx) => {
              const selected = idx === i;
              return (
                <button
                  key={c.country}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setI(idx)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ease-spring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    selected
                      ? "border-gold bg-gold text-navy-900 shadow-gold"
                      : "border-border bg-card text-muted-foreground hover:border-gold/40 hover:text-foreground"
                  )}
                >
                  <span aria-hidden>{c.flag}</span>
                  {c.country}
                </button>
              );
            })}
          </div>
        </>
      ) : null}

      {/* Panel */}
      <div
        className={cn(
          "rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8",
          single ? "mt-0" : "mt-6"
        )}
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden>
            {active.flag}
          </span>
          <h3 className="text-h3 text-foreground">{active.country}</h3>
        </div>

        {active.overview ? (
          <p className="prose-measure mt-4 leading-relaxed text-muted-foreground">
            {active.overview}
          </p>
        ) : null}

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {active.eligibility?.length ? (
            <Panel icon={CheckCircle2} title="Main eligibility">
              <ul className="space-y-2.5">
                {active.eligibility.map((e) => (
                  <Item key={e}>{e}</Item>
                ))}
              </ul>
            </Panel>
          ) : null}

          {active.documents?.length ? (
            <Panel icon={FileText} title="Documents required">
              <ul className="space-y-2.5">
                {active.documents.map((d) => (
                  <Item key={d}>{d}</Item>
                ))}
              </ul>
            </Panel>
          ) : null}
        </div>

        {active.processingTime ? (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-gold/25 bg-gold/[0.06] p-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600 dark:text-gold-300" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                Estimated processing time
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {active.processingTime}
              </p>
            </div>
          </div>
        ) : null}

        {active.note ? (
          <div className="mt-4 flex items-start gap-3 rounded-xl bg-muted/60 p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">{active.note}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Panel({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Icon className="h-4 w-4 text-gold-600 dark:text-gold-300" />
        {title}
      </p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
      <span
        aria-hidden
        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/70"
      />
      <span>{children}</span>
    </li>
  );
}
