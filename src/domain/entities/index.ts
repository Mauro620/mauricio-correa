import type {
  Locale,
  ProjectCategory,
  ProjectRole,
  ProjectStatus,
  SkillCategory,
  SkillLevel,
} from '../value-objects/index.ts';

export interface ProjectMedia {
  /** Muted loop for cards, path without extension under public/ (`.webm` + `.mp4`). */
  readonly loop?: string;
  readonly poster?: string;
  /** Full demo video (`.mp4`) shown with controls on the case study. */
  readonly demo?: string;
  readonly demoPoster?: string;
}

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
  /** Public repository URL; absent for private/confidential code. */
  readonly repo?: string;
  /** Path under public/, e.g. `/logos/kibo.svg`. Brand logos keep their own colors. */
  readonly logo?: string;
  readonly media?: ProjectMedia;
}

export interface Experience {
  readonly id: string;
  readonly locale: Locale;
  readonly company: string;
  readonly role: string;
  /** `YYYY-MM`. Absent until the user confirms it (TODO). */
  readonly start?: string;
  /** `YYYY-MM`. Absent = current. */
  readonly end?: string;
  readonly summary: string;
  readonly stack?: readonly string[];
}

export interface Skill {
  readonly id: string;
  readonly name: string;
  readonly category: SkillCategory;
  readonly level: SkillLevel;
}
