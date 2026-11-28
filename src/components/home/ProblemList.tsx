import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { problems, services } from "@/data/content";
import { DraftMark } from "../DraftMark";
import { Reveal } from "../Reveal";

/** "Problems we solve": an editorial list of statements a visitor might say, each pointing to the service that fixes it. */
export function ProblemList() {
  const byId = Object.fromEntries(services.map((s) => [s.id, s]));
  return (
    <section id="problems" aria-labelledby="problems-h" className="section band scroll-mt-20">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Problems we solve</p>
          <DraftMark k="problems" className="mb-4" />
          <h2 id="problems-h" className="h2">Sound <span className="em">familiar?</span></h2>
          <p className="lead mt-6">Good projects rarely start with a technology. They start with a frustration. If one of these sounds like your business, there’s a practical way to fix it.</p>
        </Reveal>
        <ul className="divide-y divide-line border-y border-line">
          {problems.map((p) => {
            const s = byId[p.service];
            return (
              <li key={p.text}>
                <Link href={`/services#${s.id}`} className="group flex flex-col gap-3 py-6 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-4 sm:hover:bg-card">
                  <span className="flex gap-3 text-xl font-medium leading-snug tracking-[-0.015em] text-head sm:text-[1.4rem]">
                    <span className="font-serif text-3xl leading-none text-gradient" aria-hidden="true">“</span>{p.text}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-accent">
                    <span className="sr-only">Related service: </span>{s.title}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
