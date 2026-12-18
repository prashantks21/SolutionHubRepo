import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_CMS_CONTENT } from '../data/defaultContent';
import { filterProjects, getProjectCounts } from './projectsFilter';

test('getProjectCounts returns exact counts matching seeded brochure projects', () => {
  const counts = getProjectCounts(DEFAULT_CMS_CONTENT.projects);
  assert.equal(counts.ongoing, 2);
  assert.equal(counts.phase2021_2023, 8);
  assert.equal(counts.phase2022_2024, 5);
  assert.equal(counts.completed, 13);
  assert.equal(counts.all, 15);
});

test('filterProjects filters by status, phase, and search query', () => {
  const ongoing = filterProjects(DEFAULT_CMS_CONTENT.projects, 'ongoing');
  assert.equal(ongoing.length, 2);
  assert.equal(ongoing[0].code, 'UPDHD-063');

  const phase1 = filterProjects(DEFAULT_CMS_CONTENT.projects, 'phase4-2021-2023');
  assert.equal(phase1.length, 8);

  const phase2 = filterProjects(DEFAULT_CMS_CONTENT.projects, 'phase4-2022-2024');
  assert.equal(phase2.length, 5);

  const searchRaipur = filterProjects(DEFAULT_CMS_CONTENT.projects, 'all', 'Raipur');
  assert.equal(searchRaipur.length, 4);
});
