import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SITE } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CtaBand({
  title = "Ready to start your journey abroad?",
  body = "Book a free consultancy with the best visa consultants in Ludhiana. We’ll assess your options and map out the clearest path — study, work, visit or settle.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section data-cta-band className="container py-20 sm:py-24">
      <Reveal className="relative overflow-hidden rounded-[1.75rem] border border-gold/20 bg-navy-800 px-6 py-14 text-center text-white shadow-lift sm:px-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grain opacity-50"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-16 top-0 h-72 w-72 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(200,149,43,0.22), transparent 62%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-h2 text-balance text-white">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lead text-white/70">{body}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link href="/contact">
                Free Assessment <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/25 bg-white/[0.03] text-white hover:border-white/40 hover:bg-white/10"
            >
              <a href={SITE.phoneHref}>
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
