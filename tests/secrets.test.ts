import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

/** Guardrails that keep server secrets out of browser bundles. */
const root = new URL("..", import.meta.url).pathname;
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx|mjs|js)$/.test(f) ? [p] : []; });
const files = walk(join(root, "src")).map((p) => ({ path: relative(root, p), text: readFileSync(p, "utf8") }));

// Public-by-design keys are allowed (Turnstile site keys are meant to be embedded in pages).
const ALLOWED_PUBLIC = new Set(["NEXT_PUBLIC_TURNSTILE_SITE_KEY"]);

describe("secret handling", () => {
  it("no NEXT_PUBLIC_ variable looks like a secret", () => {
    const offenders = files.flatMap((f) =>
      [...f.text.matchAll(/NEXT_PUBLIC_[A-Z0-9_]*(?:SECRET|KEY|TOKEN|PASSWORD|SERVICE_ROLE)[A-Z0-9_]*/g)]
        .map((m) => m[0]).filter((n) => !ALLOWED_PUBLIC.has(n)).map((n) => `${f.path}: ${n}`));
    expect(offenders).toEqual([]);
  });

  it(".env.example declares no secret under NEXT_PUBLIC_", () => {
    const example = readFileSync(join(root, ".env.example"), "utf8");
    const names = [...example.matchAll(/^(NEXT_PUBLIC_[A-Z0-9_]+)=/gm)].map((m) => m[1]);
    expect(names.filter((n) => /SECRET|KEY|TOKEN|PASSWORD|SERVICE_ROLE/.test(n) && !ALLOWED_PUBLIC.has(n))).toEqual([]);
  });

  it("client components never import server env", () => {
    const offenders = files.filter((f) => /^\s*["']use client["']/.test(f.text) && /@\/lib\/env\/server|lib\/env\/server/.test(f.text)).map((f) => f.path);
    expect(offenders).toEqual([]);
  });

  it("server env module is guarded by server-only", () => {
    expect(readFileSync(join(root, "src/lib/env/server.ts"), "utf8")).toMatch(/^import "server-only";/);
  });
});
