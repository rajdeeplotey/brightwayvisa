import type { Metadata } from "next";
import { BadgeCheck, Stamp } from "lucide-react";
import { GALLERY, DESTINATIONS } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Gallery",
  description: GALLERY.intro,
};

const VISA_TYPES = [
  "Study Visa",
  "Work Permit",
  "Permanent Residency",
  "Visitor Visa",
  "Spouse Visa",
  "Super Visa",
];

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        crumb="Gallery"
        eyebrow={GALLERY.eyebrow}
        title="Ludhiana’s top visa consultants"
        description={GALLERY.intro}
      />

      {/* Decorative success tiles — a consistent treatment standing in for
          real client photos (drop real imagery in later, same frames). */}
      <section className="container py-24 sm:py-28">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d, i) => (
            <Reveal
              key={d.name}
              delay={(i % 3) * 80}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-navy-800 shadow-card ring-1 ring-inset ring-white/5"
            >
              <div className="absolute inset-0 bg-hero-aurora opacity-90" />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-grain opacity-50"
              />
              <div className="relative flex h-full flex-col justify-between p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-4xl" aria-hidden>
                    {d.flag}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success ring-1 ring-inset ring-success/25">
                    <BadgeCheck className="h-3.5 w-3.5" /> Approved
                  </span>
                </div>
                <div>
                  <p className="flex items-center gap-2 text-overline font-semibold uppercase text-gold-300">
                    <Stamp className="h-4 w-4" /> {VISA_TYPES[i] ?? "Visa"}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold">
                    {d.name}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Success-story narrative blocks */}
      <section className="border-y border-border bg-muted/40 py-24 sm:py-28">
        <div className="container">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-h2 text-balance">{GALLERY.heading}</h2>
          </Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {GALLERY.blocks.map((b, i) => (
              <Reveal
                key={b.title}
                delay={(i % 2) * 80}
                className="border-l-2 border-gold/40 pl-6"
              >
                <h3 className="text-h3 text-foreground">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {b.body}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="prose-measure mx-auto mt-14 space-y-5 text-center text-lead text-muted-foreground">
            <p>{GALLERY.outro}</p>
            <p className="font-medium text-foreground">{GALLERY.cta}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
