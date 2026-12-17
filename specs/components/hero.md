# Hero

`src/components/home/Hero.astro` (homepage) and the title block in
`src/layouts/Page.astro` (content pages) share the same ground.

- Ground: vertical gradient `bg` to `surface-warm`.
- Order: eyebrow (`eyebrow`, bold, "Serving all of Southern California, ages 5
  through adult"), `h1` in Outfit at `text-display` (36 to 56px), lede in
  `text-lede` / `text-muted`. No buttons (the navbar holds the one call to action). The diagnostic-only
  line is not repeated here; it appears once, on the FAQ by the fees.
- Art: `SunsetArt.astro`, an inline SVG drawn only with decorative roles
  (`fill-sun`, `fill-coral`...), so it changes with the theme. It carries
  `role="img"` and an `aria-label`.
- Layout: two flex columns that wrap below about 850px; text first.
- One `h1` per page. Practice facts (phone, ages, disclaimer) come from
  `src/config/site.ts`, never typed in place.
- Homepage headline: "Careful evaluations. Clear answers." (set by Joey, Dec 2026).
