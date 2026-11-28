/**
 * Project maturity labels approved in Phase 2 (Part 4). Use only the status the evidence supports.
 * Pending projects (Bus Route Optimization, Cortex Growth) must not be given a status until source or URLs are supplied.
 */
export const projectStatuses = {
  shipped: { label: "Shipped", description: "Released and usable by its intended audience." },
  prototype: { label: "Working Prototype", description: "Core functionality works and can be demonstrated." },
  "in-development": { label: "In Development", description: "Actively being built; features may change." },
  concept: { label: "Concept / Earlier Work", description: "An idea, study or earlier exploration rather than a finished product." },
} as const;

export type ProjectStatus = keyof typeof projectStatuses;
export const isProjectStatus = (v: string): v is ProjectStatus => v in projectStatuses;
