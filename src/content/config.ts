import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.string(), // ISO 日期字符串，如 "2026-06-23"
  }),
});

export const collections = { blog };
