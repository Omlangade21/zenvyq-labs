"use client";
import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { FieldDef } from "@/data/forms";
import { submitLead, type SubmitResult } from "@/lib/submit";
import { site } from "@/config/site";

type Status = "idle" | "sending" | "error" | { done: SubmitResult };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Enquiry form. Submission is unchanged from the live site (Formspree via submitLead; success only on an OK response).
 * Validation is done here so errors are announced: each invalid field gets aria-invalid + aria-describedby, an
 * error summary is announced with role="alert", and focus moves to the first invalid field.
 */
export function LeadForm({ kind, fields, submitLabel, defaults = {} }: { kind: "audit" | "contact"; fields: FieldDef[]; submitLabel: string; defaults?: Record<string, string> }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  function validate(data: Record<string, string>) {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = (data[f.name] ?? "").trim();
      if (f.required && !v) e[f.name] = `Please enter your ${f.label.replace(/ \(optional\)$/, "").toLowerCase()}.`;
      else if (f.type === "email" && v && !EMAIL.test(v)) e[f.name] = "Please enter a valid email address, like name@company.com.";
    }
    return e;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(Array.from(new FormData(e.currentTarget).entries()).map(([k, v]) => [k, String(v)]));
    if (data._gotcha) { setStatus({ done: "sent" }); return; }
    const found = validate(data);
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) { formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus(); return; }
    setStatus("sending");
    try { setStatus({ done: await submitLead(kind, data) }); } catch { setStatus("error"); }
  }

  if (typeof status === "object") {
    return (
      <div className="card p-8" role="status">
        <CheckCircle2 className="h-8 w-8 text-accent" aria-hidden="true" />
        <h3 className="h3 mt-4">{status.done === "sent" ? "Message sent" : "Your email app should open"}</h3>
        <p className="mt-2 text-sm text-muted">
          {status.done === "sent" ? "Thanks. We’ll reply to the email address you provided." : `Press send in your email app to deliver your enquiry. If nothing opened, write to ${site.email}.`}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-5 min-h-[2.75rem] text-sm font-semibold text-accent hover:underline">Send another message</button>
      </div>
    );
  }
  const count = Object.keys(errors).length;
  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="card grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 sm:p-9" aria-describedby={count ? `${kind}-summary` : undefined}>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div id={`${kind}-summary`} role="alert" className={count ? "rounded-ui border border-red-600/40 bg-red-50 p-4 text-sm font-medium text-red-800 sm:col-span-2" : "sr-only"}>
        {count ? `Please fix ${count === 1 ? "1 field" : `${count} fields`} below.` : ""}
      </div>
      {fields.map((f) => {
        const id = `${kind}-${f.name}`, err = errors[f.name], errId = `${id}-error`;
        const a11y = { "aria-invalid": err ? true : undefined, "aria-describedby": err ? errId : undefined, "aria-required": f.required || undefined };
        const clear = () => err && setErrors((prev) => { const next = { ...prev }; delete next[f.name]; return next; });
        return (
          <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="mb-2 block text-sm font-medium text-head">{f.label}{f.required && <span aria-hidden="true"> *</span>}</label>
            {f.type === "textarea" ? <textarea id={id} name={f.name} rows={5} placeholder={f.placeholder} className="input resize-y" onInput={clear} {...a11y} />
              : f.type === "select" ? <select id={id} name={f.name} defaultValue={defaults[f.name] ?? ""} className="input" {...a11y}><option value="">Select a service</option>{f.options?.map((o) => <option key={o} value={o}>{o}</option>)}</select>
              : <input id={id} name={f.name} type={f.type ?? "text"} placeholder={f.placeholder} autoComplete={f.autoComplete} className="input" onInput={clear} {...a11y} />}
            {err && <p id={errId} className="mt-2 text-sm font-medium text-red-700 [.ink_&]:text-red-300">{err}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <p className="mb-4 text-xs text-muted"><span aria-hidden="true">*</span> Required field</p>
        <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
          {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}{status === "sending" ? "Sending…" : submitLabel}
        </button>
        <p className="mt-3 text-xs text-muted" aria-live="polite">{status === "error" ? `Something went wrong. Please try again or email ${site.email}.` : "We use your details only to reply to this request."}</p>
      </div>
    </form>
  );
}
