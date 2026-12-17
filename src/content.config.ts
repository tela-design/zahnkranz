import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case studies: one Markdown file per project in src/content/case-studies/.
const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      metaDescription: z.string().max(160),
      summary: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      result: z.string().optional(), // a real, verifiable result
      motif: z.string().optional(), // drawing from ServiceArt when there is no photo
    }),
});

export const collections = { caseStudies };
