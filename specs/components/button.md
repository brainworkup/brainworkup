# Button

`src/components/ui/Button.astro`. A pill-shaped link (`<a>`); every button on
the site navigates, so there is no `<button>` variant.

| Prop      | Values                              | Default   |
| --------- | ----------------------------------- | --------- |
| `href`    | URL                                 | required  |
| `variant` | `primary`, `secondary`, `band`      | `primary` |
| `size`    | `md` (min-height 48px), `sm` (44px) | `md`      |

| Variant   | Ground                         | Label       | Extra                                                                 |
| --------- | ------------------------------ | ----------- | --------------------------------------------------------------------- |
| primary   | `accent`, hover `accent-hover` | `on-accent` | 4px offset shadow in `accent-shadow` (the mockup's apricot underline) |
| secondary | `surface`                      | `text`      | 2px `text` border                                                     |
| band      | `band`, hover `band-raised`    | `on-band`   | for the phone button on light grounds                                 |

Rules: one primary per view region; labels are verbs ("Schedule online") or
the phone number; no exclamation marks. Touch target is never below 44px.
Contrast: 5.19 (Sunrise) and 7.09 (Sunset) for the primary label.
