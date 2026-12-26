"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, Menu, X, ArrowRight } from "lucide-react";
import { SITE, NAV } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SEASON } from "@/config/season";
import { useSeason } from "@/components/season/use-season";
import { BarGreeting, BarSanta } from "@/components/season/top-bar";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const season = useSeason();
  const festiveBar = season !== "off" && SEASON.greeting !== "";

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change.
  React.useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40">
      {/* Quiet navy announcement strip — replaces the old red marquee. */}
      <div
        className={cn(
          "hidden bg-navy-800 text-white/80 lg:block",
          season !== "off" && "relative",
          festiveBar && "season-bar"
        )}
      >
        <BarSanta />
        <div className="container flex h-9 items-center justify-center text-[13px] lg:justify-between">
          {festiveBar ? <BarGreeting /> : null}
          {festiveBar && season === "on" ? null : (
            <p
              data-santa-avoid
              className={cn(
                "truncate pr-6 text-white/70",
                festiveBar && "season-swap"
              )}
            >
              {SITE.announcement}
            </p>
          )}
          <div
            data-santa-avoid
            className="hidden shrink-0 items-center gap-5 lg:flex"
          >
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-200"
            >
              <Phone className="h-3.5 w-3.5" /> {SITE.phone}
            </a>
            <a
              href={SITE.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-200"
            >
              <Mail className="h-3.5 w-3.5" /> {SITE.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar — frosted glass once scrolled. */}
      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-border bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/65"
            : "border-transparent bg-background/95"
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-gold transition-all duration-300 ease-spring",
                      active ? "opacity-100" : "opacity-0"
                    )}
                    aria-hidden
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Button
              asChild
              variant="gold"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <Link href="/contact">
                Free Assessment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open ? (
        <div className="border-b border-border bg-background/98 backdrop-blur-md lg:hidden">
          <nav aria-label="Mobile" className="container flex flex-col py-3">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-3 text-base font-medium transition-colors",
                    active
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button asChild variant="gold" className="mt-3">
              <Link href="/contact">Free Assessment</Link>
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
