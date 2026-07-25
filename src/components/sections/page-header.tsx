import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/section-heading";

/** Compact navy hero used at the top of every inner page. */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumb,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumb: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-hero-aurora bg-grain text-white">
      <div
        aria-hidden
        className="hero-aurora-blob pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(200,149,43,0.22), transparent 62%)",
        }}
      />
      <div className="container relative py-16 sm:py-20">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-sm text-white/50"
        >
          <Link href="/" className="transition-colors hover:text-gold-200">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white/80">{crumb}</span>
        </nav>
        {eyebrow ? (
          <Eyebrow className="mt-6 text-gold-300">{eyebrow}</Eyebrow>
        ) : null}
        <h1 className="mt-3 max-w-3xl text-h1 text-balance text-white">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-lead text-white/70">{description}</p>
        ) : null}
      </div>
    </section>
  );
}
