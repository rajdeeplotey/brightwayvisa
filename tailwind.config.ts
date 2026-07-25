import type { Config } from "tailwindcss";

// Brightway Visa Consultants — "Trusted Navy & Gold", elevated.
// Deep navy = authority/trust; metallic gold = the single warm accent used
// sparingly for CTAs and emphasis. The garish template red is retired; a
// contained "ember" scale survives ONLY inside the flame logo mark so the
// brand stays recognisable. Semantic tokens are HSL CSS variables in
// globals.css so light + dark modes stay in lockstep.
const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#12284C",
          50: "#EEF2F8",
          100: "#D5DEEC",
          200: "#A9BBD6",
          300: "#7B94BC",
          400: "#4B6699",
          500: "#2A4576",
          600: "#1B345E",
          700: "#12284C",
          800: "#0D1E3A",
          900: "#081428",
        },
        gold: {
          DEFAULT: "#C8952B",
          50: "#FBF6E9",
          100: "#F5E9C6",
          200: "#EBD494",
          300: "#E0BE5A",
          400: "#D3A63A",
          500: "#C8952B",
          600: "#A87A1F",
          700: "#855F18",
        },
        // Reserved for the flame logo only — the last trace of the old brand.
        ember: {
          400: "#F6A24B",
          500: "#F0722A",
          600: "#E0451F",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Arial",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "ui-serif",
          "Georgia",
          "Cambria",
          "serif",
        ],
      },
      // 1.25× modular type scale. Heading steps carry tightened tracking +
      // snug leading; `lead` is the loosened intro paragraph.
      fontSize: {
        overline: ["0.78rem", { lineHeight: "1", letterSpacing: "0.14em" }],
        display: [
          "clamp(2.75rem, 1.6rem + 5.2vw, 4.75rem)",
          { lineHeight: "1.02", letterSpacing: "-0.025em" },
        ],
        h1: [
          "clamp(2.25rem, 1.6rem + 2.6vw, 3.25rem)",
          { lineHeight: "1.07", letterSpacing: "-0.02em" },
        ],
        h2: [
          "clamp(1.75rem, 1.3rem + 1.8vw, 2.4rem)",
          { lineHeight: "1.14", letterSpacing: "-0.017em" },
        ],
        h3: ["1.4rem", { lineHeight: "1.25", letterSpacing: "-0.011em" }],
        lead: ["1.1875rem", { lineHeight: "1.65" }],
      },
      maxWidth: {
        prose: "66ch",
      },
      boxShadow: {
        card: "0 1px 2px rgba(18,40,76,0.04), 0 12px 32px -16px rgba(18,40,76,0.20)",
        lift: "0 2px 4px rgba(18,40,76,0.06), 0 20px 44px -18px rgba(18,40,76,0.30)",
        gold: "0 10px 30px -12px rgba(200,149,43,0.55)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 8px)",
        xl2: "1.5rem",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.22, 1, 0.36, 1)",
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
