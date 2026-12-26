import { Quote } from "lucide-react";
import {
  HOME_INTRO,
  WHY_BRIGHTWAY,
  MISSION,
  SITE,
} from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Eyebrow } from "@/components/ui/section-heading";
import { Hero } from "@/components/sections/hero";
import { StatBand } from "@/components/sections/stat-band";
import { ServicesGrid } from "@/components/sections/services-grid";
import { Workflow } from "@/components/sections/workflow";
import { CtaBand } from "@/components/sections/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Intro + why + director */}
      <section className="container py-24 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <Eyebrow>Welcome to Brightway</Eyebrow>
            <h2 className="mt-3 text-h2 text-balance">
              {WHY_BRIGHTWAY.heading}
            </h2>
            <div className="prose-measure mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
              {HOME_INTRO.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p>{WHY_BRIGHTWAY.body}</p>
            </div>
          </div>

          {/* Director quote card */}
          <Reveal
            delay={120}
            className="relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-card lg:sticky lg:top-28"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gold/10 blur-2xl"
            />
            <Quote className="h-8 w-8 text-gold-400" />
            <p className="mt-4 text-lead text-foreground">
              {WHY_BRIGHTWAY.directorQuote}
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-800 font-display text-lg font-semibold text-gold-200">
                {SITE.director.name
                  .split(" ")
                  .slice(-2)
                  .map((n) => n[0])
                  .join("")}
              </span>
              <div className="leading-tight">
                <p className="font-semibold text-foreground">
                  {SITE.director.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {SITE.director.role} · {WHY_BRIGHTWAY.agencyLabel}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16">
          <StatBand />
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-border bg-muted/40 py-24 sm:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Top-rated visa consultants in India"
            title="Our visa services"
            description="Whether you plan to study, work, visit or settle abroad, our consultants guide you through every step of the process."
          />
          <div className="mt-14">
            <ServicesGrid festive />
          </div>
        </div>
      </section>

      <Workflow />

      {/* Mission */}
      <section className="container py-24 sm:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">{MISSION.heading}</Eyebrow>
          <p className="mt-6 text-balance font-display text-2xl font-medium leading-snug text-foreground sm:text-[1.75rem]">
            “{MISSION.body}”
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
