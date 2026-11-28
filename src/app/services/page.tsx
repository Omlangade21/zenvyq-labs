import type { Metadata } from "next";
import { withSocial } from "@/lib/metadata";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { DraftMark } from "@/components/DraftMark";
import { Industries } from "@/components/Industries";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { PageHero, SectionHead } from "@/components/ui";
import { services } from "@/data/content";
import { servicesLd } from "@/lib/structured-data";

export const metadata: Metadata = withSocial({
  title: "Services",
  description: "Modern website development, AI solutions, business automation, custom software development, and technology consulting & custom solutions from Zenvyq Labs.",
  alternates: { canonical: "/services" },
});
const List = ({ items, title }: { items: string[]; title: string }) => (
  <div><h3 className="mb-4 text-sm font-semibold text-accent">{title}</h3><ul className="space-y-2.5">{items.map((i) => <li key={i} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{i}</li>)}</ul></div>
);
export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" crumbs={[{ name: "Services", path: "/services" }]} title={<>Five services. One goal: <span className="em">work that works.</span></>}>
        The business problems we solve, typical use cases, and what you can ask us about.
      </PageHero>
      <div className="sticky top-[4.25rem] z-30 border-y border-line bg-[var(--header-bg)] backdrop-blur-md">
        <nav aria-label="Services on this page" className="wrap flex gap-2 overflow-x-auto py-3">
          {services.map((s) => <a key={s.id} href={`#${s.id}`} className="chip min-h-[2.75rem] shrink-0 items-center whitespace-nowrap py-2 hover:border-accent hover:text-accent">{s.title}</a>)}
        </nav>
      </div>
      {services.map((s, i) => { const Icon = s.icon; return (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className={`section scroll-mt-32 ${i % 2 ? "band" : ""}`}>
          <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
            <Reveal className="lg:sticky lg:top-36 lg:self-start">
              <p className="flex items-center gap-3 text-sm font-semibold text-muted"><span className="grid h-11 w-11 place-items-center rounded-ui bg-sel text-brand-blue"><Icon className="h-5 w-5" aria-hidden="true" /></span>{s.n}</p>
              <h2 id={`${s.id}-h`} className="h2 mt-5">{s.title}</h2>
              {s.id === "consulting" && <DraftMark k="consulting" className="mt-4" />}
              <p className="lead mt-5">{s.what}</p>
              <p className="mt-5 text-muted"><span className="font-semibold text-head">Best for:</span> {s.who}</p>
              <Link href={`/contact?service=${s.id}`} className="btn-primary mt-8">Enquire about this service <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </Reveal>
            <Reveal className="card grid grid-cols-1 gap-10 p-8 sm:grid-cols-2 sm:p-10">
              <List title="Problems it solves" items={s.problems} />
              <List title="Use cases" items={s.useCases} />
              <List title="What you receive" items={s.deliverables} />
              <List title="You can enquire about" items={s.enquire} />
              {s.tech.length > 0 && <div className="sm:col-span-2"><h3 className="mb-4 text-sm font-semibold text-accent">Technologies we typically use</h3><ul className="flex flex-wrap gap-2">{s.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul></div>}
              <div className="sm:col-span-2"><DraftMark k="serviceDetails" /></div>
            </Reveal>
          </div>
        </section>
      ); })}
      <section className="section" aria-labelledby="ind-h">
        <div className="wrap">
          <SectionHead eyebrow="Where this applies" id="ind-h" title={<>Solutions shaped around <span className="em">your industry.</span></>}>Examples of how our services apply in different sectors. This is a guide to where we can help, not a list of past clients.</SectionHead>
          <Industries />
        </div>
      </section>
      <section className="ink section" aria-labelledby="start-h">
        <div className="wrap">
          <p className="eyebrow">Not sure where to start?</p><h2 id="start-h" className="h2 max-w-3xl">Start from the problem you have.</h2>
          <ul className="mt-12 border-b border-line">{services.map((s) => (
            <li key={s.id} className="border-t border-line"><Link href={`/contact?service=${s.id}`} className="group flex items-center justify-between gap-6 py-6 text-xl font-semibold tracking-tight text-head transition-colors hover:text-accent sm:text-2xl">“{s.start}” <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" /></Link></li>
          ))}</ul>
        </div>
      </section>
      <JsonLd data={servicesLd()} />
    </>
  );
}
