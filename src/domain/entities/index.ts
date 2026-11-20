import type {
  AiUsage,
  Locale,
  ProjectCategory,
  ProjectRole,
  ProjectStatus,
  SkillCategory,
  SkillLevel,
  TimelineStageId,
} from '../value-objects/index.ts';

export interface Project {
  readonly slug: string;
  readonly locale: Locale;
  readonly title: string;
  readonly tldr: string;
  readonly status: ProjectStatus;
  readonly role: ProjectRole;
  readonly category: ProjectCategory;
  readonly featuredOrder?: number;
  readonly stack: readonly string[];
  readonly aiUsage: AiUsage;
  /** Path under public/, e.g. `/logos/kibo.svg`. Brand logos keep their own colors. */
  readonly logo?: string;
}

export interface Experience {
  readonly id: string;
  readonly locale: Locale;
  readonly company: string;
  readonly role: string;
  readonly stage: TimelineStageId;
  /** `YYYY-MM`. Absent until the user confirms it (TODO). */
  readonly start?: string;
  /** `YYYY-MM`. Absent = current. */
  readonly end?: string;
  readonly summary: string;
  readonly aiUsage: AiUsage;
}

export interface Skill {
  readonly id: string;
  readonly name: string;
  readonly category: SkillCategory;
  readonly level: SkillLevel;
}

export interface TimelineStage {
  readonly id: TimelineStageId;
  readonly experiences: readonly Experience[];
}
