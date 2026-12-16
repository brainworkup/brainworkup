# Booking strip

`src/components/home/BookingStrip.astro`. Closes the homepage, Services and
the content pages.

- Ground: gradient `sky` to `sun-pale` (a flat `night-800` in Sunset).
- Content: `h2` (default "Ready to talk it through?", overridable with the
  `heading` prop; Services uses "Call or contact us anytime"), one line of
  text (slot), then the phone number and "Contact us" as underlined ink links.
  No buttons. Links use `text` on the gradient (6.70 and 8.27 in Sunrise); the
  coral link colour fails on the pink end.
- Hidden on the FAQ (`bookingStrip: false` in its frontmatter).
- The phone link comes from `site.phoneHref`.
- Uses `aria-labelledby` on its heading, so only one strip per page.
