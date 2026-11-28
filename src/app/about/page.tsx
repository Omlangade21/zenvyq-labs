import type { Metadata } from "next";
import { withSocial } from "@/lib/metadata";
import { DraftMark } from "@/components/DraftMark";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Reveal } from "@/components/Reveal";
import { PageHero, SectionHead } from "@/components/ui";
import { FounderCard } from "@/components/about/FounderCard";
import { reasons, stack } from "@/data/content";
import { founderStory, whyExists } from "@/data/founder";

export const metadata: Metadata = withSocial({
  title: "About",
  description: "Zenvyq Labs is a founder-led technology studio run by Om Langade, building practical websites, AI solutions, automation and custom software.",
  alternates: { canonical: "/about" },
});
export default function About() {
  return (
    <>
      <PageHero eyebrow="About Zenvyq Labs" crumbs={[{ name: "About", path: "/about" }]} draft="aboutHero" title={<>A founder-led studio for <span className="em">practical technology.</span></>}>
        Zenvyq Labs is built on a simple idea: technology should make a business easier to run, not more complicated. You work directly with the person who builds it.
      </PageHero>

      <section className="section pt-6" aria-labelledby="founder-h">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start"><FounderCard /></Reveal>
          <Reveal className="max-w-prose">
            <p className="eyebrow">From the founder</p>
            <DraftMark k="founderStory" className="mb-4" />
            <h2 id="founder-h" className="h2">Why I build <span className="em">useful things.</span></h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-fg">{founderStory.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
            <p className="mt-8 font-serif text-2xl italic text-head">Om Langade</p>
            <p className="text-sm text-muted">Founder, Zenvyq Labs</p>
          </Reveal>
        </div>
      </section>

      <section className="ink section relative overflow-hidden" aria-labelledby="why-h">
        <div className="tint absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="wrap relative">
          <p className="eyebrow">Why Zenvyq Labs exists</p>
          <DraftMark k="whyExists" className="mb-4" />
          <h2 id="why-h" className="h2 max-w-3xl">Technology that earns its place in <span className="em">your business.</span></h2>
          <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {whyExists.map((w, i) => (
              <li key={w.title} className="border-t border-line pt-6">
                <span className="text-sm font-semibold text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-head">{w.title}</h3>
                <p className="mt-3 text-muted">{w.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="principles-h">
        <div className="wrap">
          <SectionHead eyebrow="How we work" id="principles-h" title="Principles we hold ourselves to." />
          <dl className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{reasons.map((r) => <div key={r.title} className="border-t border-line pt-6"><dt className="text-xl font-semibold tracking-tight text-head">{r.title}</dt><dd className="mt-2 text-muted">{r.text}</dd></div>)}</dl>
          <div className="mt-20 md:mt-28"><h3 className="mb-10 text-sm font-semibold uppercase tracking-[0.14em] text-muted">Our process</h3><ProcessSteps /></div>
        </div>
      </section>

      <section className="section band" aria-labelledby="stack-h">
        <div className="wrap">
          <SectionHead eyebrow="Technology" id="stack-h" title={<>The tools we <span className="em">build with.</span></>}>Drawn from our documented projects and from this website itself.</SectionHead>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((g) => (
              <div key={g.group} className="bg-card p-7">
                <h3 className="text-sm font-semibold text-accent">{g.group}</h3>
                <ul className="mt-5 space-y-2.5">{g.items.map((t) => <li key={t} className="text-lg font-medium text-head">{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
