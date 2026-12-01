import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  PROJECT_CATEGORIES,
  PROJECT_ROLES,
  PROJECT_STATUSES,
  SKILL_CATEGORIES,
  SKILL_LEVELS,
} from './domain/value-objects/index.ts';

const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tldr: z.string(),
    status: z.enum(PROJECT_STATUSES),
    role: z.enum(PROJECT_ROLES),
    category: z.enum(PROJECT_CATEGORIES),
    featuredOrder: z.number().int().positive().optional(),
    stack: z.array(z.string()),
    /** Public repository URL; omit for private/confidential code. */
    repo: z.string().url().optional(),
    logo: z.string().startsWith('/').optional(),
    media: z
      .object({
        /** Short muted loop, path without extension (expects .webm + .mp4). */
        loop: z.string().startsWith('/').optional(),
        poster: z.string().startsWith('/').optional(),
        /** Full demo video (.mp4 path) shown with controls on the case study. */
        demo: z.string().startsWith('/').optional(),
        demoPoster: z.string().startsWith('/').optional(),
      })
      .optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    start: yearMonth.optional(),
    end: yearMonth.optional(),
    stack: z.array(z.string()).optional(),
    summary: z.string(),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/skills' }),
  schema: z.object({
    name: z.string(),
    category: z.enum(SKILL_CATEGORIES),
    level: z.enum(SKILL_LEVELS),
  }),
});

export const collections = { projects, experience, skills };
