"use client";

import * as React from "react";
import { SITE } from "@/lib/content";
import { cn } from "@/lib/utils";

// Facebook's Page plugin renders at a fixed max of 500px. To present it wider,
// we render at that native width and scale the whole widget up to fill its
// container (measured with a ResizeObserver), so it stays crisp-proportioned
// and still shrinks on mobile.
const BASE_WIDTH = 500;

export function FacebookEmbed({
  className,
  height = 780,
  maxWidth = 760,
}: {
  className?: string;
  /** Native plugin content height (before scaling). */
  height?: number;
  /** Widest the scaled feed is allowed to grow to. */
  maxWidth?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      setScale(Math.min(w, maxWidth) / BASE_WIDTH);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [maxWidth]);

  const src =
    `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
      SITE.facebookHref
    )}` +
    `&tabs=timeline&width=${BASE_WIDTH}&height=${height}` +
    `&small_header=false&adapt_container_width=false&hide_cover=false&show_facepile=true`;

  return (
    <div
      ref={ref}
      className={cn("mx-auto w-full", className)}
      style={{ maxWidth }}
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-card"
        style={{ height: height * scale }}
      >
        <iframe
          src={src}
          title="Brightway Visa Consultants on Facebook"
          width={BASE_WIDTH}
          height={height}
          loading="lazy"
          allow="encrypted-media; clipboard-write; picture-in-picture; web-share"
          className="absolute left-0 top-0 block"
          style={{
            border: "none",
            overflow: "hidden",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        />
      </div>
    </div>
  );
}
