import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Service } from "@/data/content";

/**
 * Service card. The title is a stretched link to the service details (whole card clickable);
 * "Enquire" is a separate link above the stretched area. `large` shows more detail for the bento layout.
 */
export function ServiceCard({ s, large = false, className = "" }: { s: Service; large?: boolean; className?: string }) {
  const Icon = s.icon;
  return (
    <article className={`card-lift group relative flex flex-col p-7 sm:p-8 ${className}`}>
      <div className="flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-ui bg-sel text-brand-blue"><Icon className="h-6 w-6" aria-hidden="true" /></span>
        <span className="text-sm font-semibold text-muted">{s.n}</span>
      </div>
      <h3 className={`mt-6 font-semibold tracking-[-0.02em] text-head ${large ? "text-2xl sm:text-[1.75rem]" : "text-xl sm:text-2xl"}`}>
        <Link href={`/services#${s.id}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent">{s.title}</Link>
      </h3>
      <p className="mt-3 text-muted">{s.short}</p>
      <ul className="mt-6 space-y-2.5 text-[0.95rem]" aria-label={`${s.title}: example use cases`}>
        {s.useCases.slice(0, large ? 3 : 2).map((u) => <li key={u} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{u}</li>)}
      </ul>
      <div className="mt-auto flex items-center justify-between gap-4 pt-8">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-head">Details<ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" /></span>
        <Link href={`/contact?service=${s.id}`} className="relative z-10 inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full px-1 text-sm font-semibold text-accent hover:underline">
          Enquire<span className="sr-only"> about {s.title}</span><ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
