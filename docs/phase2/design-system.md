# Design system foundations (Phase A)

Approved direction: **light-first, with permanent Midnight Navy feature sections.**

## Palette

| Token | Hex | Role |
|---|---|---|
| Electric Blue | `#2563EB` | Primary actions, links, focus ring on light |
| Violet | `#6855E8` | Secondary accent; gradient midpoint |
| Cyan | `#06B6D4` | Accent on navy; gradient end |
| Midnight Navy | `#101828` | Headings on light; background of `.ink` sections |
| Soft White | `#F4F7FC` | Page background |
| Ice Blue | `#DCE8FA` | Selection, quiet fills |

Source of truth: `src/design/tokens.ts` (fixed brand values) and `src/app/globals.css` (semantic CSS variables). `tests/tokens.test.ts` fails if the two drift apart.

## Semantic tokens

Use semantic utilities (`bg-bg`, `text-head`, `text-muted`, `text-accent`, `border-line`, `bg-card`, `bg-band`, `bg-btn`). They change automatically inside `.ink` sections. Use `brand-*` utilities (`bg-brand-violet`…) only when a colour must *not* change with the surface.

| Token | Light | Ink / dark |
|---|---|---|
| `bg` | Soft White | Midnight Navy |
| `band` | `#EAF1FB` | `#162035` |
| `card` | `#FFFFFF` | `#1B2740` |
| `fg` (body) | `#344054` | `#CDD5E2` |
| `head` | Midnight Navy | Soft White |
| `muted` | `#475467` | `#9BA8BE` |
| `accent` | Electric Blue | Cyan |
| `btn` / `btn-fg` | Blue / white | Cyan / navy |

### Measured contrast (WCAG 2.x, enforced by tests ≥ 4.5:1)

| Pair | Light | Ink |
|---|---|---|
| body on page | 9.74 | 12.01 |
| heading on page | 16.53 | 16.53 |
| muted on page / card | 7.16 / 7.69 | 7.38 / 6.19 |
| accent text on page | **4.81** (tightest) | 7.31 |
| button label on button | 5.17 | 7.31 |

## Surfaces

- `Section` component (`src/components/Section.tsx`) with `tone="default" | "band" | "ink"`.
- `.ink` = permanent dark feature section in every theme. Use it for 2–3 feature moments per page (e.g. project showcase, Zenvyq Media, final CTA), not for alternate sections in general.
- Dark mode is an **opt-in** preference (moon icon). It is no longer driven by the OS. A previously saved "dark" choice is still honoured. See the Phase A report for the decision on whether to keep it.

## Gradient rules

`--grad-brand` (Blue → Violet → Cyan) via `.text-gradient`, `.bg-brand-gradient`, `.rule-gradient`.
- Use it on large display words, thin rules, small marks and focus moments, at most once or twice per viewport.
- Don't use it on body text, small text, entire backgrounds or buttons by default. Gradient text on navy falls below 4.5:1 at its blue end, so use it for large text only.

## Type

Hanken Grotesk Variable (UI/body) and Fraunces Variable italic (`.em` accent words), both self-hosted via Fontsource, so there are no third-party font requests. The scale is `.display`, `.h1`, `.h2`, `.h3`, `.lead`, `.eyebrow`; headings use `text-wrap: balance`.

## Shape, depth, motion

- Radius: `rounded-ui` 10px (controls), `rounded-card` 16px, `rounded-panel` 24px.
- Shadow: `shadow-card` (resting), `shadow-lift` (hover, blue-tinted). `.card-lift` combines them with a 2px rise that is disabled under reduced motion.
- Motion: `ease-brand` `cubic-bezier(.2,.7,.2,1)`, durations `fast` 160 / `base` 240 / `slow` 450 ms. `prefers-reduced-motion` disables reveals and transitions globally.

## Components added or changed in Phase A

| Component | Change |
|---|---|
| `Button` | `size="sm"`; new `ActionButton` (`<button>`) with the same styles |
| `Section` | New: tone + landmark labelling |
| `StatusBadge` + `src/data/status.ts` | New: the four approved project maturity labels (not yet used by pages; Phase C) |
| `Navbar` | Mobile menu focus management (focus in, Tab trap, Escape restores focus, closes on resize to desktop), correct `aria-current`, 44px toggle, email link in menu |
| `ThemeSelector` | Light / Dark only, light default |
| Layout | `main` is focusable for the skip link; light `theme-color`; `rounded-ui` now defined (was referenced but missing, so the skip link, menu button and theme switch had no radius) |
| Open Graph image | Rebuilt on the brand palette with the gradient rule |
