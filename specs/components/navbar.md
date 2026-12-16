# Navbar

`src/components/site/Navbar.astro`. Two rows:

1. **Top strip** on `band`: "New patients: call (213) 495-1155 or schedule
   online" and the email, links in `band-link`. Focus ring switches to
   `focus-on-band`.
2. **Header** on `bg` with a `border` rule: wordmark (`Wordmark.astro`, the
   placeholder striped sunset, plus "brainworkup / Neuropsychology"), then the
   main nav from `nav` in `site.ts`, the "Schedule an evaluation" button
   (`sm`) and the theme toggle.

The current section gets `aria-current="page"` and an underline. The nav
wraps with flexbox instead of collapsing behind a menu button: five items fit
on a phone in two lines and need no JavaScript. The theme toggle is a real
`<button>` whose `aria-label` names the theme it switches to.
