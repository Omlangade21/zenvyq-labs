import { ArrowRight } from "lucide-react";
import { Button } from "@/components/Button";
import { DraftMark } from "@/components/DraftMark";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ServiceCard } from "@/components/ServiceCard";
import { SectionHead } from "@/components/ui";
import { HeroWorkflow } from "@/components/home/HeroWorkflow";
import { MediaFeature } from "@/components/home/MediaFeature";
import { ProblemList } from "@/components/home/ProblemList";
import { ProjectShowcase } from "@/components/home/ProjectShowcase";
import { services } from "@/data/content";
import { isApproved } from "@/data/drafts";
import { faqs } from "@/data/faq";
import { faqLd } from "@/lib/structured-data";
import { site } from "@/config/site";

/*
 * Homepage (brief Part 3.1): navigation → hero → problems → services → project showcase → how we work →
 * Zenvyq Media → FAQ → final enquiry CTA (EnquiryCta, in the layout) → footer.
 * Each section has its own composition: split hero, editorial list, bento cards, tabbed navy showcase,
 * horizontal track, inset navy panel, two-column accordion, full-bleed navy CTA.
 */
export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-h" className="tint relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-40">
        <div className="gridlines absolute inset-0" aria-hidden="true" />
        <div className="wrap relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-12">
          <div>
            <p className="eyebrow">Websites · AI · Automation · Custom software</p>
            <h1 id="hero-h" className="display">Build Better. Automate <span className="em text-gradient pr-1">Smarter.</span></h1>
            <DraftMark k="heroSupport" className="mt-8" />
            <p className="lead mt-4">Zenvyq Labs builds modern websites, practical AI and quiet automations that take repetitive work off your team, so you can answer customers faster and spend your time where it counts.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Start a project <ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
              <Button href="#services" variant="ghost">See how we help</Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted" aria-label="How we work">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-blue" aria-hidden="true" />Founder-led</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-violet" aria-hidden="true" />Scope agreed in writing</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" aria-hidden="true" /><a href={`mailto:${site.email}`} className="inline-flex min-h-[2.75rem] items-center hover:text-head">{site.email}</a></li>
            </ul>
          </div>
          <HeroWorkflow />
        </div>
      </section>

      <ProblemList />

      <section id="services" aria-labelledby="services-h" className="section scroll-mt-20">
        <div className="wrap">
          <SectionHead eyebrow="Services" id="services-h" draft="serviceDetails" title={<>Five ways we help you <span className="em">move forward.</span></>}>
            Every engagement starts from a business problem, not a technology. Use one service on its own, or combine them as you grow.
          </SectionHead>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
            {services.map((s, i) => (
              <ServiceCard key={s.id} s={s} large={i < 2} className={i < 2 ? "lg:col-span-3" : i === 4 ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2"} />
            ))}
          </div>
        </div>
      </section>

      <ProjectShowcase />

      <section id="process" aria-labelledby="process-h" className="section relative scroll-mt-20">
        <div className="wrap">
          <SectionHead eyebrow="How we work" id="process-h" draft="process" title={<>From first conversation to a <span className="em">working solution.</span></>}>
            Clear steps and no surprises. The scope is agreed in writing before anything is built, and timelines are estimated only once the work is understood.
          </SectionHead>
          <ProcessSteps />
        </div>
      </section>

      <MediaFeature />

      <section id="faq" aria-labelledby="faq-h" className="section scroll-mt-20">
        <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">FAQ</p>
            <DraftMark k="faq" className="mb-4" />
            <h2 id="faq-h" className="h2">Questions, <span className="em">answered.</span></h2>
            <p className="lead mt-6">Something else on your mind? Email <a href={`mailto:${site.email}`} className="font-semibold text-accent hover:underline">{site.email}</a>.</p>
          </div>
          <Faq />
        </div>
      </section>
      {/* FAQPage structured data only once the answers are approved and published word for word. */}
      {isApproved("faq") && <JsonLd data={faqLd(faqs)} />}
    </>
  );
}
