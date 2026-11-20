import type { Experience, Project, TimelineStage } from '../entities/index.ts';
import { TIMELINE_STAGES } from '../value-objects/index.ts';

export function orderFeatured(projects: readonly Project[]): Project[] {
  return projects
    .filter((p) => p.category === 'featured')
    .sort((a, b) => (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity));
}

export function groupByStage(experiences: readonly Experience[]): TimelineStage[] {
  return TIMELINE_STAGES.map((id) => ({
    id,
    experiences: experiences
      .filter((e) => e.stage === id)
      .sort((a, b) => (a.start ?? '').localeCompare(b.start ?? '')),
  })).filter((s) => s.experiences.length > 0);
}

const monthIndex = (ym: string): number => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

/** Months covered by dated experiences; overlaps count once. Undated entries are ignored. */
export function monthsOfExperience(experiences: readonly Experience[], now: Date): number {
  const nowIndex = now.getUTCFullYear() * 12 + now.getUTCMonth();
  const ranges = experiences
    .filter((e) => e.start)
    .map((e) => [monthIndex(e.start!), e.end ? monthIndex(e.end) : nowIndex] as const)
    .sort((a, b) => a[0] - b[0]);

  let total = 0;
  let cursor = -Infinity;
  for (const [start, end] of ranges) {
    const from = Math.max(start, cursor);
    if (end > from) total += end - from;
    cursor = Math.max(cursor, end);
  }
  return total;
}

export const yearsOfExperience = (experiences: readonly Experience[], now: Date): number =>
  Math.floor(monthsOfExperience(experiences, now) / 12);
