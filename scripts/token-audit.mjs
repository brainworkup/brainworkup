// Token audit: fails the build when a page, layout, component or content
// file uses a raw colour instead of a Layer 2 role, or reaches past the
// roles to a Layer 1 primitive (--mb-*). See specs/README.md.
// Exempt one line with a trailing comment: token-ok: <reason>
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOTS = ["src/pages", "src/layouts", "src/components", "src/content"];
const EXT = /\.(astro|md|mdx|ts|js|css|html)$/;
const RULES = [
  [/#[0-9a-fA-F]{3,8}\b/, "raw hex colour"],
  [/\b(rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/, "raw colour function"],
  [/var\(--mb-/, "Layer 1 primitive used outside src/styles"],
  [
    /\b(bg|text|border|fill|stroke|from|to|via|ring|outline|decoration|shadow)-((slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}|white|black)\b/,
    "Tailwind palette colour",
  ],
];

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : EXT.test(p) ? [p] : [];
  });

const problems = [];
for (const root of ROOTS) {
  let files = [];
  try {
    files = walk(root);
  } catch {
    continue;
  }
  for (const file of files) {
    readFileSync(file, "utf8")
      .split("\n")
      .forEach((line, i) => {
        if (line.includes("token-ok:")) return;
        // Fragment links like href="#top" are not colours.
        const scrubbed = line
          .replace(/(href|id|for|aria-[a-z]+)="#?[^"]*"/g, "")
          .replace(/\]\(#[^)]*\)/g, "");
        for (const [re, why] of RULES) {
          if (re.test(scrubbed))
            problems.push(
              `${relative(".", file)}:${i + 1}  ${why}: ${line.trim().slice(0, 100)}`,
            );
        }
      });
  }
}

if (problems.length) {
  console.error(
    `token-audit: ${problems.length} problem(s). Use a role from src/styles/global.css @theme.\n`,
  );
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("token-audit: clean");
