import { getCollection, render } from 'astro:content';
import type {
  ExperienceRepository,
  ProjectRepository,
  SkillRepository,
} from '../../application/ports/index.ts';
import { LOCALES, type Locale } from '../../domain/value-objects/index.ts';

// Content ids are `<locale>/<slug>`; the folder is the single source of the locale.
function splitId(id: string): { locale: Locale; slug: string } {
  const [locale, ...rest] = id.split('/');
  if (!(LOCALES as readonly string[]).includes(locale) || rest.length === 0) {
    throw new Error(`Content id "${id}" must be "<locale>/<slug>"`);
  }
  return { locale: locale as Locale, slug: rest.join('/') };
}

export const projectRepository: ProjectRepository = {
  async list(locale) {
    const entries = await getCollection('projects');
    return entries.flatMap((e) => {
      const { locale: l, slug } = splitId(e.id);
      return l === locale ? [{ slug, locale: l, ...e.data }] : [];
    });
  },
  async getBySlug(slug, locale) {
    return (await this.list(locale)).find((p) => p.slug === slug);
  },
};

export const experienceRepository: ExperienceRepository = {
  async list(locale) {
    const entries = await getCollection('experience');
    return entries.flatMap((e) => {
      const { locale: l, slug } = splitId(e.id);
      return l === locale ? [{ id: slug, locale: l, ...e.data }] : [];
    });
  },
};

export const skillRepository: SkillRepository = {
  async list() {
    return (await getCollection('skills')).map((e) => ({ id: e.id, ...e.data }));
  },
};

export async function renderProjectBody(slug: string, locale: Locale) {
  const entries = await getCollection('projects');
  const entry = entries.find((e) => e.id === `${locale}/${slug}`);
  if (!entry) throw new Error(`Project body "${locale}/${slug}" not found`);
  return (await render(entry)).Content;
}
