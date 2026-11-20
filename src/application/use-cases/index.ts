import type { Project, Skill, TimelineStage } from '../../domain/entities/index.ts';
import { groupByStage, orderFeatured } from '../../domain/rules/index.ts';
import type { Locale, ProjectCategory } from '../../domain/value-objects/index.ts';
import type { ExperienceRepository, ProjectRepository, SkillRepository } from '../ports/index.ts';

export const getFeaturedProjects = async (repo: ProjectRepository, locale: Locale): Promise<Project[]> =>
  orderFeatured(await repo.list(locale));

export const getProjectBySlug = (repo: ProjectRepository, slug: string, locale: Locale) =>
  repo.getBySlug(slug, locale);

export const getProjectsByCategory = async (
  repo: ProjectRepository,
  category: ProjectCategory,
  locale: Locale,
): Promise<Project[]> => (await repo.list(locale)).filter((p) => p.category === category);

export const getTimeline = async (repo: ExperienceRepository, locale: Locale): Promise<TimelineStage[]> =>
  groupByStage(await repo.list(locale));

export const getSkills = (repo: SkillRepository): Promise<Skill[]> => repo.list();
