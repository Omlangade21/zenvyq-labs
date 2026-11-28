import { process } from "@/data/content";
import { Reveal } from "./Reveal";

/** Five-step delivery process: a horizontal track on large screens, a vertical rail on small ones. No durations promised. */
export function ProcessSteps() {
  return (
    <ol className="relative grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-6">
      <span className="absolute bottom-3 left-[0.6875rem] top-3 w-px bg-line lg:hidden" aria-hidden="true" />
      <span className="rule-gradient absolute left-0 right-0 top-[0.6875rem] hidden opacity-70 lg:block" aria-hidden="true" />
      {process.map((s) => (
        <li key={s.n} className="relative pl-12 lg:pl-0">
          <Reveal>
            <span className="absolute left-0 top-0 grid h-[1.375rem] w-[1.375rem] place-items-center rounded-full border-2 border-accent bg-bg lg:relative" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-accent" /></span>
            <p className="text-sm font-semibold text-accent lg:mt-6"><span className="sr-only">Step </span>{s.n}</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-head">{s.title}</h3>
            <p className="mt-2 text-muted">{s.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
