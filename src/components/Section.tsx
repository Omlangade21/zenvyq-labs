import type { ReactNode } from "react";

/**
 * Page section with consistent rhythm and surface.
 *  - "default": Soft White page background
 *  - "band":    quiet alternate light surface
 *  - "ink":     permanent Midnight Navy feature section (dark in every theme)
 * Pass `labelledBy` with the id of the section's heading so landmarks are named for screen readers.
 */
export type SectionTone = "default" | "band" | "ink";
const tones: Record<SectionTone, string> = { default: "", band: "band", ink: "ink" };

export function Section({ id, tone = "default", labelledBy, label, className = "", wrap = true, children }: {
  id?: string; tone?: SectionTone; labelledBy?: string; label?: string; className?: string; wrap?: boolean; children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : label} className={`section scroll-mt-20 ${tones[tone]} ${className}`.trim()}>
      {wrap ? <div className="wrap">{children}</div> : children}
    </section>
  );
}
