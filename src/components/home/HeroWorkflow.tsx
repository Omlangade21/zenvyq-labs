import { Globe, Sparkles, Workflow } from "lucide-react";

/**
 * Hero visual: an illustrative website → automation → AI workflow.
 * Pure SVG/CSS, no client JS. Under prefers-reduced-motion the global rule in globals.css stops every animation
 * at its final frame, which is the static diagram (no highlight, no travelling signal).
 */
const steps = [
  { Icon: Globe, label: "Website", title: "New enquiry received", detail: "Contact form · details captured", status: "Received" },
  { Icon: Workflow, label: "Automation", title: "Follow-up sent automatically", detail: "Acknowledgement email · lead logged", status: "Sent" },
  { Icon: Sparkles, label: "AI", title: "Suggested reply drafted", detail: "Waiting for a person to review", status: "Review" },
];

export function HeroWorkflow() {
  return (
    <figure className="relative mx-auto w-full max-w-[30rem] lg:mx-0 lg:justify-self-end" aria-labelledby="wf-cap">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand-gradient opacity-[0.13] blur-3xl" aria-hidden="true" />
      <div className="rounded-panel border border-line bg-card p-5 shadow-lift sm:p-7" role="img" aria-label="Illustration: a website enquiry triggers an automated follow-up, then an AI-drafted reply that a person reviews.">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div className="flex gap-1.5" aria-hidden="true"><span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" /><span className="h-2.5 w-2.5 rounded-full bg-line" /></div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Example workflow</span>
        </div>
        <ol className="relative mt-5 space-y-3">
          <span className="absolute bottom-8 left-[1.85rem] top-8 w-px bg-line" aria-hidden="true" />
          <span className="wf-signal absolute left-[calc(1.85rem-3px)] h-[7px] w-[7px] rounded-full bg-brand-cyan shadow-[0_0_12px_2px_rgb(6_182_212/0.6)]" aria-hidden="true" />
          {steps.map(({ Icon, label, title, detail, status }, i) => (
            <li key={label} className="wf-step relative flex items-center gap-4 rounded-ui border border-line bg-bg/70 p-3.5 sm:p-4" style={{ animationDelay: `${i * 1.6}s` }}>
              <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-card ring-1 ring-line">
                <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-accent">{label}</span>
                <span className="block truncate font-semibold text-head">{title}</span>
                <span className="block truncate text-sm text-muted">{detail}</span>
              </span>
              <span className="hidden shrink-0 rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-fg sm:inline">{status}</span>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex items-center gap-3 text-xs font-medium text-muted" aria-hidden="true">
          <span>Website</span><span className="rule-gradient flex-1" /><span>Automation</span><span className="rule-gradient flex-1" /><span>AI</span>
        </div>
      </div>
      <figcaption id="wf-cap" className="mt-4 text-center text-xs text-muted lg:text-right">Illustrative example of a workflow we can build, not a live system.</figcaption>
    </figure>
  );
}
