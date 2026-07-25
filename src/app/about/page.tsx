import type { Metadata } from "next";
import { BadgeCheck, ShieldCheck, TrendingUp } from "lucide-react";
import { ABOUT } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading, Eyebrow } from "@/components/ui/section-heading";
import { PageHeader } from "@/components/sections/page-header";
import { StatBand } from "@/components/sections/stat-band";
import { Workflow } from "@/components/sections/workflow";
import { AssessmentForm } from "@/components/sections/assessment-form";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "About Us",
  description: ABOUT.intro.body[0],
};

const PILLAR_ICONS = [BadgeCheck, ShieldCheck, TrendingUp];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About Us"
        eyebrow="About Brightway"
        title="The best study visa consultants in Ludhiana"
        description="Your gateway to a seamless immigration solution — built on expertise, transparency and genuine care for every client."
      />

      {/* Intro + Why choose */}
      <section className="container py-24 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal className="lg:sticky lg:top-28">
            <Eyebrow>{ABOUT.intro.heading}</Eyebrow>
            <h2 className="mt-3 text-h2 text-balance">
              Welcome to Brightway Visa
            </h2>
            <div className="prose-measure mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-muted-foreground">
              {ABOUT.intro.body.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h3 className="text-h3 text-foreground">
              {ABOUT.whyChoose.heading}
            </h3>
            <div className="prose-measure mt-4 space-y-5 leading-relaxed text-muted-foreground">
              {ABOUT.whyChoose.body.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-16">
          <StatBand />
        </div>
      </section>

      {/* Commitment to excellence */}
      <section className="border-y border-border bg-muted/40 py-24 sm:py-28">
        <div className="container">
          <SectionHeading
            eyebrow="Our Commitment to Excellence"
            title="Excellence isn’t a goal — it’s our guiding principle"
            description={ABOUT.commitment.intro}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {ABOUT.commitment.pillars.map((p, i) => {
              const Icon = PILLAR_ICONS[i] ?? BadgeCheck;
              return (
                <Reveal
                  key={p.title}
                  delay={i * 90}
                  className="rounded-2xl border border-border bg-card p-7 shadow-card"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/12 text-gold-600 ring-1 ring-inset ring-gold/15 dark:text-gold-300">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-h3 text-foreground">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Workflow />

      {/* Book a consultancy */}
      <section className="container py-24 sm:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Book Your Free Consultancy</Eyebrow>
            <h2 className="mt-3 text-h2 text-balance">
              Let’s map out your visa journey
            </h2>
            <p className="prose-measure mt-4 text-lead text-muted-foreground">
              Share a few details and our consultants will get back to you to
              arrange a free, no-obligation assessment of your options.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <AssessmentForm />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
