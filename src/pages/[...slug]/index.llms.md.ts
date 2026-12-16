import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";

// Plain-Markdown copy of each page at /<slug>/index.llms.md, as Quarto published.
export const getStaticPaths: GetStaticPaths = async () =>
  (await getCollection("pages")).map((page) => ({
    params: { slug: page.id },
    props: { page },
  }));

export const GET: APIRoute = ({ props }) => {
  const { data, body } = props.page;
  const head = [`# ${data.title}`, data.subtitle, data.description]
    .filter(Boolean)
    .join("\n\n");
  return new Response(`${head}\n\n${body ?? ""}`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
