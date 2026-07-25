import Link from "next/link";
import {
  Heart,
  Luggage,
  Home,
  Briefcase,
  Users,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

const ICONS: Record<string, React.ElementType> = {
  "spouse-visa": Heart,
  "visitor-visa": Luggage,
  "permanent-residency": Home,
  "work-visa": Briefcase,
  "super-visa": Users,
  "study-visa": GraduationCap,
};

export function ServicesGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s, i) => {
        const Icon = ICONS[s.slug] ?? Luggage;
        return (
          <Reveal
            key={s.slug}
            delay={(i % 3) * 80}
            className="group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 ease-spring hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift"
          >
            {/* Hover wash */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/12 text-gold-600 ring-1 ring-inset ring-gold/15 dark:text-gold-300">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="relative mt-5 text-h3 text-foreground">{s.title}</h3>
            <p className="relative mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              {s.body}
            </p>
            <Link
              href="/services"
              className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 transition-colors hover:text-gold-700 dark:text-gold-300"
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
