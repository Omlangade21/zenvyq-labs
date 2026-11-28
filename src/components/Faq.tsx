import { Plus } from "lucide-react";
import { faqs } from "@/data/faq";

/** Native <details>/<summary> accordion: keyboard and screen-reader accessible with no client JavaScript. */
export function Faq() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex min-h-[2.75rem] cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold tracking-[-0.01em] text-head transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus className="h-5 w-5 shrink-0 text-accent transition-transform duration-base group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
          </summary>
          <p className="max-w-prose pb-6 pr-10 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
