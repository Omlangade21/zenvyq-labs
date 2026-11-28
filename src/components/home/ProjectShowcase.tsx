import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/content";
import { StatusBadge } from "../StatusBadge";
import { ProjectVisual } from "../visuals";
import { Tabs } from "../Tabs";

/**
 * Homepage project showcase (permanent Midnight Navy section).
 * Only `featured` projects appear (Bus Route Optimization stays off the homepage until sources are supplied).
 * Maturity badges appear only where evidence supports one; otherwise the project type is shown.
 */
export function ProjectShowcase() {
  const list = projects.filter((p) => p.featured);
  const meta = (p: (typeof list)[number]) => p.maturity ? <StatusBadge status={p.maturity} /> : <span className="text-sm text-muted">{p.type}</span>;
  return (
    <section id="projects" aria-labelledby="projects-h" className="ink section relative overflow-hidden scroll-mt-20">
      <div className="tint absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="wrap relative">
        <div className="mb-12 grid grid-cols-1 gap-6 md:mb-16 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <div><p className="eyebrow">Selected work</p><h2 id="projects-h" className="h2">Real builds, <span className="em">honestly labelled.</span></h2></div>
          <p className="lead">Founder-built projects, not paid client engagements. Each one shows only what we can stand behind.</p>
        </div>
        <Tabs label="Projects" idBase="proj" tabs={list.map((p) => ({ title: p.title, meta: meta(p) }))}>
          {list.map((p) => (
            <article key={p.slug} className="grid grid-cols-1 overflow-hidden rounded-panel border border-line bg-card md:grid-cols-[1.05fr_.95fr]">
              <div className="band border-b border-line p-5 md:border-b-0 md:border-r">
                <ProjectVisual kind={p.kind} />
                <p className="mt-3 text-xs text-muted">Illustrative interface, not a screenshot.</p>
              </div>
              <div className="flex flex-col p-7 sm:p-9">
                <p className="text-sm font-semibold text-accent">{p.category}</p>
                <h3 className="mt-2 text-[1.9rem] font-semibold leading-tight tracking-[-0.025em] text-head">{p.title}</h3>
                <p className="mt-4 text-muted">{p.summary}</p>
                <ul className="mt-6 space-y-2 text-[0.95rem]">{p.built.slice(0, 3).map((b) => <li key={b} className="flex gap-3"><span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />{b}</li>)}</ul>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                <Link href={`/projects/${p.slug}`} className="mt-auto inline-flex min-h-[2.75rem] items-center gap-2 pt-8 font-semibold text-accent hover:underline">Read the case study<span className="sr-only">: {p.title}</span><ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </Tabs>
        <p className="mt-10"><Link href="/projects" className="inline-flex min-h-[2.75rem] items-center gap-2 font-semibold text-head hover:text-accent">All projects<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></p>
      </div>
    </section>
  );
}
