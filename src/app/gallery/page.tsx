import type { Metadata } from "next";
import { BadgeCheck, Stamp, Facebook, ArrowUpRight } from "lucide-react";
import { GALLERY, DESTINATIONS, SITE } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Gallery",
  description: GALLERY.intro,
};

// Labels align with the DESTINATIONS order in content.ts
// (Canada, Australia, United Kingdom, U.S.A, Europe, New Zealand).
const VISA_TYPES = [
  "Super Visa",
  "Permanent Residency",
  "Student Spouse Visa",
  "Study Abroad",
  "Visitor Visa",
  "Study Abroad",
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

        {/* Facebook — where the real photos & success stories live */}
        <Reveal
          delay={120}
          className="mt-12 flex flex-col items-center gap-5 rounded-2xl border border-border bg-card p-8 text-center shadow-card sm:flex-row sm:justify-between sm:text-left"
        >
          <div className="flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1877F2]/12 text-[#1877F2]">
              <Facebook className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-h3 text-foreground">See more on Facebook</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fresh visa approvals and student send-offs are posted to our
                official page.
              </p>
            </div>
          </div>
          <Button asChild variant="primary" className="shrink-0">
            <a
              href={SITE.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit our Facebook page{" "}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
        </Reveal>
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
