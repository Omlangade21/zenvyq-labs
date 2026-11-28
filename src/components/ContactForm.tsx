"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { contactFields } from "@/data/forms";

/*
 * D3 (Phase B preview audit): /contact used to read `?service=` through the page's `searchParams`, which made the
 * route dynamic. Next 15.5 streams metadata for dynamic routes, so the title, description and canonical landed in
 * <body> for browsers and Googlebot. Reading the parameter here, on the client, keeps the page static (metadata in
 * <head>). The Suspense fallback is the same form without a preselection, so the prerendered HTML still contains
 * the full form; after hydration it is replaced by the version with the requested service selected.
 */
type Props = { serviceTitles: Record<string, string> };

function WithService({ serviceTitles }: Props) {
  const id = useSearchParams().get("service") ?? "";
  const sel = Object.prototype.hasOwnProperty.call(serviceTitles, id) ? serviceTitles[id] : undefined;
  // key: a new ?service= while already on /contact remounts the form so the uncontrolled select picks it up.
  return <LeadForm key={sel ?? ""} kind="contact" fields={contactFields} submitLabel="Send enquiry" defaults={sel ? { service: sel } : {}} />;
}

export function ContactForm({ serviceTitles }: Props) {
  return (
    <Suspense fallback={<LeadForm kind="contact" fields={contactFields} submitLabel="Send enquiry" />}>
      <WithService serviceTitles={serviceTitles} />
    </Suspense>
  );
}
