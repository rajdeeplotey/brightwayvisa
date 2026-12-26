# Deploying to Hostinger (Node.js Web App)

The site is a standard Next.js 15 Node server (`next build` → `next start`).
It has no Cloudflare, Edge, or database dependencies.

## Requirements

- **Node.js 20.x or 22.x** (Next 15 needs ≥ 18.18; `engines` in
  `package.json` enforces that floor).
- Hostinger **Business** (or higher) web hosting with Node.js apps.

## Hostinger app settings

| Setting | Value |
|---|---|
| Framework | Next.js |
| Node version | 20.x or 22.x |
| Install command | `npm install` (or `npm ci`) |
| Build command | `npm run build` |
| Start command | `npm start` (runs `next start`) |
| Output directory | `.next` |

`next start` listens on the `PORT` env var Hostinger provides, so no port
config is needed.

## Environment variables

Set these in hPanel → your Node.js app → **Environment variables**, then
redeploy/restart. None are required for the site to run. Without
`RESEND_API_KEY` the lead form runs in **demo mode**: it accepts the
submission, logs it, and sends no email.

| Variable | Required for email | Production value | Notes |
|---|---|---|---|
| `RESEND_API_KEY` | **Yes** | `re_…` (from Resend dashboard) | Secret. Never commit. Was a Cloudflare Worker secret. |
| `ASSESSMENT_TO_EMAIL` | No | `info@brightwayvisa.com` | Where leads are delivered. Defaults to this. |
| `RESEND_FROM_EMAIL` | No, but set it | `Brightway Visa <hello@brightwayvisa.com>` | Must be on the Resend-verified domain. **Defaults to `onboarding@resend.dev`, which only delivers to the Resend account owner**, so set it in production. |

These are read at runtime by `src/lib/resend.ts`.

## Deploying from the ZIP

1. Upload `brightwayvisa-hostinger.zip` as the app's source. It contains
   source only, with no `node_modules`, `.next`, or env files, and
   `package.json` at the zip root.
2. Apply the settings and env vars above.
3. Deploy. Hostinger runs install → build → start.

To rebuild the ZIP (Git Bash on Windows, from the repo root). It packs
tracked plus non-ignored files, so `.env*`, `node_modules` and `.next` are
excluded automatically:

```bash
git ls-files -co --exclude-standard | grep -v '^\.claude/' > zip-list.txt
/c/Windows/System32/tar.exe -a -c -f brightwayvisa-hostinger.zip -T zip-list.txt
rm zip-list.txt
```

Use Windows' own `tar.exe`. Git Bash's GNU `tar` ignores `-a` and writes a
tar archive with a `.zip` name, which Hostinger will reject.

## Smoke test after deploy

- `/`, `/about`, `/services`, `/services/visitor-visa`, `/gallery`, `/contact`
  all load.
- Submit the Free Assessment form. Email should arrive at
  `ASSESSMENT_TO_EMAIL`. If the response says demo mode, `RESEND_API_KEY`
  isn't set.

## ⚠️ Moving the live domain off Cloudflare

`brightwayvisa.com` and `www` are currently served by a **Cloudflare Worker
via zone routes** (`brightwayvisa.com/*`, `www.brightwayvisa.com/*` in the
digitalvisionaus Cloudflare account). Deploying to Hostinger does **not** move
traffic by itself. To cut over:

1. Deploy on Hostinger and test it on its temporary domain first.
2. Attach `brightwayvisa.com` (+ `www`) to the Hostinger app and note the
   A/CNAME targets it gives you.
3. In Cloudflare: **remove the two Worker routes** (Workers → the
   `brightwayvisaconsultants` Worker → Settings → Domains & Routes), then
   change the apex `A` and `www` records to Hostinger's targets.
4. **Keep every other DNS record**, in particular:
   - Microsoft 365 email: apex MX → Outlook, autodiscover / sip /
     lyncdiscover / msoid, Teams SRV.
   - Resend: `resend._domainkey` (DKIM) and the `send.` MX/SPF records.
     Without these, lead emails stop sending.

   If you move nameservers to Hostinger instead, recreate all of these
   there before switching.
5. Keep the Worker until Hostinger is confirmed working; it's the rollback.
