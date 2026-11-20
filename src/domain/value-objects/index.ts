export const PROJECT_STATUSES = ['production', 'complete', 'in-progress'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_ROLES = ['lead-developer', 'founder-ceo', 'self-study'] as const;
export type ProjectRole = (typeof PROJECT_ROLES)[number];

export const PROJECT_CATEGORIES = ['featured', 'bigdata', 'in-progress'] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

// Declared AI involvement, shown as a transparency note on each project/experience.
export const AI_USAGES = ['author', 'partial', 'assisted', 'consult'] as const;
export type AiUsage = (typeof AI_USAGES)[number];

export const TIMELINE_STAGES = ['first-steps', 'backend-payments', 'data'] as const;
export type TimelineStageId = (typeof TIMELINE_STAGES)[number];

export const SKILL_CATEGORIES = ['language', 'data', 'database', 'backend', 'cloud-devops', 'ml'] as const;
export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const SKILL_LEVELS = ['daily', 'projects', 'exploring'] as const;
export type SkillLevel = (typeof SKILL_LEVELS)[number];
