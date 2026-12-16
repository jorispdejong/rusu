import { describe, expect, test } from 'bun:test';

import type { PartOutlines } from '@/content-tree/types';
import { listedEntries, openSectionOf } from '@/navigation/open-section';

const OVERVIEW = { title: 'Overview', route: '/for-humans', children: [] };
const START = { title: 'Where to start', route: '/for-humans/using-it/where-to-start', children: [] };
const USING = { title: 'Using it', route: '/for-humans/using-it', children: [START] };
const LIBRARY = { title: 'Library', route: '/for-humans/library', children: [] };
const FIELD_GUIDE = { title: 'For agents', route: '/for-agents', children: [] };
const INSTALL = { title: 'Install', route: '/for-agents/install', children: [] };

const THOUGHTS_IN_PROGRESS = { title: 'Thoughts in progress', route: '/thoughts-in-progress', children: [] };
const ORCHESTRATION = { title: 'Orchestration', route: '/thoughts-in-progress/orchestration', children: [] };

const OUTLINES: PartOutlines = {
  'for-agents': [FIELD_GUIDE, INSTALL],
  'for-humans': [OVERVIEW, USING, LIBRARY],
  'thoughts-in-progress': [THOUGHTS_IN_PROGRESS, ORCHESTRATION],
};

describe('openSectionOf', () => {
  const sections = OUTLINES['for-humans'];

  test('opens the overview on its own page alone', () => {
    expect(openSectionOf(sections, '/for-humans')).toBe(OVERVIEW);
    expect(openSectionOf(sections, '/for-humans/library')).toBe(LIBRARY);
  });

  test('opens a section on its own page and on a page below it', () => {
    expect(openSectionOf(sections, '/for-humans/using-it')).toBe(USING);
    expect(openSectionOf(sections, '/for-humans/using-it/where-to-start')).toBe(USING);
  });

  test('opens no section for an address that only starts with the name of one', () => {
    expect(openSectionOf(sections, '/for-humans/library-notes')).toBeNull();
  });
});

describe('listedEntries', () => {
  test('lists the page of the open section as its overview, beside the pages below it', () => {
    const listed = [{ title: 'Overview', route: '/for-humans/using-it', children: [] }, START];

    expect(listedEntries(OUTLINES, '/for-humans/using-it')).toEqual(listed);
    expect(listedEntries(OUTLINES, '/for-humans/using-it/where-to-start')).toEqual(listed);
  });

  test('lists a section without pages below it as its overview alone', () => {
    expect(listedEntries(OUTLINES, '/for-humans/library')).toEqual([
      { title: 'Overview', route: '/for-humans/library', children: [] },
    ]);
  });

  test('lists the open section alone in Thoughts in progress', () => {
    expect(listedEntries(OUTLINES, '/thoughts-in-progress/orchestration')).toEqual([
      { title: 'Overview', route: '/thoughts-in-progress/orchestration', children: [] },
    ]);
  });

  test('lists the whole part of For agents', () => {
    expect(listedEntries(OUTLINES, '/for-agents/install')).toEqual([FIELD_GUIDE, INSTALL]);
  });

  test('lists nothing for an address in no part or in no section', () => {
    expect(listedEntries(OUTLINES, '/')).toEqual([]);
    expect(listedEntries(OUTLINES, '/for-humans/unknown')).toEqual([]);
  });
});
