import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Brightway wordmark. The flame mark keeps a contained ember gradient — the
 * last trace of the old brand red — seated in a navy tile with a gold ring.
 * `tone="light"` is for dark backgrounds (the hero/footer); default is for
 * the light header.
 */
export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href="/"
      aria-label="Brightway Visa Consultants — home"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-800 shadow-card ring-1 ring-inset ring-gold/30">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 transition-transform duration-300 ease-spring group-hover:-translate-y-0.5"
          aria-hidden
        >
          <defs>
            <linearGradient id="flame" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#E0451F" />
              <stop offset="55%" stopColor="#F0722A" />
              <stop offset="100%" stopColor="#F6A24B" />
            </linearGradient>
          </defs>
          <path
            fill="url(#flame)"
            d="M13.5 2.2c.3 2.5-.9 3.9-2.2 5.2-1.4 1.4-3 2.9-3 5.6a5.7 5.7 0 0 0 11.4.3c0-2-.9-3.6-1.9-4.7-.3 1-1 1.7-1.9 2 .6-2-.2-4.1-1.4-5.6-.9-1.1-2-1.9-2.9-3 .1.7.2 1.4.3 2z"
          />
          <path
            fill="#FBE3C0"
            opacity="0.85"
            d="M12 12.4c.9 0 1.9 1 1.9 2.4a1.9 1.9 0 0 1-3.8 0c0-1.1.6-1.8 1.1-2.3.3.6.5 1 .8 1.3z"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-semibold tracking-tight",
            tone === "light" ? "text-white" : "text-foreground"
          )}
        >
          Brightway
        </span>
        <span
          className={cn(
            "text-[0.62rem] font-semibold uppercase tracking-[0.18em]",
            tone === "light" ? "text-white/55" : "text-muted-foreground"
          )}
        >
          Visa Consultants
        </span>
      </span>
    </Link>
  );
}
