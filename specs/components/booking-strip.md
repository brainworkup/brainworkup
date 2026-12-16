# Booking strip

`src/components/home/BookingStrip.astro`. Closes the homepage, Services and
every content page.

- Ground: gradient `sky` to `sun-pale` (a flat `night-800` in Sunset).
- Content: `h2` (default "Ready to talk it through?", overridable with the
  `heading` prop), one line on location and service area, then the primary
  "Schedule a consultation" button and the phone as a `band` button.
- Links come from `site.scheduleHref` and `site.phoneHref`.
- Uses `aria-labelledby` on its heading, so only one strip per page.
