import type { Experience, Project } from '../entities/index.ts';

export function orderFeatured(projects: readonly Project[]): Project[] {
  return projects
    .filter((p) => p.category === 'featured')
    .sort((a, b) => (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity));
}

/** Most recent first: current roles (no end) lead, then by end, then by start. */
export function sortByRecent(experiences: readonly Experience[]): Experience[] {
  const key = (e: Experience) => `${e.end ?? '9999-99'}|${e.start ?? ''}`;
  return [...experiences].sort((a, b) => key(b).localeCompare(key(a)));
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
