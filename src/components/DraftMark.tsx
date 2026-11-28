import { drafts, type DraftKey } from "@/data/drafts";

/**
 * Visible marker on copy that is awaiting founder approval (src/data/drafts.ts).
 * Renders nothing once the block is approved. `npm run release-check` fails while any marker would render.
 */
export function DraftMark({ k, className = "" }: { k: DraftKey; className?: string }) {
  if (drafts[k].approved) return null;
  return (
    <span data-draft={k} title={`Pending review: ${drafts[k].where}`}
      className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-amber-500 bg-amber-50 px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-amber-900 ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />Draft copy · pending review
    </span>
  );
}
