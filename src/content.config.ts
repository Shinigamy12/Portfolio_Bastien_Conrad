import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// id = "<lang>/<slug>" (ex. "fr/tower-defense")
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    role: z.string(),
    summary: z.string(),
    context: z.string(),
    year: z.string(),
    team: z.string().optional(),
    duration: z.string().optional(),
    tech: z.array(z.string()),
    github: z.url().optional(),
    featured: z.boolean(),
    order: z.number(),
    ongoing: z.boolean().default(false),
  }),
});

export const collections = { projects };
