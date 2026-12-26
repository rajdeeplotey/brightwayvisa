# Resend setup — Free Assessment lead form

The "Book Your Free Consultancy / Free Assessment" form posts to
`/api/assessment`, which emails the lead via [Resend](https://resend.com).

**Until a key is set, it runs in demo-mode:** the form validates, accepts the
submission, and shows the success state — but no email is sent (the lead is
just logged to the server console). So the site is fully clickable with zero
config.

## Go live (3 steps)

1. Create a Resend account and an **API key** (dashboard → API Keys).
2. **Verify a sending domain** (dashboard → Domains) — e.g. `brightwayvisa.com`
   — and add its DNS records. For a quick test you can skip this and use the
   shared sender `onboarding@resend.dev`.
3. Copy `.env.example` to `.env.local` and fill in:

   ```bash
   RESEND_API_KEY=re_xxxxxxxx
   ASSESSMENT_TO_EMAIL=info@brightwayvisa.com
   RESEND_FROM_EMAIL="Brightway Visa <hello@brightwayvisa.com>"
   ```

   `RESEND_FROM_EMAIL` must be on your verified domain (or `onboarding@resend.dev`).

Restart `npm run dev` after editing env. In production, set the same three
variables in the Hostinger panel instead (see `DEPLOY_HOSTINGER.md`). Submissions now arrive at
`ASSESSMENT_TO_EMAIL`, with the applicant's email set as **reply-to** so you
can respond directly.

## Files
- `src/lib/resend.ts` — `getResendClient()` (null when unconfigured).
- `src/app/api/assessment/route.ts` — zod-validated POST handler.
- `src/components/sections/assessment-form.tsx` — the form.
