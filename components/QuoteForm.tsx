"use client";

import { useMemo, useState } from "react";
import { business, services } from "@/lib/site";

type FormState = {
  name: string;
  phone: string;
  email: string;
  city: string;
  vehicle: string;
  service: string;
  notes: string;
  preferredTime: string;
  consent: boolean;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  city: "",
  vehicle: "",
  service: "",
  notes: "",
  preferredTime: "",
  consent: false
};

// Progressive enhancement: if set, the form POSTs JSON here (e.g. a Google Apps
// Script web app URL, Formspree endpoint, etc.) and shows an in-page confirmation.
// Leaves the existing mailto draft as the fallback when unset, or if the request fails.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export function QuoteForm({ initialService = "" }: { initialService?: string }) {
  const [form, setForm] = useState<FormState>({ ...initialState, service: initialService });
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [lastMailto, setLastMailto] = useState("");

  const serviceOptions = useMemo(() => services.map((service) => service.name), []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setLastMailto("");
  }

  function buildMailtoBody() {
    return [
      "Quote request for Tyler’s Detailing",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `City / service area: ${form.city || "Not provided"}`,
      `Vehicle year/make/model: ${form.vehicle}`,
      `Desired service: ${form.service}`,
      `Vehicle condition notes: ${form.notes || "Not provided"}`,
      `Preferred appointment date/time: ${form.preferredTime || "Not provided"}`,
      "Photos: Please attach vehicle photos manually after this email draft opens.",
      "",
      "Consent: I agree to be contacted about my quote request."
    ].join("\n");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.name || !form.phone || !form.email || !form.vehicle || !form.service || !form.consent) {
      setError("Please complete the required fields and consent checkbox before submitting.");
      return;
    }

    if (FORM_ENDPOINT) {
      setStatus("sending");
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });
        if (!response.ok) throw new Error("Request failed");
        setStatus("sent");
        return;
      } catch {
        // Backend call failed -- fall through to the mailto fallback below.
        setStatus("idle");
      }
    }

    const mailto = `mailto:${business.email}?subject=${encodeURIComponent(`Quote request: ${form.service}`)}&body=${encodeURIComponent(buildMailtoBody())}`;
    setLastMailto(mailto);
    window.location.href = mailto;
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-8 text-center shadow-glow md:p-10">
        <p className="font-display text-3xl font-bold uppercase text-white">Request sent</p>
        <p className="mt-3 text-sm leading-6 text-emerald-50">Tyler will text you back shortly to confirm a time and price.</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-glow md:p-8">
      {/* TODO (pending Tyler): set NEXT_PUBLIC_FORM_ENDPOINT to a Google Apps Script web
          app (or Formspree/Resend) URL to capture leads directly. Until then, this form
          falls back to generating a pre-filled email draft. */}
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Name" required>
          <input className="input" value={form.name} onChange={(event) => update("name", event.target.value)} required />
        </Field>
        <Field label="Phone" required>
          <input className="input" type="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} required />
        </Field>
        <Field label="Email" required>
          <input className="input" type="email" value={form.email} onChange={(event) => update("email", event.target.value)} required />
        </Field>
        <Field label="City / service area">
          <input className="input" value={form.city} onChange={(event) => update("city", event.target.value)} />
        </Field>
        <Field label="Vehicle year/make/model" required>
          <input className="input" value={form.vehicle} onChange={(event) => update("vehicle", event.target.value)} required />
        </Field>
        <Field label="Desired service" required>
          <select className="input" value={form.service} onChange={(event) => update("service", event.target.value)} required>
            <option value="">Select a service</option>
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Preferred appointment date/time">
          <input className="input" value={form.preferredTime} onChange={(event) => update("preferredTime", event.target.value)} placeholder="Example: Friday morning" />
        </Field>
        <div className="md:col-span-2">
          <Field label="Vehicle condition notes">
            <textarea className="input min-h-32 resize-y" value={form.notes} onChange={(event) => update("notes", event.target.value)} />
          </Field>
          <p className="mt-3 text-sm leading-6 text-slate-400">Have photos? Attach them after the email opens.</p>
        </div>
      </div>

      <label className="mt-6 flex gap-3 text-sm leading-6 text-slate-300">
        <input
          type="checkbox"
          className="mt-1 h-5 w-5 rounded border-white/20 bg-white/10 text-electric"
          checked={form.consent}
          onChange={(event) => update("consent", event.target.checked)}
          required
        />
        <span>I agree to be contacted about my quote request.</span>
      </label>

      {error ? <p className="mt-4 rounded-md border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">{error}</p> : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="focus-ring mt-7 min-h-[3.25rem] w-full rounded-xl bg-electric px-5 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:rounded-md"
      >
        {status === "sending" ? "Sending…" : FORM_ENDPOINT ? "Send My Request" : "Generate Email Quote Request"}
      </button>

      {lastMailto ? (
        <div className="mt-4 rounded-md border border-blue-300/30 bg-blue-500/10 px-4 py-3 text-sm text-blue-50">
          Email draft generated.{" "}
          <a href={lastMailto} className="font-bold underline decoration-blue-200 underline-offset-4">
            Open quote email
          </a>
        </div>
      ) : null}
    </form>
  );
}

function Field({ label, required = false, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-200">
      <span>
        {label}
        {required ? <span className="text-blue-200"> *</span> : null}
      </span>
      {children}
    </label>
  );
}
