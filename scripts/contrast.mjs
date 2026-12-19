// Contrast check: resolves every text/ground role pair in both themes from
// the real token files and fails below WCAG AA (4.5:1 text, 3:1 large or
// non-text). `node scripts/contrast.mjs --md` prints the table used in
// specs/color.md.
import { readFileSync } from "node:fs";

const primitives = Object.fromEntries(
  [
    ...readFileSync("src/styles/tokens.css", "utf8").matchAll(
      /(--mb-[\w-]+):\s*(#[0-9a-f]{6})/gi,
    ),
  ].map((m) => [m[1], m[2]]),
);
// A role side is var(--mb-x) or color-mix(in srgb, var(--mb-a) N%, var(--mb-b)).
const resolve = (expr) => {
  const v = expr.match(/^var\((--mb-[\w-]+)\)$/);
  if (v) return primitives[v[1]];
  const m = expr.match(
    /^color-mix\(in srgb, var\((--mb-[\w-]+)\) (\d+(?:\.\d+)?)%, var\((--mb-[\w-]+)\)\)$/,
  );
  if (!m) throw new Error(`contrast: cannot resolve ${expr}`);
  const [a, b, t] = [primitives[m[1]], primitives[m[3]], Number(m[2]) / 100];
  return (
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.round(
          parseInt(a.slice(i, i + 2), 16) * t +
            parseInt(b.slice(i, i + 2), 16) * (1 - t),
        )
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
};
// Split light-dark(A, B) at its top-level comma.
const splitPair = (inner) => {
  let depth = 0;
  for (let i = 0; i < inner.length; i++) {
    if (inner[i] === "(") depth++;
    else if (inner[i] === ")") depth--;
    else if (inner[i] === "," && depth === 0)
      return [inner.slice(0, i).trim(), inner.slice(i + 1).trim()];
  }
  throw new Error(`contrast: bad light-dark(${inner})`);
};
const roles = Object.fromEntries(
  [
    ...readFileSync("src/styles/global.css", "utf8").matchAll(
      /--color-([\w-]+):\s*light-dark\(([\s\S]*?)\);/g,
    ),
  ].map((m) => {
    // Prettier wraps long light-dark() values across lines: collapse them first.
    const [light, dark] = splitPair(
      m[2].replace(/\s+/g, " ").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")"),
    );
    return [m[1], { light: resolve(light), dark: resolve(dark) }];
  }),
);

// [foreground role, background role, minimum ratio, where it is used]
const PAIRS = [
  ["text", "bg", 4.5, "body text"],
  ["text-muted", "bg", 4.5, "secondary text"],
  ["text", "surface", 4.5, "text on raised surface"],
  ["text-muted", "surface", 4.5, "secondary text on surface"],
  ["text-muted", "surface-warm", 4.5, "hero lede over warm ground"],
  ["eyebrow", "bg", 4.5, "hero eyebrow"],
  ["text", "surface-warm", 4.5, "text at the warm end of a page gradient"],
  [
    "eyebrow",
    "surface-warm",
    4.5,
    "eyebrow, worst case at the warm end of a gradient",
  ],
  ["link", "bg", 4.5, "links"],
  ["link-hover", "bg", 4.5, "links, hover"],
  ["link", "surface", 4.5, "links on surface"],
  ["on-accent", "accent", 4.5, "cookie banner Accept button"],
  ["text", "surface", 4.5, "secondary button label"],
  ["on-band", "band", 4.5, "band and footer text"],
  ["on-band-muted", "band", 4.5, "footer small print"],
  ["band-link", "band", 4.5, "links on band"],
  ["on-band", "band-raised", 4.5, "service card text"],
  ["on-band-muted", "band-raised", 4.5, "forensic card detail"],
  ["band-link", "band-raised", 4.5, "service card link"],
  ["text", "card-child", 4.5, "audience card: child"],
  ["card-child-ink", "card-child", 4.5, "audience card label: child"],
  ["text", "card-adult", 4.5, "audience card: adult"],
  ["text-muted", "card-adult", 4.5, "approach tile: Shown"],
  ["text-muted", "card-child", 4.5, "approach tile: Explained"],
  ["text-muted", "card-legal", 4.5, "approach tile: Discussed"],
  ["card-adult-ink", "card-adult", 4.5, "audience card label: adult"],
  ["text", "card-legal", 4.5, "audience card: legal"],
  ["card-legal-ink", "card-legal", 4.5, "audience card label: legal"],
  ["text", "note", 4.5, "callout: note"],
  ["text", "tip", 4.5, "callout: tip"],
  ["text", "important", 4.5, "callout: important"],
  ["text", "sky", 4.5, "footer topics, top of gradient"],
  ["text", "sun-pale", 4.5, "footer topics, bottom of gradient"],
  ["on-nav", "nav", 4.5, "navbar pill label"],
  ["on-nav", "nav-hover", 4.5, "navbar pill label, hover"],
  ["on-nav", "nav-shadow", 4.5, "navbar pill label, current page"],
  ["focus", "bg", 3, "focus ring (non-text)"],
  ["focus", "sky", 3, "focus ring on footer gradient, top (non-text)"],
  ["focus", "sun-pale", 3, "focus ring on footer gradient, bottom (non-text)"],
  ["focus-on-band", "band", 3, "focus ring on band (non-text)"],
  ["field-border", "surface", 3, "form field outline on its card (non-text)"],
  ["field-border", "bg", 3, "form field outline against its fill (non-text)"],
  [
    "focus",
    "surface-warm",
    3,
    "focus ring at the warm end of a page gradient (non-text)",
  ],
  ["photo-frame", "bg", 3, "About photo frame (non-text)"],
  [
    "photo-frame",
    "surface-warm",
    3,
    "About photo frame on warm ground (non-text)",
  ],
];

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let failed = 0;
const rows = PAIRS.map(([fg, bg, min, use]) => {
  const cells = ["light", "dark"].map((t) => {
    const f = roles[fg]?.[t];
    const b = roles[bg]?.[t];
    if (!f || !b) throw new Error(`unknown role in pair ${fg} on ${bg}`);
    const r = ratio(f, b);
    const ok = r >= min;
    if (!ok) failed++;
    return `${r.toFixed(2)}${ok ? "" : " FAIL"}`;
  });
  return `| \`${fg}\` on \`${bg}\` | ${use} | ${cells[0]} | ${cells[1]} | ${min} |`;
});

if (process.argv.includes("--md") || failed) {
  console.log(
    "| Pair | Used for | Sunrise (light) | Sunset (dark) | Min |\n| --- | --- | --- | --- | --- |",
  );
  console.log(rows.join("\n"));
}
if (failed) {
  console.error(`\ncontrast: ${failed} pair(s) below minimum`);
  process.exit(1);
}
console.log(`contrast: ${PAIRS.length} pairs pass in both themes`);
