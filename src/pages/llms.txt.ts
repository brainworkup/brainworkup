import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site } from "@/config/site";

// Keeps the llms.txt index Quarto used to publish.
export const GET: APIRoute = async () => {
  const pages = (await getCollection("pages")).sort((a, b) =>
    a.data.title.localeCompare(b.data.title),
  );
  const lines = pages.map(
    (p) =>
      `- [${p.data.title}](${site.url}/${p.id}/index.llms.md): ${p.data.description}`,
  );
  const body = `# ${site.name}\n\n> ${site.description} ${site.disclaimer}\n\nPhone: ${site.phone}. Email: ${site.email}.\n\n## Pages\n\n${lines.join("\n")}\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
