import { WHY_STATS } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/** The "Why Brightway" stat strip — refined, tabular figures. */
export function StatBand({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-card md:grid-cols-4",
        className
      )}
    >
      {WHY_STATS.map((s, i) => (
        <Reveal
          key={s.label}
          delay={i * 80}
          className="flex flex-col items-center gap-1 bg-card px-4 py-8 text-center"
        >
          <span className="tnum font-display text-4xl font-semibold text-gold-gradient">
            {s.value}
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            {s.label}
          </span>
        </Reveal>
      ))}
    </div>
  );
}
