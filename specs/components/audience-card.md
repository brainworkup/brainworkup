# Audience card

`src/components/home/AudienceCard.astro`. Three cards under "Who is the
evaluation for?", each a whole-card link.

| Prop    | Values                         |
| ------- | ------------------------------ |
| `href`  | section landing page           |
| `tone`  | `child`, `adult`, `legal`      |
| `title` | Outfit 26px heading text       |
| `label` | section name shown at the foot |
| slot    | one-sentence description       |

| Tone  | Ground       | Label ink        | Disc           |
| ----- | ------------ | ---------------- | -------------- |
| child | `card-child` | `card-child-ink` | `sun`          |
| adult | `card-adult` | `card-adult-ink` | `sage`         |
| legal | `card-legal` | `card-legal-ink` | `pacific-pale` |

The icon is decorative (`aria-hidden`); the card's text is its accessible
name. Grid: `repeat(auto-fit, minmax(min(100%, 300px), 1fr))`, gap 20px,
radius `card`. Lowest label contrast: 4.85 (legal, Sunrise).
