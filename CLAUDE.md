# CLAUDE.md

Guidance for coding agents working in this repository.

## What this is

The **Astro + Tailwind 4 website for brainworkup.org**: Dr. Joey Trampush's Los
Angeles neuropsychology practice (BrainWorkup Neuropsychology, LLC). A static
content and marketing site: condition and service pages, About/CV, Contact,
FAQ. Not an application or data pipeline. (It was a Quarto site until Dec 2026;
that source is in git history before the `astro-malibu` branch.)

## Stack

- **Astro 7**, static output to `dist/`, `trailingSlash: "always"` (every URL
  ends in `/`, matching the old Quarto URLs).
- **Tailwind 4** through `@tailwindcss/vite`; no `tailwind.config`.
- Fonts through the Astro Fonts API (Outfit headings, Karla body), self-hosted.
- `@astrojs/sitemap` makes `sitemap-index.xml`.
- **Netlify builds the site** (`netlify.toml`: `npm run build`, publish `dist`).
  Static only; no server runtime.
- Botpress chat (lazy-loaded), Google Analytics behind a consent banner.

## Commands

```sh
npm run dev           # local dev server
npm run build         # token audit + contrast check + astro build
npm run token-audit   # just the raw-colour check
node scripts/contrast.mjs --md   # contrast table for specs/color.md
```

## Where things live

- `src/config/site.ts`: **single source** for phone, email, booking URL,
  inquiry form, offices, GA id, disclaimer. Never type these into a page.
- `src/content/pages/<slug>/index.md`: one folder per URL (`/adhd/` etc.),
  schema in `src/content.config.ts`. Images sit next to the Markdown.
  Callouts are `<aside class="callout note|tip|important">`.
- `src/content/services.yml`: the service groups (Services page + section nav).
- `src/pages/`: `index.astro` (homepage), `contact.astro`, `services.astro`,
  `[...slug].astro` (all Markdown pages), llms.txt endpoints, `404.astro`.
- `src/components/{site,home,ui}`, `src/layouts/{Base,Page}.astro`.
- `public/`: favicons, PDFs, `robots.txt`, `_redirects`, and files whose URLs
  must not change (`/joey-trampush/jwt-fitted-512.jpg`, `/hero.webp`).

## Design tokens: read `specs/README.md` first

Malibu palette (Sunrise light, Sunset dark). Three layers: primitives in
`src/styles/tokens.css` (the only raw colours), roles in `@theme` in
`src/styles/global.css` as `light-dark()` pairs, components use role utilities
only. The build fails on a hex code, `rgb()`, Tailwind palette class or
`--mb-*` primitive in a page, layout, component or content file, and on any
listed text pair under 4.5:1 in either theme. New colour: add it to both
layers and to `scripts/contrast.mjs`.

## Content rules

- Must stay on the site: phone (213) 495-1155; ages 5 through adult; serving
  all of Southern California; and, once only, "diagnostic assessment center
  only, not a therapy provider" (on the FAQ, by the fees; Joey asked for it
  in one place, Dec 2026).
- No emoji, no exclamation marks, no PHI or patient information anywhere.
- Every page has a unique title and description (schema requires
  `description`); JSON-LD lives in the page frontmatter `jsonLd`.
- Keep URLs stable; add a 301 in `public/_redirects` for anything moved.

## Gotchas

- `.agents/`, `_adk_botpress/` and `_blog/` (unpublished) are not part of the
  build. Stray scratch files and `cf-2fa-verify_backup_codes.txt` must never be
  committed or published.
- `.gitignore` ignores `dist/`, `.astro/` and `_site/`; do not commit build output.
