# Button

`src/components/ui/Button.astro`. A pill-shaped link (`<a>`).

**Used for the navbar's primary `Contact` CTA pill.** The other navbar links
(`Dr. Trampush`, `Services`, `FAQ`) are plain text links; other page calls to
action remain plain text links.

| Prop      | Values                                                                              |
| --------- | ----------------------------------------------------------------------------------- |
| `href`    | URL, required                                                                       |
| `current` | `true` marks the current page: `aria-current="page"` and uses `accent-hover` ground |
| `class`   | optional extra classes                                                              |

Bubbly pill (`rounded-pill`, `min-h-12`, `px-7 py-2.5`) in `accent` ground with
`on-accent` semibold heading text (`hover:bg-accent-hover`, no underline),
matching the primary form and consent buttons.

The one `<button>` outside the consent banner is the contact form's Send
message (`InquiryForm.astro`), an accent pill like the banner's Accept. See
`inquiry-form.md`.
