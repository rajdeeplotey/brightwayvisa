import "server-only";
import { Resend } from "resend";

// Demo-mode pattern: return null when the key is unset so callers can fall
// back to a visible "received" state instead of throwing. The site stays
// fully functional with zero keys configured.
let client: Resend | null | undefined;

export function getResendClient(): Resend | null {
  if (client !== undefined) return client;
  const key = process.env.RESEND_API_KEY;
  client = key ? new Resend(key) : null;
  return client;
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

// Where lead emails are delivered, and the verified sender they come from.
export const LEAD_TO_EMAIL =
  process.env.ASSESSMENT_TO_EMAIL || "info@brightwayvisa.com";
export const LEAD_FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ||
  "Brightway Visa <onboarding@resend.dev>";
