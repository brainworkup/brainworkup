# BrainWorkup design specs

Read the relevant spec before changing UI. Palette: Malibu by Michael Andreuzza
(Sunrise = light, Sunset = dark). Structure copied from the Luria specs; sizes
are the site's own (17px base).

  | Path          | Contents                                                                           |
  | ------------- | ---------------------------------------------------------------------------------- |
  | `color.md`    | Every colour role, both themes, with measured contrast                             |
  | `components/` | One spec per component: button, hero, audience card, navbar, footer, inquiry form  |

## Token layers

1. **Layer 1, primitives** (`src/styles/tokens.css`, **generated** by
   `scripts/palette.mjs`). One 50–950 scale per Malibu hue (sand, ink, coral,
   apricot, sun, sage, teal, pacific, green, night) on a shared OKLCH lightness
   curve, Dabbit-style, so the same step means the same lightness in every hue.
   The colours the site uses are **anchors** in the script and come out exactly;
   the other steps are generated around them. Named `--mb-<hue>-<step>`. This is
   the only file allowed to hold a colour code, and only Layer 2 reads it. To
   change a colour, edit the anchors and run `npm run palette`; the build fails
   if `tokens.css` is out of date.
2. **Layer 2, roles** (`@theme` in `src/styles/global.css`). Names that say what
   a colour is for: `--color-bg`, `--color-surface`, `--color-text`,
   `--color-text-muted`, `--color-accent`, `--color-link`, `--color-band`, card
   and callout grounds, decorative hues; plus `--spacing-gutter`,
   `--spacing-section`, `--radius-*`, `--text-*`, `--font-*`. Each colour role
   is `light-dark(<Sunrise primitive>, <Sunset primitive>)`, so the system
   setting works without JavaScript. Tailwind generates utilities from them
   (`bg-surface`, `text-text-muted`, `rounded-card`, `px-gutter`). Tailwind's
   own palette is switched off (`--color-*: initial`).
3. **Layer 3, components** (`src/components`, `src/layouts`, `src/pages`,
   Markdown in `src/content`). Use role utilities only. Never a hex code,
   `rgb()`, a Tailwind palette class (`blue-600`), or a `--mb-*` primitive.

Adding a colour: pick a step from the scales (or add an anchor in
`scripts/palette.mjs` and run `npm run palette`) for **both** themes, add a role
to Layer 2, add its text/ground pairs to `scripts/contrast.mjs`, then regenerate
the table in `color.md`.

## Theme

`<html>` has no `data-theme` by default and follows `prefers-color-scheme`. The
toggle (`ThemeToggle.astro`) sets `data-theme="light|dark"`, which pins
`color-scheme`, and stores the choice in `localStorage`; an inline script in
`Base.astro` re-applies it before first paint.

## Enforcement (both run in `npm run build`)

```sh
node scripts/palette.mjs --check   # fails if tokens.css drifts from the anchors
npm run token-audit         # fails on raw colours, palette classes or --mb-* outside src/styles
node scripts/contrast.mjs   # fails if any listed pair drops below 4.5:1 (3:1 non-text)
node scripts/contrast.mjs --md   # prints the table for color.md
```

A legitimate literal (the `<meta name="theme-color">` tags, which cannot read
CSS variables) is exempted in place with a `token-ok: <reason>` comment on the
same line. Every exemption needs a reason.
