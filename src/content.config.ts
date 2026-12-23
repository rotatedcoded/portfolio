import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    number: z.string(),
    category: z.string(),
    date: z.string(),
    tagline: z.string(),
    status: z.string(),
    liveUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    repoVisibility: z.enum(['public', 'private']).optional(),
    metrics: z.array(z.string()),
    stack: z.array(z.string()),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    heroCaption: z.string().optional(),
    secondaryImage: z.string().optional(),
    secondaryAlt: z.string().optional(),
    secondaryCaption: z.string().optional(),
    diagramId: z.enum(['chess-studio', 'aether-study', 'ecosortvision', 'chesspersona']),
    order: z.number(),
  }),
});

export const collections = { projects };
