import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Fraunces } from "next/font/google";
import { SITE } from "@/lib/content";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BeforeFooter } from "@/components/season/before-footer";
import { seasonScript } from "@/lib/season";
import "./globals.css";
import "@/components/season/season.css";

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
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-52QWXSMJ');`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {seasonScript ? (
          <script dangerouslySetInnerHTML={{ __html: seasonScript }} />
        ) : null}
      </head>
      <body className="min-h-screen bg-background font-sans">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-52QWXSMJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <BeforeFooter />
        <SiteFooter />
      </body>
    </html>
  );
}
