import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { projectStatuses } from "@/data/status";

const appDir = new URL("../src/app", import.meta.url).pathname;
/** True if a static App Router page exists for the path, or a dynamic [param] page covers it. */
function routeExists(path: string): boolean {
  if (path === "" || path === "/") return existsSync(`${appDir}/page.tsx`);
  const parts = path.replace(/^\//, "").split("/");
  if (existsSync(`${appDir}/${parts.join("/")}/page.tsx`)) return true;
  if (parts.length === 2) return existsSync(`${appDir}/${parts[0]}/[slug]/page.tsx`);
  return false;
}

describe("navigation and SEO routes", () => {
  it("every primary navigation link points to an existing page", () => {
    const missing = site.nav.map((l) => l.href).filter((h) => !routeExists(h));
    expect(missing).toEqual([]);
  });

  it("sitemap entries are absolute, unique and resolve to pages", () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const u of urls) {
      expect(u.startsWith(site.url)).toBe(true);
      expect(routeExists(u.slice(site.url.length)), u).toBe(true);
    }
  });

  it("robots allows crawling and points to the sitemap", () => {
    const r = robots();
    expect(r.sitemap).toBe(`${site.url}/sitemap.xml`);
    expect(JSON.stringify(r.rules)).not.toContain('"disallow":"/"');
  });

  it("site config carries the verified Zenvyq Media channel id and the primary inbox", () => {
    expect(site.media.channelId).toMatch(/^UC[\w-]{22}$/);
    expect(site.email).toBe("hello@zenvyqlabs.com");
  });

  it("approved project maturity labels are exactly the four in the brief", () => {
    expect(Object.values(projectStatuses).map((s) => s.label)).toEqual(["Shipped", "Working Prototype", "In Development", "Concept / Earlier Work"]);
  });
});

describe("primary host (www)", () => {
  it("defaults and normalises to https://www.zenvyqlabs.com", async () => {
    const { canonicalSiteUrl, PRIMARY_SITE_URL } = await import("@/config/site");
    expect(PRIMARY_SITE_URL).toBe("https://www.zenvyqlabs.com");
    for (const v of [undefined, "", "https://zenvyqlabs.com", "https://zenvyqlabs.com/", "http://zenvyqlabs.com", "https://www.zenvyqlabs.com/", "not a url"]) {
      expect(canonicalSiteUrl(v), String(v)).toBe(PRIMARY_SITE_URL);
    }
    expect(canonicalSiteUrl("http://localhost:3000/")).toBe("http://localhost:3000");
  });

  it("site.url, sitemap and robots never use the bare redirecting host", () => {
    const all = [site.url, robots().sitemap, ...sitemap().map((e) => e.url)].join(" ");
    expect(all).not.toMatch(/https?:\/\/zenvyqlabs\.com/);
  });
});
