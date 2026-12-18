# Button

`src/components/ui/Button.astro`. A pill-shaped link (`<a>`).

**Used only for the four main navbar links** (Dr. Trampush, Services, FAQ,
Contact). There is no "Schedule an evaluation" button any more: Joey wants a
subtle site (Dec 2026), so every other call to action is a plain text link.

| Prop      | Values                                                                                                                    |
| --------- | ------------------------------------------------------------------------------------------------------------------------- |
| `href`    | URL, required                                                                                                             |
| `current` | `true` marks the current page: `aria-current="page"` and swaps the pill’s two colours (ground `nav-shadow`, shadow `nav`) |
| `class`   | optional extra classes                                                                                                    |

In the navbar all four are one size: 160px wide (`w-40`), 44px tall.
Ground `nav` (peach `apricot-200` `#ffd8b3`; hover `nav-hover`, `apricot-300`),
bold label `on-nav` (`ink-900`), 4px offset shadow in `nav-shadow` (light green
`green-300` `#aadfaa`). The same in both themes (Joey's pick, Dec 2026).
The current page reverses them: ground `nav-shadow`, shadow `nav` (no underline).
Label contrast measured in `color.md`.

The one `<button>` outside the consent banner is the contact form's Send
message (`InquiryForm.astro`), an accent pill like the banner's Accept. See
`inquiry-form.md`.
