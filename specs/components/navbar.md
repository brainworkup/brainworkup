# Navbar

`src/components/site/Navbar.astro`. Two rows:

1. **Top strip** on `band`: the social links (GitHub, Twitter, Instagram,
   LinkedIn; `SocialLinks.astro`, Bootstrap Icons, URLs from `site.social`),
   icon-only in `on-band` with hover `band-link`, 40px tap targets, each with
   an `aria-label` and opening in a new tab. Replaced the old "New patients:
   call... or schedule online" line and email (Dec 2026). Focus ring
   `focus-on-band`.
2. **Header** on `bg` with a `border` rule: wordmark (`Wordmark.astro`, the
   placeholder striped sunset, plus "brainworkup / Neuropsychology"), then the
   three main links (`Dr. Trampush`, `Services`, `FAQ`) from `nav` in `site.ts`
   as clean normal-font text links (subtle `surface` pill + `link` colour on
   hover and when active with `aria-current="page"`), the borderless theme
   toggle, a vertical `border` divider on wider screens, and a prominent bubbly
   accent `Button` pill for `Contact`.

The nav
wraps with flexbox instead of collapsing behind a menu button: five items fit
on a phone in two lines and need no JavaScript. The theme toggle is a real
`<button>` whose `aria-label` names the theme it switches to.
