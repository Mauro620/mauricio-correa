import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Experience, Project } from '../entities/index.ts';
import { sortByRecent, monthsOfExperience, orderFeatured } from './index.ts';

const exp = (o: Partial<Experience>): Experience => ({
  id: 'x', locale: 'es', company: 'c', role: 'r', summary: '', ...o,
});
const proj = (o: Partial<Project>): Project => ({
  slug: 's', locale: 'es', title: 't', tldr: '', status: 'production', role: 'lead-developer',
  category: 'featured', stack: [], ...o,
});

test('orderFeatured: only featured, by featuredOrder, unordered last', () => {
  const out = orderFeatured([
    proj({ slug: 'c' }),
    proj({ slug: 'b', featuredOrder: 2 }),
    proj({ slug: 'a', featuredOrder: 1 }),
    proj({ slug: 'z', category: 'bigdata', featuredOrder: 0 }),
  ]);
  assert.deepEqual(out.map((p) => p.slug), ['a', 'b', 'c']);
});

test('sortByRecent: current roles first, then latest end, ties by start', () => {
  const out = sortByRecent([
    exp({ id: 'old', start: '2022-11', end: '2023-05' }),
    exp({ id: 'cur-a', start: '2026-10' }),
    exp({ id: 'mid', start: '2025-03', end: '2025-12' }),
    exp({ id: 'mid-late', start: '2025-07', end: '2025-12' }),
    exp({ id: 'cur-b', start: '2026-11' }),
  ]);
  assert.deepEqual(out.map((e) => e.id), ['cur-b', 'cur-a', 'mid-late', 'mid', 'old']);
});

test('monthsOfExperience: counts overlaps once, ignores undated, open end uses now', () => {
  const now = new Date(Date.UTC(2025, 0, 15));
  assert.equal(
    monthsOfExperience([exp({ start: '2024-01', end: '2024-07' }), exp({ start: '2024-05', end: '2024-09' })], now),
    8,
  );
  assert.equal(monthsOfExperience([exp({})], now), 0);
  assert.equal(monthsOfExperience([exp({ start: '2024-11' })], now), 2);
});
