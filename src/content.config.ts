import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog entries are plain Markdown pages under src/content/blog. Each one is
// rendered at /blog/<file-name>/ by src/pages/blog/[slug].astro.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    /** Project ids from src/data/projects.ts — resolved and linked at build time. */
    projects: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
