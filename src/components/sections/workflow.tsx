import {
  Compass,
  Globe2,
  FolderCheck,
  SendHorizontal,
  BadgeCheck,
  PlaneTakeoff,
} from "lucide-react";
import { WORKFLOW } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";

const ICONS = [
  Compass,
  Globe2,
  FolderCheck,
  SendHorizontal,
  BadgeCheck,
  PlaneTakeoff,
];

/** BVC six-step workflow as a connected, numbered path. */
export function Workflow() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grain opacity-60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(200,149,43,0.16), transparent 62%)",
        }}
      />
      <div className="container relative">
        <Reveal className="flex flex-col items-center gap-3 text-center">
          <Eyebrow className="text-gold-300">The BVC Workflow</Eyebrow>
          <h2 className="text-h2 text-white">
            A clear path — from first call to boarding pass
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW.map((step, i) => {
            const Icon = ICONS[i] ?? Compass;
            return (
              <Reveal
                as="li"
                key={step}
                delay={i * 70}
                className="group relative flex gap-4"
              >
                <div className="flex flex-col items-center">
                  <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-gold-200 ring-1 ring-inset ring-white/12 transition-colors duration-300 group-hover:bg-gold group-hover:text-navy-900">
                    <Icon className="h-5 w-5" />
                  </span>
                  {i < WORKFLOW.length - 1 ? (
                    <span
                      aria-hidden
                      className="mt-2 hidden w-px flex-1 bg-gradient-to-b from-white/15 to-transparent lg:block"
                    />
                  ) : null}
                </div>
                <div className="pt-1">
                  <span className="tnum text-overline font-semibold text-gold-300">
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {step}
                  </h3>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
