import * as React from "react";
import Link from "next/link";
import {
  Luggage,
  HeartHandshake,
  Landmark,
  Users,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
import { SEASON } from "@/config/season";
import { VISA_CATEGORIES } from "@/lib/visa-data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { Holly } from "@/components/season/art";
import { SeasonOnly } from "@/components/season/season-only";
import { SnowCap } from "@/components/season/snow-cap";

const ICONS: Record<string, React.ElementType> = {
  Luggage,
  HeartHandshake,
  Landmark,
  Users,
  GraduationCap,
};

interface CardProps extends React.HTMLAttributes<HTMLElement> {
  index: number;
  icon: React.ReactNode;
  title: string;
  tagline: string;
  text: string;
  href: string;
  linkText: string;
  linkLabel?: string;
}

function Card({
  index,
  icon,
  title,
  tagline,
  text,
  href,
  linkText,
  linkLabel,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Reveal
      delay={(index % 3) * 80}
      className={cn(
        "group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 ease-spring hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift",
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
      <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/12 text-gold-600 ring-1 ring-inset ring-gold/15 dark:text-gold-300">
        {icon}
      </span>
      <h3 className="relative mt-5 text-h3 text-foreground">{title}</h3>
      <p className="relative mt-1 text-sm font-medium text-gold-600 dark:text-gold-300">
        {tagline}
      </p>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {text}
      </p>
      <Link
        href={href}
        className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 transition-colors hover:text-gold-700 dark:text-gold-300"
        aria-label={linkLabel}
      >
        {linkText}
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </Reveal>
  );
}

/** `festive` adds the New Year touches (home page only, in season only). */
export function ServicesGrid({ festive = false }: { festive?: boolean }) {
  const season = festive && SEASON.on;
  const count = VISA_CATEGORIES.length;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {VISA_CATEGORIES.map((c, i) => {
        const Icon = ICONS[c.icon] ?? Luggage;
        return (
          <Card
            key={c.slug}
            index={i}
            icon={<Icon className="h-6 w-6" />}
            title={c.title}
            tagline={c.tagline}
            text={`${c.intro.split(". ")[0]}.`}
            href={`/services/${c.slug}`}
            linkText="Read More"
            linkLabel={`Read more about ${c.title}`}
          >
            {season ? <CardSnow index={i} /> : null}
          </Card>
        );
      })}
      {season && SEASON.greetingCard && SEASON.greeting ? (
        <SeasonOnly>
          <GreetingCard index={count} />
        </SeasonOnly>
      ) : null}
    </div>
  );
}

function CardSnow({ index }: { index: number }) {
  if (!SEASON.snowOnCards) return null;
  return (
    <SeasonOnly>
      <SnowCap
        seed={(index + 1) * 2.3 + 1}
        up={6}
        down={4.5}
        inset={12}
        taper={22}
      />
    </SeasonOnly>
  );
}

// [from the right edge in px, from the top in %, size in px]
const DOTS = [
  [108, 8, 10],
  [52, 21, 6],
  [74, 45, 8],
  [32, 71, 6],
  [148, 86, 8],
  [45, 89, 5],
];

/** A greeting, not a service: it only ever fills an empty last place. */
function GreetingCard({ index }: { index: number }) {
  const tail = SEASON.greetingTail;
  return (
    <Card
      index={index}
      data-nosnippet=""
      className={cn(
        "season-only",
        index % 2 === 0 && "sm:max-lg:hidden",
        index % 3 === 0 && "lg:hidden"
      )}
      icon={<Holly className="h-auto w-[34px]" />}
      title={SEASON.greeting}
      tagline={tail.charAt(0).toUpperCase() + tail.slice(1)}
      text="Thank you for trusting us with your plans this year. We wish you and your family health, joy and success in the new year."
      href="/contact"
      linkText="Start your 2027 plan"
    >
      <span aria-hidden className="season-dots pointer-events-none">
        {DOTS.map(([right, top, size]) => (
          <i
            key={right}
            style={{ right, top: `${top}%`, width: size, height: size }}
          />
        ))}
      </span>
      <CardSnow index={index} />
    </Card>
  );
}
