import Link from "next/link";
import {
  Luggage,
  HeartHandshake,
  Landmark,
  Users,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
import { VISA_CATEGORIES } from "@/lib/visa-data";
import { Reveal } from "@/components/ui/reveal";

const ICONS: Record<string, React.ElementType> = {
  Luggage,
  HeartHandshake,
  Landmark,
  Users,
  GraduationCap,
};

export function ServicesGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {VISA_CATEGORIES.map((c, i) => {
        const Icon = ICONS[c.icon] ?? Luggage;
        return (
          <Reveal
            key={c.slug}
            delay={(i % 3) * 80}
            className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 ease-spring hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/12 text-gold-600 ring-1 ring-inset ring-gold/15 dark:text-gold-300">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="relative mt-5 text-h3 text-foreground">{c.title}</h3>
            <p className="relative mt-1 text-sm font-medium text-gold-600 dark:text-gold-300">
              {c.tagline}
            </p>
            <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {c.intro.split(". ")[0]}.
            </p>
            <Link
              href={`/services/${c.slug}`}
              className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 transition-colors hover:text-gold-700 dark:text-gold-300"
              aria-label={`Read more about ${c.title}`}
            >
              Read More
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
