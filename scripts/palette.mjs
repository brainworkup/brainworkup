// Palette generator: a few Malibu anchor colours in, full 50–950 scales out
// (the Dabbit idea: one shared lightness curve across hues, in OKLCH).
// Anchors are the exact colours the site already uses and are kept verbatim;
// every other step is generated between or beyond them along the curve.
//   node scripts/palette.mjs          rewrite src/styles/tokens.css
//   node scripts/palette.mjs --check  fail if tokens.css is out of date
import { readFileSync, writeFileSync } from "node:fs";

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
// Target OKLCH lightness per step, shared by every hue.
const CURVE = {
  50: 0.975,
  100: 0.95,
  200: 0.9,
  300: 0.84,
  400: 0.76,
  500: 0.67,
  600: 0.58,
  700: 0.5,
  800: 0.42,
  900: 0.34,
  950: 0.26,
};

// Malibu by Michael Andreuzza. Sunrise anchors are the light theme, Sunset's the dark.
const SCALES = {
  sand: {
    note: "warm paper; Sunrise grounds, Sunset ink",
    anchors: { 50: "#fffaf3", 100: "#fdf6ec", 200: "#f2e9e1", 300: "#ecdccb" },
  },
  ink: {
    note: "Sunrise text (darkened from Malibu slate #526479 for 4.5:1)",
    anchors: { 200: "#d9dfe6", 700: "#4a5d72", 800: "#3a5068", 900: "#2f4256" },
  },
  coral: {
    note: "brand accent; 600 is the deep coral of buttons and links",
    anchors: {
      300: "#f3c6bd",
      400: "#e79680",
      500: "#da5d3c",
      600: "#b9432a",
      700: "#9e3a24",
      800: "#8f3320",
    },
  },
  apricot: {
    note: "warm tints; 200 is the peach of the navbar pills",
    anchors: { 100: "#fbe7d6", 200: "#ffd8b3", 300: "#efc3a1", 400: "#e7a26e" },
  },
  sun: {
    note: "sunset stripes, child card",
    anchors: { 100: "#f9e4b8", 200: "#f0d48a", 300: "#f4c95d" },
  },
  sage: {
    note: "adult card, tip callout",
    anchors: { 200: "#d6e7e0", 300: "#a7c8bd", 500: "#78aa9a" },
  },
  teal: {
    note: "eyebrows, sea",
    anchors: { 400: "#83b4b5", 600: "#418b8d", 700: "#2f6f72", 800: "#265c5e" },
  },
  pacific: {
    note: "focus ring, legal card, note callout",
    anchors: {
      100: "#e3e8f2",
      300: "#b4bcdb",
      400: "#9fb3d6",
      500: "#8b95bb",
      700: "#3c63a6",
    },
  },
  green: {
    note: "light green: the navbar pill shadow",
    anchors: { 300: "#aadfaa" },
  },
  night: {
    note: "Sunset grounds",
    anchors: {
      300: "#c9c1d6",
      700: "#4a4566",
      800: "#393552",
      900: "#2a273f",
      950: "#1f1d32",
    },
  },
};

// --- sRGB <-> OKLCH -------------------------------------------------------
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c) =>
  c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
function hexToOklch(hex) {
  const [r, g, b] = [1, 3, 5].map((i) =>
    toLin(parseInt(hex.slice(i, i + 2), 16) / 255),
  );
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    L,
    C: Math.hypot(A, B),
    H: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360,
  };
}
function oklchToRgb({ L, C, H }) {
  const a = C * Math.cos((H * Math.PI) / 180),
    b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(toGam);
}
const inGamut = (rgb) => rgb.every((c) => c >= -1e-4 && c <= 1 + 1e-4);
function oklchToHex(c) {
  let { C } = c; // reduce chroma until the colour fits sRGB
  while (!inGamut(oklchToRgb({ ...c, C })) && C > 0) C -= 0.002;
  return (
    "#" +
    oklchToRgb({ ...c, C: Math.max(C, 0) })
      .map((v) =>
        Math.round(Math.min(1, Math.max(0, v)) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}
const lerp = (a, b, t) => a + (b - a) * t;
const lerpHue = (a, b, t) => a + (((((b - a) % 360) + 540) % 360) - 180) * t;

// --- scale generation -----------------------------------------------------
function buildScale(anchors) {
  const pinned = Object.keys(anchors)
    .map(Number)
    .sort((a, b) => a - b);
  const lch = Object.fromEntries(
    pinned.map((s) => [s, hexToOklch(anchors[s])]),
  );
  const out = {};
  for (const step of STEPS) {
    if (anchors[step]) {
      out[step] = anchors[step].toLowerCase();
      continue;
    }
    const lo = [...pinned].reverse().find((s) => s < step),
      hi = pinned.find((s) => s > step);
    let c;
    if (lo !== undefined && hi !== undefined) {
      // Between two anchors: walk the curve, rescaled to land on both anchors exactly.
      const t = (CURVE[lo] - CURVE[step]) / (CURVE[lo] - CURVE[hi]);
      c = {
        L: lerp(lch[lo].L, lch[hi].L, t),
        C: lerp(lch[lo].C, lch[hi].C, t),
        H: lerpHue(lch[lo].H, lch[hi].H, t),
      };
    } else {
      // Beyond the last anchor: follow the curve, keep the hue, taper chroma toward the ends.
      const near = lch[lo ?? hi];
      const L =
        lo === undefined
          ? Math.max(CURVE[step], near.L + 0.01)
          : Math.min(CURVE[step], near.L - 0.01);
      const taper = Math.max(0.15, 1 - Math.abs(L - near.L) * 2.2);
      c = { L, C: near.C * taper, H: near.H };
    }
    out[step] = oklchToHex(c);
  }
  return out;
}

const scales = Object.fromEntries(
  Object.entries(SCALES).map(([name, s]) => [name, buildScale(s.anchors)]),
);

// Self-check: anchors survive verbatim and every scale gets darker step by step.
for (const [name, s] of Object.entries(SCALES)) {
  for (const [step, hex] of Object.entries(s.anchors))
    if (scales[name][step] !== hex.toLowerCase())
      throw new Error(`${name}-${step} anchor changed`);
  const Ls = STEPS.map((st) => hexToOklch(scales[name][st]).L);
  Ls.slice(1).forEach((L, i) => {
    if (L >= Ls[i])
      throw new Error(
        `${name}: ${STEPS[i + 1]} is not darker than ${STEPS[i]}`,
      );
  });
}

const body = Object.entries(scales)
  .map(
    ([name, s]) =>
      `  /* ${name}: ${SCALES[name].note} */\n` +
      STEPS.map(
        (st) =>
          `  --mb-${name}-${st}: ${s[st]};${SCALES[name].anchors[st] ? " /* anchor */" : ""}`,
      ).join("\n"),
  )
  .join("\n\n");
const css = `/* ============================================================
   LAYER 1 — PRIMITIVES (Malibu, by Michael Andreuzza)
   GENERATED by scripts/palette.mjs — edit the anchors there, then run
   \`node scripts/palette.mjs\`. Do not edit this file by hand.
   One 50–950 scale per hue on a shared OKLCH lightness curve; the
   colours the site uses are anchors and are kept exactly.
   The ONLY file in the site allowed to contain raw colour codes.
   Only global.css @theme (Layer 2) reads these.
   ============================================================ */
:root {
${body}
}
`;

const path = "src/styles/tokens.css";
if (process.argv.includes("--check")) {
  if (readFileSync(path, "utf8") !== css) {
    console.error(
      "palette: tokens.css is out of date; run node scripts/palette.mjs",
    );
    process.exit(1);
  }
  console.log("palette: tokens.css up to date");
} else {
  writeFileSync(path, css);
  console.log(
    `palette: wrote ${Object.keys(scales).length} scales x ${STEPS.length} steps to ${path}`,
  );
}
