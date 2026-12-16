# BrainWorkup design specs

Read the relevant spec before changing UI. Palette: Malibu by Michael
Andreuzza (Sunrise = light, Sunset = dark). Structure copied from the Luria
specs; sizes are the site's own (17px base).

| Path          | Contents                                                                           |
| ------------- | ---------------------------------------------------------------------------------- |
| `color.md`    | Every colour role, both themes, with measured contrast                             |
| `components/` | One spec per component: button, hero, audience card, booking strip, navbar, footer |

## Token layers

1. **Layer 1, primitives** (`src/styles/tokens.css`). Raw hex values named
   `--mb-<hue>-<step>`. This is the only file in the site allowed to hold a
   colour code. Nothing but Layer 2 reads it.
2. **Layer 2, roles** (`@theme` in `src/styles/global.css`). Names that say
   what a colour is for: `--color-bg`, `--color-surface`, `--color-text`,
   `--color-text-muted`, `--color-accent`, `--color-link`, `--color-band`,
   card and callout grounds, decorative hues; plus `--spacing-gutter`,
   `--spacing-section`, `--radius-*`, `--text-*`, `--font-*`. Each colour role
   is `light-dark(<Sunrise primitive>, <Sunset primitive>)`, so the system
   setting works without JavaScript. Tailwind generates utilities from them
   (`bg-surface`, `text-text-muted`, `rounded-card`, `px-gutter`).
   Tailwind's own palette is switched off (`--color-*: initial`).
3. **Layer 3, components** (`src/components`, `src/layouts`, `src/pages`,
   Markdown in `src/content`). Use role utilities only. Never a hex code,
   `rgb()`, a Tailwind palette class (`blue-600`), or a `--mb-*` primitive.

Adding a colour: add the primitive(s) to Layer 1 for **both** themes, add a
role to Layer 2, add its text/ground pairs to `scripts/contrast.mjs`, then
regenerate the table in `color.md`.

## Theme

`<html>` has no `data-theme` by default and follows `prefers-color-scheme`.
The toggle (`ThemeToggle.astro`) sets `data-theme="light|dark"`, which pins
`color-scheme`, and stores the choice in `localStorage`; an inline script in
`Base.astro` re-applies it before first paint.

## Enforcement (both run in `npm run build`)

```sh
npm run token-audit         # fails on raw colours, palette classes or --mb-* outside src/styles
node scripts/contrast.mjs   # fails if any listed pair drops below 4.5:1 (3:1 non-text)
node scripts/contrast.mjs --md   # prints the table for color.md
```

A legitimate literal (the `<meta name="theme-color">` tags, which cannot read
CSS variables) is exempted in place with a `token-ok: <reason>` comment on the
same line. Every exemption needs a reason.
