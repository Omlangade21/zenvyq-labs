import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/*
 * Guard for D1 (Phase B preview audit): a responsive grid with no base column track gets an implicit
 * `auto` track that grows to its content's min-content width, so on narrow phones the content runs past the
 * viewport and is clipped by `overflow-hidden` sections. Every grid that switches columns at a breakpoint must
 * declare `grid-cols-1` (minmax(0, 1fr)) for the mobile layout.
 */
function tsxFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? tsxFiles(p) : p.endsWith(".tsx") ? [p] : [];
  });
}

describe("layout", () => {
  it("every responsive grid declares a grid-cols-1 mobile track", () => {
    const offenders: string[] = [];
    for (const file of tsxFiles(join(process.cwd(), "src"))) {
      for (const m of readFileSync(file, "utf8").matchAll(/className="([^"]*)"/g)) {
        const cls = m[1].split(/\s+/);
        const responsive = cls.some((c) => /^(sm|md|lg|xl):grid-cols-/.test(c));
        if (cls.includes("grid") && responsive && !cls.includes("grid-cols-1")) offenders.push(`${file}: ${m[1]}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
