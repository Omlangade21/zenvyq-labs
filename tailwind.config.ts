import type { Config } from "tailwindcss";
import { brand } from "./src/design/tokens";

// Semantic colours resolve to CSS variables (see globals.css), so utilities follow light sections and .ink sections.
// `brand.*` colours are fixed and never change with the surface.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("bg"), band: v("band"), card: v("card"), line: v("line"),
        fg: v("fg"), head: v("head"), muted: v("muted"), accent: v("accent"),
        blue: v("blue"), violet: v("violet"), cyan: v("cyan"), sel: v("sel"),
        btn: v("btn-bg"), "btn-fg": v("btn-fg"),
        brand,
      },
      fontFamily: {
        sans: ["'Hanken Grotesk Variable'", "system-ui", "sans-serif"],
        serif: ["'Fraunces Variable'", "Georgia", "serif"],
      },
      maxWidth: { wrap: "80rem", prose: "42rem" },
      borderRadius: { ui: "10px", card: "1rem", panel: "1.5rem" },
      boxShadow: {
        card: "0 1px 2px rgb(16 24 40 / 0.04), 0 8px 24px -14px rgb(16 24 40 / 0.14)",
        lift: "0 2px 4px rgb(16 24 40 / 0.05), 0 24px 48px -22px rgb(37 99 235 / 0.28)",
      },
      transitionTimingFunction: { brand: "var(--ease-brand)" },
      transitionDuration: { fast: "160ms", base: "240ms", slow: "450ms" },
    },
  },
  plugins: [],
};
export default config;
