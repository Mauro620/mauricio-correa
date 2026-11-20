import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  AI_USAGES,
  PROJECT_CATEGORIES,
  PROJECT_ROLES,
  PROJECT_STATUSES,
  SKILL_CATEGORIES,
  SKILL_LEVELS,
  TIMELINE_STAGES,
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
    aiUsage: z.enum(AI_USAGES),
    logo: z.string().startsWith('/').optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    stage: z.enum(TIMELINE_STAGES),
    start: yearMonth.optional(),
    end: yearMonth.optional(),
    summary: z.string(),
    aiUsage: z.enum(AI_USAGES),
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
