import type { Metadata } from "next";
import {
  MessageSquare,
  FileText,
  ClipboardCheck,
  UserCheck,
  BellRing,
  LifeBuoy,
} from "lucide-react";
import { SERVICES_PAGE, SERVICES_INCLUDE } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Eyebrow } from "@/components/ui/section-heading";
import { PageHeader } from "@/components/sections/page-header";
import { ServicesGrid } from "@/components/sections/services-grid";
import { StatBand } from "@/components/sections/stat-band";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Comprehensive visa consulting services — spouse, visitor, PR, work, super and study visas — with end-to-end application support.",
};

const INCLUDE_ICONS = [
  MessageSquare,
  FileText,
  ClipboardCheck,
  UserCheck,
  BellRing,
  LifeBuoy,
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumb="Our Services"
        eyebrow="Visa consulting services"
        title="Unlocking your world"
        description="A comprehensive range of visa consulting services for individuals and businesses alike — tailored to your specific needs."
      />

      {/* Intro */}
      <section className="container py-24 sm:py-28">
        <Reveal className="prose-measure mx-auto space-y-5 text-center text-lead text-muted-foreground">
          {SERVICES_PAGE.body.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </Reveal>

        <div className="mt-16">
          <SectionHeading
            eyebrow="What we help with"
            title="Visa categories we specialise in"
            className="mb-14"
          />
          <ServicesGrid />
        </div>
      </section>

      {/* Our services include */}
      <section className="border-y border-border bg-muted/40 py-24 sm:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Our Services Include"
            title="End-to-end support, at every step"
            description="From the first consultation to life after approval — we stay with you the whole way."
          />
          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {SERVICES_INCLUDE.map((s, i) => {
              const Icon = INCLUDE_ICONS[i] ?? MessageSquare;
              return (
                <Reveal
                  key={s.title}
                  delay={(i % 2) * 90}
                  className="flex gap-5"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-card text-gold-600 shadow-card ring-1 ring-inset ring-gold/15 dark:text-gold-300">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-h3 text-foreground">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">
                      {s.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container py-24 sm:py-28">
        <div className="mb-8 text-center">
          <Eyebrow>Why Choose Brightway Visa Consultants</Eyebrow>
        </div>
        <StatBand />
      </section>

      <CtaBand />
    </>
  );
}
