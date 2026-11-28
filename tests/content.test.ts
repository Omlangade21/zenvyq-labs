import { describe, expect, it } from "vitest";
import { problems, process, projects, roles, services, stack } from "@/data/content";
import { contactFields } from "@/data/forms";
import { faqs } from "@/data/faq";
import { founderStory, whyExists } from "@/data/founder";
import { drafts } from "@/data/drafts";
import { isProjectStatus } from "@/data/status";

const APPROVED_SERVICES = [
  "Modern Website Development", "AI Solutions", "Business Automation", "Custom Software Development", "Technology Consulting & Custom Solutions",
];
const UNVERIFIED_TECH = /\bJava\b(?!Script)|Spring|Node\.js/;

describe("services (brief Part 1.2)", () => {
  it("are exactly the five approved services, in order", () => {
    expect(services.map((s) => s.title)).toEqual(APPROVED_SERVICES);
  });
  it("keep the existing public anchors and add consulting", () => {
    expect(services.map((s) => s.id)).toEqual(["websites", "ai", "automation", "software", "consulting"]);
  });
  it("each explain what it does, the problems, use cases and what to enquire about", () => {
    for (const s of services) {
      expect(s.what.length, s.id).toBeGreaterThan(40);
      expect(s.problems.length, s.id).toBeGreaterThanOrEqual(3);
      expect(s.useCases.length, s.id).toBeGreaterThanOrEqual(3);
      expect(s.enquire.length, s.id).toBeGreaterThanOrEqual(1);
    }
  });
  it("never offer social media marketing as a service", () => {
    expect(JSON.stringify(services.map((s) => ({ ...s, icon: undefined })))).not.toMatch(/social media/i);
  });
  it("feed the contact form options", () => {
    expect(contactFields.find((f) => f.name === "service")?.options).toEqual([...APPROVED_SERVICES, "Not sure yet"]);
  });
});

describe("evidence rules", () => {
  it("no unverified technology (Java, Spring, Node.js) appears in services, stack or projects", () => {
    const all = [...services.flatMap((s) => s.tech), ...stack.flatMap((g) => g.items), ...projects.flatMap((p) => [...p.tech, ...p.built, p.overview, p.summary])];
    expect(all.filter((t) => UNVERIFIED_TECH.test(t))).toEqual([]);
  });
  it("Bus Route Optimization is not featured on the homepage, but its project page data remains", () => {
    const bus = projects.find((p) => p.slug === "bus-route-optimization");
    expect(bus).toBeDefined();
    expect(bus?.featured).toBe(false);
  });
  it("project maturity labels use only the approved statuses", () => {
    for (const p of projects) if (p.maturity) expect(isProjectStatus(p.maturity), p.slug).toBe(true);
  });
  it("no careers role is advertised as open without approval", () => {
    expect(roles.filter((r) => r.status === "open")).toEqual([]);
    expect(roles.map((r) => r.title)).toContain("Digital Content & Marketing Intern");
  });
  it("problems each point to a real service", () => {
    const ids = new Set(services.map((s) => s.id));
    expect(problems).toHaveLength(6);
    for (const p of problems) expect(ids.has(p.service), p.text).toBe(true);
  });
  it("process is Discover → Plan → Build → Refine → Deliver", () => {
    expect(process.map((s) => s.title)).toEqual(["Discover", "Plan", "Build", "Refine", "Deliver"]);
  });
  it("copy makes no price, timeline, client or team-size claims", () => {
    const text = JSON.stringify({ faqs, founderStory, whyExists, problems, services: services.map((s) => ({ ...s, icon: undefined })) });
    expect(text).not.toMatch(/[₹$€£]\s?\d|\d+\s?(day|week|month)s?\b|\bclients? (include|like)\b|\b\d+\+? (clients|customers|projects delivered)\b|\bour team of\b/i);
  });
  it("every draft block is registered for review", () => {
    expect(Object.keys(drafts).sort()).toEqual(["aboutHero", "consulting", "faq", "founderStory", "heroSupport", "media", "problems", "process", "serviceDetails", "whyExists"]);
  });
});
