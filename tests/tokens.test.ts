import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { brand } from "@/design/tokens";

/** WCAG 2.x contrast checks on the semantic tokens actually shipped in globals.css. */
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");

function block(selectorStart: string): Record<string, [number, number, number]> {
  const start = css.indexOf(selectorStart);
  if (start < 0) throw new Error(`selector not found: ${selectorStart}`);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  const out: Record<string, [number, number, number]> = {};
  for (const m of body.matchAll(/--([\w-]+):\s*(\d+)\s+(\d+)\s+(\d+)\s*;/g)) out[m[1]] = [+m[2], +m[3], +m[4]];
  return out;
}
const lum = ([r, g, b]: number[]) => {
  const c = [r, g, b].map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a: number[], b: number[]) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

const light = block(":root {");
const dark = { ...light, ...block(':root[data-theme="dark"]') };

// Text pairs that must meet WCAG AA for normal text (4.5:1).
const pairs: [fg: string, bg: string][] = [
  ["fg", "bg"], ["fg", "card"], ["fg", "band"],
  ["head", "bg"], ["head", "card"], ["head", "band"],
  ["muted", "bg"], ["muted", "card"], ["muted", "band"],
  ["accent", "bg"], ["accent", "card"],
  ["btn-fg", "btn-bg"],
];

describe("design tokens", () => {
  it("brand palette in globals.css matches src/design/tokens.ts", () => {
    for (const [name, value] of Object.entries(brand)) expect(light[`brand-${name}`], name).toEqual(hex(value));
  });
  for (const [surface, t] of [["light", light], ["ink / dark", dark]] as const) {
    describe(surface, () => {
      for (const [f, b] of pairs) {
        it(`${f} on ${b} ≥ 4.5:1`, () => {
          expect(t[f], `--${f} missing`).toBeDefined();
          expect(t[b], `--${b} missing`).toBeDefined();
          expect(contrast(t[f], t[b])).toBeGreaterThanOrEqual(4.5);
        });
      }
    });
  }
  it("focus ring (accent) is visible against page background ≥ 3:1 in both surfaces", () => {
    expect(contrast(light.accent, light.bg)).toBeGreaterThanOrEqual(3);
    expect(contrast(dark.accent, dark.bg)).toBeGreaterThanOrEqual(3);
  });
});
