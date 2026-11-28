import { projectStatuses, type ProjectStatus } from "@/data/status";

// Colour is never the only signal: every badge carries its text label.
const dot: Record<ProjectStatus, string> = {
  shipped: "bg-emerald-500",
  prototype: "bg-brand-blue",
  "in-development": "bg-brand-violet",
  concept: "bg-muted",
};

export function StatusBadge({ status, className = "" }: { status: ProjectStatus; className?: string }) {
  const s = projectStatuses[status];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[0.8rem] font-semibold text-head ${className}`} title={s.description}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot[status]}`} aria-hidden="true" />
      <span><span className="sr-only">Project status: </span>{s.label}</span>
    </span>
  );
}
