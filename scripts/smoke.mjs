#!/usr/bin/env node
/**
 * HTTP smoke test against a running build (local `next start` or a Vercel preview).
 *   BASE_URL=http://localhost:3000 npm run smoke
 * Checks: every key route returns 200 with a unique <title>, a canonical link and exactly one <h1>;
 * the skip link and main landmark exist; robots/sitemap respond; unknown routes return 404.
 * Phase B additions: www canonicals, JSON-LD parses, breadcrumbs on inner pages, no unverified technology,
 * homepage section order, five services, careers labelling, /contact form and metadata in <head>,
 * no visible draft labels and FAQPage JSON-LD on the homepage.
 * No dependencies; read-only GET requests only.
 */
const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const routes = ["/", "/services", "/projects", "/projects/auraverify", "/projects/macos-ai-assistant", "/about", "/careers", "/contact", "/privacy"];
const failures = [];
const titles = new Map();
const check = (ok, msg) => { if (!ok) failures.push(msg); };
const CANONICAL = (process.env.EXPECT_CANONICAL ?? "https://www.zenvyqlabs.com").replace(/\/$/, "");
const SERVICES = ["Modern Website Development", "AI Solutions", "Business Automation", "Custom Software Development", "Technology Consulting &amp; Custom Solutions"];
const pages = {};

for (const path of routes) {
  const res = await fetch(BASE + path, { redirect: "manual" });
  check(res.status === 200, `${path}: expected 200, got ${res.status}`);
  if (res.status !== 200) continue;
  const html = await res.text();
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  check(Boolean(title), `${path}: missing <title>`);
  if (title) { check(!titles.has(title), `${path}: duplicate title "${title}" (also ${titles.get(title)})`); titles.set(title, path); }
  check(/<link rel="canonical" href="[^"]+"/.test(html), `${path}: missing canonical link`);
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  check(h1s === 1, `${path}: expected exactly one <h1>, found ${h1s}`);
  check(html.includes('href="#main"') && /<main[^>]*id="main"/.test(html), `${path}: missing skip link or main landmark`);
  check(/<html[^>]*lang="en"/.test(html), `${path}: missing lang attribute`);
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  check(canon.startsWith(CANONICAL), `${path}: canonical ${canon} does not use ${CANONICAL}`);
  const ogUrl = html.match(/<meta property="og:url" content="([^"]+)"/)?.[1] ?? "";
  check(ogUrl === canon, `${path}: og:url ${ogUrl} does not match canonical ${canon}`);
  check(/<meta property="og:image" content="[^"]+"/.test(html), `${path}: missing og:image`);
  const lds = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const parsed = [];
  for (const raw of lds) { try { parsed.push(JSON.parse(raw)); } catch { check(false, `${path}: JSON-LD does not parse`); } }
  check(parsed.some((d) => JSON.stringify(d).includes("ProfessionalService")), `${path}: missing organisation JSON-LD`);
  if (path !== "/") check(parsed.some((d) => d["@type"] === "BreadcrumbList") && html.includes('aria-label="Breadcrumb"'), `${path}: missing breadcrumbs`);
  const text = html.replace(/<script[\s\S]*?<\/script>/g, " ");
  check(!/\bJava\b(?!Script)|Spring Boot|Node\.js/.test(text), `${path}: mentions an unverified technology (Java/Spring Boot/Node.js)`);
  check(!/Draft copy|pending review/i.test(text), `${path}: visible draft label`);
  pages[path] = html;
  console.log(`✓ ${path}  ${title ?? ""}`);
}

// Homepage: brief section order, five services, Bus Route not featured, media links only (no embeds).
{
  const home = pages["/"] ?? "";
  const order = ["hero-h", "problems-h", "services-h", "projects-h", "process-h", "media-h", "faq-h", "cta-h"].map((id) => home.indexOf(`id="${id}"`));
  check(order.every((i) => i > 0) && order.every((v, i) => i === 0 || v > order[i - 1]), `/: homepage sections missing or out of order (${order.join(",")})`);
  for (const s of SERVICES) check(home.includes(s), `/: missing service "${s}"`);
  check(!/Bus Route/.test(home.replace(/<script[\s\S]*?<\/script>/g, " ")), "/: Bus Route Optimization should not be featured on the homepage");
  check(/"@type":"FAQPage"/.test(home), "/: FAQPage JSON-LD missing (FAQ copy is approved)");
  check(!/<iframe/i.test(home) && home.includes("youtube.com/@zenvyq-media"), "/: media section must link to the channel without embeds");
  const svc = pages["/services"] ?? "";
  for (const id of ["websites", "ai", "automation", "software", "consulting"]) check(svc.includes(`id="${id}"`), `/services: missing anchor #${id}`);
  const careers = (pages["/careers"] ?? "").replace(/<script[\s\S]*?<\/script>/g, " ");
  check((careers.match(/Previous role · not currently open/g) ?? []).length === 3 && !/>Open</.test(careers), "/careers: every role must be labelled as previous and not open");
  // D3: /contact is static and reads ?service= on the client, so the preselection itself is checked in a browser.
  // Here: the prerendered form (with the service option) is served, and metadata sits in <head>, not <body>.
  const contact = await (await fetch(`${BASE}/contact?service=consulting`)).text();
  check(/<option value="Technology Consulting &amp; Custom Solutions"/.test(contact), "/contact?service=consulting: form with service options missing");
  const headEnd = contact.indexOf("</head>");
  for (const re of [/<title>/, /<meta name="description"/, /<link rel="canonical"/]) {
    const at = contact.search(re);
    check(at > -1 && at < headEnd, `/contact: ${re.source} must be in <head>`);
  }
  const sitemapXml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  check(!/<loc>https?:\/\/zenvyqlabs\.com/.test(sitemapXml) && sitemapXml.includes(`<loc>${CANONICAL}`), "sitemap: entries must use the canonical www host");
  check(sitemapXml.includes("/projects/bus-route-optimization"), "sitemap: Bus Route project entry must remain until Phase C");
}

for (const [path, type] of [["/robots.txt", "text/plain"], ["/sitemap.xml", "xml"]]) {
  const res = await fetch(BASE + path);
  check(res.status === 200 && (res.headers.get("content-type") ?? "").includes(type), `${path}: expected 200 ${type}, got ${res.status} ${res.headers.get("content-type")}`);
}
const missing = await fetch(`${BASE}/this-page-does-not-exist-${Date.now()}`);
check(missing.status === 404, `unknown route: expected 404, got ${missing.status}`);

if (failures.length) { console.error(`\n✗ ${failures.length} smoke check(s) failed against ${BASE}:\n  - ${failures.join("\n  - ")}`); process.exit(1); }
console.log(`\nAll smoke checks passed against ${BASE} (${routes.length} pages, robots, sitemap, 404).`);
