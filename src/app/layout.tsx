import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import { SITE } from "@/lib/content";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Characterful modern serif for headings — high-contrast, optical sizing on.
// Carries the "trusted advisor / editorial authority" voice.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const siteUrl = "https://brightwayvisa.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Best Visa Consultants in Ludhiana — Brightway Visa Consultants",
    template: `%s · ${SITE.name}`,
  },
  description:
    "The best study visa consultants in Ludhiana. Your trusted partner for Canada, U.S, U.K, Australia and Schengen visas — study, work, visitor, spouse and PR.",
  applicationName: SITE.name,
  keywords: [
    "visa consultants Ludhiana",
    "immigration consultants",
    "study visa",
    "work visa",
    "PR visa",
    "Brightway Visa Consultants",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "Best Visa Consultants in Ludhiana — Brightway Visa Consultants",
    description:
      "Your trusted partner in visa solutions for Canada, U.S, U.K, Australia and Schengen countries.",
    url: siteUrl,
  },
};

// Set the theme + `js` flag before first paint: avoids a flash of the wrong
// theme, and lets scroll-reveal hide content only when JS is actually present.
const themeScript = `
(function(){try{
  var d = document.documentElement;
  d.classList.add('js');
  var t = localStorage.getItem('bw-theme');
  var m = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (t === 'dark' || (!t && m)) d.classList.add('dark');
}catch(e){}})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
