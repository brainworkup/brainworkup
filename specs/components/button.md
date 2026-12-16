# Button

`src/components/ui/Button.astro`. A pill-shaped link (`<a>`).

**Used only for the four main navbar links** (Dr. Trampush, Services, FAQ,
Contact). There is no "Schedule an evaluation" button any more: Joey wants a
subtle site (Dec 2026), so every other call to action is a plain text link.

| Prop | Values |
| --- | --- |
| `href` | URL, required |
| `current` | `true` marks the current page: `aria-current="page"` and an underlined label (same colour as the others) |
| `class` | optional extra classes |

In the navbar all four are one size: 160px wide (`w-40`), 44px tall.
Ground `accent` (hover `accent-hover`), bold label `on-accent`,
4px offset shadow in `accent-shadow`, min-height 44px. Label contrast: 5.19 /
7.60 (Sunrise, normal / current), 7.09 / 10.15 (Sunset).
