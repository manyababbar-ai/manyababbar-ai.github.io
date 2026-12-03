import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolioContent } from '../content';
import {
  filterProjects,
  getAdjacentProjects,
  getProjectBySlug,
} from './projectHelpers';

test('filterProjects returns all 6 projects for All filter', () => {
  const all = filterProjects(portfolioContent.projects, 'All');
  assert.equal(all.length, 6);
});

test('filterProjects filters accurately by category', () => {
  const agentic = filterProjects(portfolioContent.projects, 'Agentic & Retrieval');
  assert.equal(agentic.length, 3);
  assert.ok(agentic.every((p) => p.category === 'Agentic & Retrieval'));

  const cv = filterProjects(portfolioContent.projects, 'Computer Vision');
  assert.equal(cv.length, 1);
  assert.equal(cv[0].slug, 'hand-gesture-snake-game');
});

test('getProjectBySlug finds known case studies and returns undefined for unknown slugs', () => {
  const lifeline = getProjectBySlug('lifeline');
  assert.ok(lifeline);
  assert.equal(lifeline.title, 'Lifeline');
  assert.equal(getProjectBySlug('non-existent'), undefined);
});

test('getAdjacentProjects returns proper previous and next links', () => {
  const first = getAdjacentProjects(portfolioContent.projects[0].slug);
  assert.equal(first.previous, null);
  assert.equal(first.next?.slug, portfolioContent.projects[1].slug);

  const lastSlug = portfolioContent.projects[portfolioContent.projects.length - 1].slug;
  const last = getAdjacentProjects(lastSlug);
  assert.ok(last.previous);
  assert.equal(last.next, null);
});
