import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Brightway wordmark — the client's real logo (flame + "Brightway / Visa
 * Consultants Pvt. Ltd"). Two pre-rendered variants: dark-text for light
 * surfaces (header), white for dark surfaces (footer/hero). `tone="light"`
 * selects the white variant.
 */
export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const src = tone === "light" ? "/brightway-logo-light.png" : "/brightway-logo.png";
  return (
    <Link
      href="/"
      aria-label="Brightway Visa Consultants Pvt. Ltd — home"
      className={cn(
        "inline-flex items-center rounded-lg transition-transform duration-300 ease-spring hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Brightway Visa Consultants Pvt. Ltd"
        width={371}
        height={106}
        className="h-10 w-auto"
        decoding="async"
      />
    </Link>
  );
}
