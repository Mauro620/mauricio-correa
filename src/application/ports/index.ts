import type { Experience, Project, Skill } from '../../domain/entities/index.ts';
import type { Locale } from '../../domain/value-objects/index.ts';

export interface ProjectRepository {
  list(locale: Locale): Promise<Project[]>;
  getBySlug(slug: string, locale: Locale): Promise<Project | undefined>;
}

export interface ExperienceRepository {
  list(locale: Locale): Promise<Experience[]>;
}

export interface SkillRepository {
  list(): Promise<Skill[]>;
}
