import localFont from "next/font/local";

/*
 * D2 (Phase B preview audit): the fonts used to load through Fontsource's CSS with `font-display: swap` and
 * no metric-matched fallback. Headings were first laid out in system-ui, then re-wrapped when Hanken Grotesk
 * arrived (the /projects hero went from two lines to one at 1350px), moving everything below by 73px:
 * CLS 0.212 on a cold desktop load.
 *
 * Fix: next/font/local serves the same Fontsource files (Latin subset, the only subset the site's text uses)
 * from our own origin and preloads them, with `font-display: optional`. The browser waits up to ~100ms for the
 * preloaded file; if it arrives (the normal case) the page renders in the web font from the first paint, and
 * if not, the metric-adjusted fallback is kept for that page view and the font is used from the next view on.
 * Either way a font can never swap after first paint, so it can't move layout. Metric matching alone was not
 * enough: even a size-adjusted Arial differs by a few percent per glyph, which still re-wrapped tightly tracked
 * headings at some widths. No new dependency.
 */
export const hankenGrotesk = localFont({
  src: "../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "optional",
  variable: "--font-sans",
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});

/*
 * Fraunces is only the italic accent (.em). next/font's automatic fallback for it is measured against upright
 * Times New Roman at the variable font's default optical size and comes out ~28% too wide (size-adjust
 * 126.81%), which still re-wraps headings. Instead:
 *  • a hand-tuned "Fraunces Fallback" face in globals.css: Times New Roman *Italic* at size-adjust 104%, the mean
 *    Fraunces/Times-Italic width ratio measured over all 23 accents on the site (range 0.98 to 1.09);
 *  • display "optional": the preloaded file is used if it arrives within the ~100ms block period (normally the
 *    case) and otherwise the fallback is kept for that page view, so the accent can never swap mid-page.
 */
export const fraunces = localFont({
  src: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-italic.woff2",
  weight: "100 900",
  style: "italic",
  display: "optional",
  variable: "--font-serif",
  fallback: ["Fraunces Fallback", "Georgia", "serif"],
  adjustFontFallback: false,
});
