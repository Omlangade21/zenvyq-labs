/**
 * Zenvyq Labs brand tokens: the single source of the approved palette (Phase 2, Part 1.1).
 *
 * Fixed brand colours live here. Theme-aware *semantic* colours (bg, fg, head, muted, accent…) are CSS
 * variables in src/app/globals.css, so the same utility class reads correctly in light sections and in
 * permanent dark (.ink) sections. See docs/phase2/design-system.md for usage rules.
 */
export const brand = {
  blue: "#2563EB", // Electric Blue: primary action, links, focus on light surfaces
  violet: "#6855E8", // Violet: secondary accent, gradient midpoint
  cyan: "#06B6D4", // Cyan: accent on dark (.ink) surfaces, gradient end
  navy: "#101828", // Midnight Navy: headings on light, background of dark feature sections
  white: "#F4F7FC", // Soft White: default page background
  ice: "#DCE8FA", // Ice Blue: subtle fills, selection, quiet borders
} as const;

/** Primary gradient: Electric Blue → Violet → Cyan. Use sparingly (see design-system.md). */
export const brandGradient = `linear-gradient(100deg, ${brand.blue} 0%, ${brand.violet} 52%, ${brand.cyan} 100%)`;

export type BrandColor = keyof typeof brand;
