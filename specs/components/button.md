# Button

`src/components/ui/Button.astro`. A pill-shaped link (`<a>`).

**Used only for the four main navbar links** (Dr. Trampush, Services, FAQ,
Contact). There is no "Schedule an evaluation" button any more: Joey wants a
subtle site (Dec 2026), so every other call to action is a plain text link.

| Prop | Values |
| --- | --- |
| `href` | URL, required |
| `current` | `true` marks the current page: `aria-current="page"` and the darker `accent-hover` ground |
| `class` | optional extra classes |

Ground `accent` (hover and current `accent-hover`), bold label `on-accent`,
4px offset shadow in `accent-shadow`, min-height 44px. Label contrast: 5.19 /
7.60 (Sunrise, normal / current), 7.09 / 10.15 (Sunset).
