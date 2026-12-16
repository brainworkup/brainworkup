import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

// One folder per URL: src/content/pages/adhd/index.md -> /adhd/
const pages = defineCollection({
  loader: glob({
    base: "./src/content/pages",
    pattern: ["**/index.md", "!**/_*"],
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ""),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleMeta: z.string().optional(),
      subtitle: z.string().optional(),
      description: z.string(),
      keywords: z.array(z.string()).optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      // Show `image` in the page header (pages whose body does not already show it).
      headerImage: z.boolean().optional(),
      // false hides the "Ready to talk it through?" band at the bottom (FAQ).
      bookingStrip: z.boolean().optional(),
      // Hand-written schema.org data carried over from the Quarto canonical-*.html files.
      jsonLd: z
        .union([
          z.record(z.string(), z.unknown()),
          z.array(z.record(z.string(), z.unknown())),
        ])
        .optional(),
    }),
});

// Service groups: the Services page and the "More in this section" list on each page.
const services = defineCollection({
  loader: file("src/content/services.yml"),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    subtitle: z.string(),
    links: z.array(z.object({ text: z.string(), href: z.string() })),
  }),
});

export const collections = { pages, services };
