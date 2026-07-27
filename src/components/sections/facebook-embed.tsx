import { SITE } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Facebook Page plugin (timeline feed). Uses the plain plugins/page.php
 * iframe — no Facebook JS SDK, so no extra script weight. Lazy-loaded and
 * height-fixed to avoid layout shift. The plugin renders at up to 500px wide
 * and adapts down to its container on smaller screens.
 */
export function FacebookEmbed({
  className,
  height = 640,
}: {
  className?: string;
  height?: number;
}) {
  const src =
    `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
      SITE.facebookHref
    )}` +
    `&tabs=timeline&width=500&height=${height}` +
    `&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[500px] overflow-hidden rounded-2xl border border-border bg-white shadow-card",
        className
      )}
    >
      <iframe
        src={src}
        title="Brightway Visa Consultants on Facebook"
        width={500}
        height={height}
        loading="lazy"
        allow="encrypted-media; clipboard-write; picture-in-picture; web-share"
        className="block w-full"
        style={{ border: "none", overflow: "hidden" }}
      />
    </div>
  );
}
