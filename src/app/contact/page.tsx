import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Facebook,
  Youtube,
  Instagram,
  Twitter,
  ArrowUpRight,
} from "lucide-react";
import { CONTACT, SITE } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { PageHeader } from "@/components/sections/page-header";
import { AssessmentForm } from "@/components/sections/assessment-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: CONTACT.body,
};

const SOCIAL_ICON = { Facebook, Youtube, Instagram, Twitter } as const;
// iwloc=near opens the business info-window (their listing card), z sets zoom.
const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  SITE.mapQuery
)}&t=m&z=16&iwloc=near&output=embed`;

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact Us"
        eyebrow="Get in touch"
        title={CONTACT.heading}
        description={CONTACT.body}
      />

      <section className="container py-24 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Contact details */}
          <div className="space-y-6">
            <Reveal>
              <Eyebrow>Reach us</Eyebrow>
              <h2 className="mt-3 text-h2 text-balance">
                We’d love to hear from you
              </h2>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={MapPin} title="Location">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {SITE.address}
                </p>
              </InfoCard>

              <InfoCard icon={Clock} title="Opening Hours">
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  {SITE.hours.map((h) => (
                    <li key={h.days}>
                      <span className="block font-medium text-foreground">
                        {h.days}
                      </span>
                      <span className="tnum">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </InfoCard>

              <InfoCard icon={Phone} title="Contact Number">
                <ul className="space-y-1.5 text-sm">
                  {SITE.phones.map((p) => (
                    <li key={p.href}>
                      <a
                        href={p.href}
                        className="tnum text-muted-foreground transition-colors hover:text-gold-600"
                      >
                        {p.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </InfoCard>

              <InfoCard icon={Mail} title="Email">
                <a
                  href={SITE.emailHref}
                  className="text-sm text-muted-foreground transition-colors hover:text-gold-600"
                >
                  {SITE.email}
                </a>
                <div className="mt-4 flex items-center gap-2">
                  {SITE.social.map((s) => {
                    const Icon =
                      SOCIAL_ICON[s.icon as keyof typeof SOCIAL_ICON] ??
                      Facebook;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        aria-label={s.label}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-gold hover:text-navy-900"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </InfoCard>
            </div>

            {/* Map */}
            <Reveal
              delay={120}
              className="overflow-hidden rounded-2xl border border-border shadow-card"
            >
              <iframe
                src={mapSrc}
                title="Brightway Visa Consultants location on the map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full grayscale-[0.2] dark:opacity-90"
              />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  SITE.mapQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 border-t border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold-600 dark:text-gold-300" />
                  Open in Google Maps
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </a>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={80} className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-border bg-card p-1 shadow-lift">
              <div className="rounded-[calc(1rem-2px)] bg-gradient-to-b from-gold/[0.06] to-transparent p-5 sm:p-6">
                <h2 className="text-h3 text-foreground">
                  Book Your Free Consultancy
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Tell us where you’d like to go — we’ll take it from there.
                </p>
                <AssessmentForm tone="plain" className="mt-6" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/12 text-gold-600 ring-1 ring-inset ring-gold/15 dark:text-gold-300">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
      <div className="mt-1.5">{children}</div>
    </Reveal>
  );
}
