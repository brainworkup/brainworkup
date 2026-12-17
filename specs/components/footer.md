# Footer

`src/components/site/Footer.astro`, on every page. Two parts:

1. **Topics index** on the sunset gradient (`sky` to `sun-pale`; flat
   `night-800` in Sunset): every evaluation topic from `services.yml` in four
   groups (Children and teens, Adults, Medicolegal, Areas of expertise),
   alphabetical within each, 14px. Headings and links in `text` (6.70 and
   8.27 in Sunrise); links underline on hover. Focus ring `focus` (3:1+ on
   both ends).
2. **Narrow strip** on `band`: footer nav from `nav` in `site.ts`
   ("Dr. Trampush" shows as "About"), then "© 2017–<build year> brainworkup" (lowercase, like the wordmark)
   in `on-band-muted` (no phone; Dec 2026). Focus ring `focus-on-band`.

Replaces the old pink booking band, which read as advertising (Dec 2026):
the colour stays, the sales pitch is gone.
