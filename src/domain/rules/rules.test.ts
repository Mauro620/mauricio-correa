import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Experience, Project } from '../entities/index.ts';
import { groupByStage, monthsOfExperience, orderFeatured } from './index.ts';

const exp = (o: Partial<Experience>): Experience => ({
  id: 'x', locale: 'es', company: 'c', role: 'r', stage: 'data', summary: '', aiUsage: 'author', ...o,
});
const proj = (o: Partial<Project>): Project => ({
  slug: 's', locale: 'es', title: 't', tldr: '', status: 'production', role: 'lead-developer',
  category: 'featured', stack: [], aiUsage: 'author', ...o,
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

test('groupByStage: canonical order, drops empty stages, sorts by start', () => {
  const out = groupByStage([
    exp({ id: '2', stage: 'data', start: '2024-11' }),
    exp({ id: '1b', stage: 'backend-payments', start: '2023-01' }),
    exp({ id: '1a', stage: 'backend-payments', start: '2022-11' }),
  ]);
  assert.deepEqual(out.map((s) => s.id), ['backend-payments', 'data']);
  assert.deepEqual(out[0].experiences.map((e) => e.id), ['1a', '1b']);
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
