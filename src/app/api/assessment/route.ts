import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getResendClient,
  LEAD_TO_EMAIL,
  LEAD_FROM_EMAIL,
} from "@/lib/resend";

// Resend's SDK needs the Node runtime (not Edge).
export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  phone: z.string().trim().min(5, "A valid phone number is required").max(40),
  email: z.string().trim().email("A valid email is required").max(160),
  service: z.string().trim().min(1, "Please select a service").max(80),
  country: z.string().trim().min(1, "Please select a country").max(60),
  details: z.string().trim().min(1, "Please add a few details").max(3000),
});

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, phone, email, service, country, details } = parsed.data;
  const resend = getResendClient();

  // Demo-mode: no key configured → accept the lead so the form never
  // dead-ends, but flag that nothing was actually emailed.
  if (!resend) {
    console.info("[assessment] demo-mode lead (Resend not configured):", {
      name,
      email,
      service,
      country,
    });
    return NextResponse.json({ ok: true, demo: true });
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Service", service],
    ["Destination", country],
    ["Details", details],
  ];
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#12284c">
      <h2 style="margin:0 0 12px">New Free Assessment request</h2>
      <table style="border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr>
                 <td style="padding:6px 16px 6px 0;color:#6b7280;vertical-align:top">${k}</td>
                 <td style="padding:6px 0"><strong>${escapeHtml(v).replace(/\n/g, "<br>")}</strong></td>
               </tr>`
          )
          .join("")}
      </table>
    </div>`;

  try {
    const { error } = await resend.emails.send({
      from: LEAD_FROM_EMAIL,
      to: LEAD_TO_EMAIL,
      replyTo: email,
      subject: `Free Assessment — ${name} · ${service} (${country})`,
      html,
    });
    if (error) {
      console.error("[assessment] Resend error:", error);
      return NextResponse.json(
        { ok: false, error: "We couldn’t send your request. Please try again." },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true, demo: false });
  } catch (err) {
    console.error("[assessment] send failed:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
