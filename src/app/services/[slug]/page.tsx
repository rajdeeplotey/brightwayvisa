import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info, ArrowRight } from "lucide-react";
import { VISA_CATEGORIES, getCategory, DISCLAIMER } from "@/lib/visa-data";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/sections/page-header";
import { CountrySelector } from "@/components/sections/country-selector";
import { CtaBand } from "@/components/sections/cta-band";

export function generateStaticParams() {
  return VISA_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.title,
    description: `${category.title} — ${category.tagline}. ${category.intro.split(". ")[0]}.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const others = VISA_CATEGORIES.filter((c) => c.slug !== slug);

  return (
    <>
      <PageHeader
        crumb={category.title}
        eyebrow="Our Services"
        title={category.title}
        description={category.tagline}
      />

      <section className="container py-20 sm:py-24">
        <Reveal className="prose-measure text-lead text-muted-foreground">
          {category.intro}
        </Reveal>

        <Reveal delay={80} className="mt-12">
          <CountrySelector
            countries={category.countries}
            selectorLabel={category.selectorLabel}
          />
        </Reveal>

        {/* Indicative-info disclaimer */}
        <Reveal
          delay={120}
          className="mt-8 flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">{DISCLAIMER}</p>
        </Reveal>
      </section>

      {/* Explore other services */}
      <section className="border-t border-border bg-muted/40 py-20 sm:py-24">
        <div className="container">
          <h2 className="text-h3 text-foreground">Explore other services</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c) => (
              <Link
                key={c.slug}
                href={`/services/${c.slug}`}
                className="group rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-300 ease-spring hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift"
              >
                <h3 className="font-semibold text-foreground">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {c.tagline}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 dark:text-gold-300">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
