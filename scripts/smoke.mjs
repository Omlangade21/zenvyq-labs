#!/usr/bin/env node
/**
 * HTTP smoke test against a running build (local `next start` or a Vercel preview).
 *   BASE_URL=http://localhost:3000 npm run smoke
 * Checks: every key route returns 200 with a unique <title>, a canonical link and exactly one <h1>;
 * the skip link and main landmark exist; robots/sitemap respond; unknown routes return 404.
 * No dependencies; read-only GET requests only.
 */
const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const routes = ["/", "/services", "/projects", "/projects/auraverify", "/projects/macos-ai-assistant", "/about", "/careers", "/contact", "/privacy"];
const failures = [];
const titles = new Map();
const check = (ok, msg) => { if (!ok) failures.push(msg); };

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
  console.log(`✓ ${path}  ${title ?? ""}`);
}

for (const [path, type] of [["/robots.txt", "text/plain"], ["/sitemap.xml", "xml"]]) {
  const res = await fetch(BASE + path);
  check(res.status === 200 && (res.headers.get("content-type") ?? "").includes(type), `${path}: expected 200 ${type}, got ${res.status} ${res.headers.get("content-type")}`);
}
const missing = await fetch(`${BASE}/this-page-does-not-exist-${Date.now()}`);
check(missing.status === 404, `unknown route: expected 404, got ${missing.status}`);

if (failures.length) { console.error(`\n✗ ${failures.length} smoke check(s) failed against ${BASE}:\n  - ${failures.join("\n  - ")}`); process.exit(1); }
console.log(`\nAll smoke checks passed against ${BASE} (${routes.length} pages, robots, sitemap, 404).`);
