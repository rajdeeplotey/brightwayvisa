"use client";

import * as React from "react";
import {
  CheckCircle2,
  Loader2,
  Send,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import { FORM_COUNTRIES } from "@/lib/content";
import { VISA_CATEGORIES } from "@/lib/visa-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type Status = "idle" | "submitting" | "done";

const fieldBase =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";

/**
 * "Book Your Free Consultancy" lead form. Posts to /api/assessment, which
 * emails the lead via Resend when configured and otherwise accepts it in
 * demo-mode — so the form never dead-ends whether or not keys are set.
 */
export function AssessmentForm({
  className,
  tone = "card",
}: {
  className?: string;
  tone?: "card" | "plain";
}) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setError(null);
    setStatus("submitting");

    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());

    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("idle");
        return;
      }
      setStatus("done");
    } catch {
      setError("Network error — please check your connection and try again.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div
        className={cn(
          "flex flex-col items-center gap-3 rounded-2xl border border-success/30 bg-success/5 p-8 text-center",
          className
        )}
        role="status"
      >
        <CheckCircle2 className="h-10 w-10 text-success" />
        <h3 className="text-h3 text-foreground">Thank you — we’ll be in touch</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Your request has reached our consultants. We’ll reach out shortly to
          book your free consultancy.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        tone === "card" &&
          "rounded-2xl border border-border bg-card p-6 shadow-card sm:p-7",
        className
      )}
    >
      <p className="mb-5 text-xs text-muted-foreground">
        Fields marked with an <span className="text-gold-600">*</span> are
        required
      </p>
      {error ? (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}
      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="name" label="Name" required>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className={fieldBase}
              placeholder="Your full name"
            />
          </Field>
          <Field id="phone" label="Phone No." required>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              className={cn(fieldBase, "tnum")}
              placeholder="+91 …"
            />
          </Field>
        </div>
        <Field id="email" label="Email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldBase}
            placeholder="you@example.com"
          />
        </Field>
        <Field id="service" label="Service interested in" required>
          <SelectWrap>
            <select
              id="service"
              name="service"
              required
              defaultValue=""
              className={cn(fieldBase, "appearance-none bg-none pr-10")}
            >
              <option value="" disabled>
                Choose a service…
              </option>
              {VISA_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.title}>
                  {c.title}
                </option>
              ))}
              <option value="Not sure — need guidance">
                Not sure — need guidance
              </option>
            </select>
          </SelectWrap>
        </Field>
        <Field id="country" label="Select your Country" required>
          <SelectWrap>
            <select
              id="country"
              name="country"
              required
              defaultValue=""
              className={cn(fieldBase, "appearance-none bg-none pr-10")}
            >
              <option value="" disabled>
                Choose a destination…
              </option>
              {FORM_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </SelectWrap>
        </Field>
        <Field id="details" label="Additional Details" required>
          <textarea
            id="details"
            name="details"
            required
            rows={4}
            className={cn(fieldBase, "resize-y")}
            placeholder="Tell us a little about your plans…"
          />
        </Field>
      </div>

      <Button
        type="submit"
        variant="gold"
        className="mt-6 w-full"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Book Your Free Consultancy <Send className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="text-gold-600" aria-hidden>
            {" "}
            *
          </span>
        ) : null}
      </label>
      {children}
    </div>
  );
}

// Wraps a native <select> to add a chevron affordance (the selects use
// appearance-none, which strips the browser's default arrow).
function SelectWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}
