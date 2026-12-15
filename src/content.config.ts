import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// ブログ記事 = 「LAB REPORT」
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// プロダクト = 「GADGET」
const products = defineCollection({
  loader: file('./src/data/products.json'),
  schema: z.object({
    no: z.number(),
    name: z.string(),
    tagline: z.string(),
    description: z.string(),
    url: z.string().optional(),
    repo: z.string().optional(),
    status: z.enum(['released', 'beta', 'developing', 'archived']),
    tags: z.array(z.string()).default([]),
    releasedAt: z.coerce.date().optional(),
  }),
});

export const collections = { blog, products };
