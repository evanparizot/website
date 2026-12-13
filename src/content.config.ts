import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One folder per project: src/content/projects/<slug>/
//   index.md   frontmatter below + the write-up
//   cover.jpg  card and page header image (optional)
//   photos/    gallery, shown in filename order (01.jpg, 02.jpg, ...)
const projects = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./src/content/projects",
    // "catan/index.md" -> "catan", used as the URL: /projects/catan/
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Lower numbers come first on the projects page; the first three are on the home page.
      order: z.number(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      links: z.array(z.object({ name: z.string(), url: z.string() })).default([]),
    }),
});

export const collections = { projects };
