import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const topicSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum(['css', 'html', 'js']),
  tags: z.array(z.string()),
  publishedAt: z.string(),
  reference: z.string().url().optional(),
  referenceLabel: z.string().optional(),
});

const techniqueSchema = z.object({
  title: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
  publishedAt: z.string(),
  reference: z.string().url().optional(),
  referenceLabel: z.string().optional(),
});

export const collections = {
  css: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: './src/content/css' }),
    schema: topicSchema,
  }),
  html: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: './src/content/html' }),
    schema: topicSchema,
  }),
  js: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: './src/content/js' }),
    schema: topicSchema,
  }),
  technique: defineCollection({
    loader: glob({ pattern: '**/*.mdx', base: './src/content/technique' }),
    schema: techniqueSchema,
  }),
};
