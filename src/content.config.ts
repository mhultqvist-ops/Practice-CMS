import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    year: z.string(),
    role: z.string(),
    client: z.string(),
    tags: z.array(z.string()),
    coverColor: z.string(),
    order: z.number(),
  }),
});

export const collections = { 'case-studies': caseStudies };
