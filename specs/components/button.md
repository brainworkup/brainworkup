# Button

`src/components/ui/Button.astro`. A pill-shaped link (`<a>`).

**The site uses one button:** "Schedule an evaluation" in the navbar, on every
page. Joey asked for a subtle site (Dec 2026), so every other call to action is
a plain text link. Do not add buttons to pages; use a link.

| Prop | Values |
| --- | --- |
| `href` | URL, required |
| `class` | optional extra classes |

Ground `accent` (hover `accent-hover`), label `on-accent`, 4px offset shadow in
`accent-shadow`, min-height 44px. Label contrast: 5.19 (Sunrise), 7.09 (Sunset).
