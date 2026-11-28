import { describe, expect, it } from "vitest";
import { breadcrumbLd, faqLd, ids, servicesLd, siteGraph } from "@/lib/structured-data";
import { faqs } from "@/data/faq";
import { site } from "@/config/site";

const urls = (o: unknown): string[] => JSON.stringify(o).match(/https?:\/\/[^"]+/g) ?? [];

describe("structured data", () => {
  it("site graph has organisation, founder and website nodes linked by @id", () => {
    const g = siteGraph()["@graph"];
    expect(g.map((n) => n["@type"])).toEqual(["ProfessionalService", "Person", "WebSite"]);
    expect(g[0]["@id"]).toBe(ids.org);
    expect(JSON.stringify(g)).toContain(`"founder":{"@id":"${ids.founder}"}`);
  });
  it("uses only www site URLs and no invented business data", () => {
    const all = [siteGraph(), servicesLd(), breadcrumbLd([{ name: "Home", path: "/" }])];
    for (const u of urls(all).filter((u) => u.includes("zenvyqlabs.com"))) expect(u.startsWith("https://www.zenvyqlabs.com")).toBe(true);
    expect(JSON.stringify(all)).not.toMatch(/aggregateRating|review|address|telephone|priceRange|numberOfEmployees/i);
  });
  it("breadcrumbs are positioned and absolute", () => {
    const b = breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]);
    expect(b.itemListElement.map((i) => [i.position, i.item])).toEqual([[1, `${site.url}/`], [2, `${site.url}/services`]]);
  });
  it("lists the five services with the organisation as provider", () => {
    const l = servicesLd().itemListElement;
    expect(l).toHaveLength(5);
    for (const i of l) expect(i.item.provider["@id"]).toBe(ids.org);
  });
  it("FAQPage mirrors the FAQ content exactly", () => {
    const f = faqLd(faqs);
    expect(f.mainEntity.map((q) => [q.name, q.acceptedAnswer.text])).toEqual(faqs.map((q) => [q.q, q.a]));
  });
});
