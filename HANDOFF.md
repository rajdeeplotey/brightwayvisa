# Brightway Visa Consultants — developer handoff

Marketing site for **Brightway Visa Consultants Pvt. Ltd** (Ludhiana, Punjab).
Replaces the client's old WordPress site.

- **Live:** https://brightwayvisa.com and https://www.brightwayvisa.com
- **Fallback URL:** https://brightwayvisaconsultants.digitalvisionaus.workers.dev

## Stack

Next.js 15 (App Router, React 19) · TypeScript · Tailwind · deployed as a
standard **Node.js** Next server on **Hostinger** (see `DEPLOY_HOSTINGER.md`;
formerly a Cloudflare Worker via OpenNext). Resend for the lead-form
email. No database, no CMS — all copy is in two TypeScript files.

## Local development

```bash
npm install
npm run dev          # http://localhost:3008
npx tsc --noEmit     # typecheck (next dev does NOT type-check)
```

No env vars are required to run locally. The lead form falls back to a
**demo mode** (accepts the submission, sends nothing) when `RESEND_API_KEY`
is unset, so the whole site is clickable with zero configuration. Copy
`.env.example` → `.env.local` and add a key to send real mail locally.

## Deploying

Standard Node.js: `npm run build` then `npm start` (honours `PORT`).
Hostinger settings, env vars, ZIP packaging and the DNS cutover from the
old Cloudflare Worker are in **`DEPLOY_HOSTINGER.md`**.

## Where the content lives

All site copy is data-driven — there is no CMS. To change wording, edit:

- **`src/lib/content.ts`** — company details (address, phones, email, hours,
  socials), nav, hero, stats, workflow, mission, and the About / Services
  intro / Gallery / Contact page copy.
- **`src/lib/visa-data.ts`** — the Services section: 5 visa categories
  (Visitor, Student Spouse/Dependent, Permanent Residency, Super Visa, Study
  Abroad), each with per-country overview / eligibility / documents /
  processing time. Drives `/services` and `/services/[slug]`, the home
  services grid, and the lead form's "Service interested in" dropdown.

🚩 **The visa content is INDICATIVE and was AI-drafted** — document lists,
eligibility and especially processing times change with embassy policy. A
disclaimer is shown on every category page (`DISCLAIMER` in `visa-data.ts`).
**The client should verify these against their own checklists before relying
on them.** Swapping in their real figures is a pure data edit.

## Pages

`/` · `/about` · `/services` · `/services/[slug]` (5 categories) · `/gallery`
· `/contact`

`/gallery` is intentionally **only** an embedded Facebook page feed (client
request). Facebook caps its Page plugin at 500px wide, so
`src/components/sections/facebook-embed.tsx` renders at that native width and
scales it up to fill a wider column via a `ResizeObserver`.

## Lead form (Free Assessment)

`src/components/sections/assessment-form.tsx` → `POST /api/assessment`
(`src/app/api/assessment/route.ts`, zod-validated, `runtime = "nodejs"` —
Resend needs Node APIs).

- Sends **from** `hello@brightwayvisa.com` **to** `info@brightwayvisa.com`,
  with the applicant's address as reply-to.
- `brightwayvisa.com` is **verified in Resend** (DKIM `resend._domainkey` +
  `send` MX/SPF, added via Cloudflare auto-configure).
- `RESEND_API_KEY`, `ASSESSMENT_TO_EMAIL` and `RESEND_FROM_EMAIL` are set as
  **environment variables in the Hostinger panel** (never in the repo) — see
  `DEPLOY_HOSTINGER.md`. Change them there and restart the app.

## Design system

"Trusted Navy & Gold". Fraunces (serif, headings) + Inter (body) on a 1.25×
modular type scale; tokens in `tailwind.config.ts`, CSS variables and
utilities in `src/app/globals.css`. The old template red is retired — a
contained `ember` scale survives only inside the flame logo.

Real client logo in `public/`: `brightway-logo.png` (dark text, for the light
header) and `brightway-logo-light.png` (white text, for the dark footer).

Scroll-reveal (`src/components/ui/reveal.tsx`) hides elements until they enter
the viewport. The hidden start-state is gated behind a `.js` class set by an
inline script, so **no-JS users still see full content**. Everything is behind
`prefers-reduced-motion`. Real dark mode throughout.

## Still open / nice to have

1. **Verify the visa content** with the client (see flag above).
2. Real client photos — the gallery is the FB feed only; a bespoke photo wall
   would need the Facebook Graph API (access token) rather than the plugin.
3. The **old WordPress site is still hosted at GoDaddy** as a rollback. The
   domain's DNS now points at Cloudflare and the Worker intercepts it, so WP
   is bypassed, not deleted. It can be retired once the client signs off.
4. No git remote — this repo is local-only.
5. Microsoft 365 email runs on this domain (apex MX → Outlook, plus
   autodiscover/sip/lyncdiscover/msoid + Teams SRV). **Do not touch those DNS
   records.** The Resend records are isolated on the `send.` subdomain.
