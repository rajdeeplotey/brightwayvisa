import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Youtube,
  Instagram,
  Twitter,
} from "lucide-react";
import { SITE, NAV } from "@/lib/content";
import { Logo } from "@/components/layout/logo";

const SOCIAL_ICON = { Facebook, Youtube, Instagram, Twitter } as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-900 text-white/70">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(200,149,43,0.18), transparent 62%)",
        }}
      />
      <div className="container relative py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + mission */}
          <div className="lg:col-span-1">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Your trusted partner in visa solutions for Canada, U.S, U.K,
              Australia and Schengen countries.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {SITE.social.map((s) => {
                const Icon =
                  SOCIAL_ICON[s.icon as keyof typeof SOCIAL_ICON] ?? Facebook;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-white/70 ring-1 ring-inset ring-white/10 transition-colors hover:bg-gold hover:text-navy-900"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/60 transition-colors hover:text-gold-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact Info
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span className="text-white/60">{SITE.address}</span>
              </li>
              {SITE.phones.map((p) => (
                <li key={p.href} className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <a
                    href={p.href}
                    className="tnum text-white/60 transition-colors hover:text-gold-200"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <a
                  href={SITE.emailHref}
                  className="text-white/60 transition-colors hover:text-gold-200"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Open hours */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Open Hours
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              {SITE.hours.map((h) => (
                <li key={h.days} className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <span className="text-white/60">
                    <span className="block text-white/80">{h.days}</span>
                    <span className="tnum">{h.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
          <p>Ludhiana · Amritsar · Jalandhar · Patiala · Mohali</p>
        </div>
      </div>
    </footer>
  );
}
