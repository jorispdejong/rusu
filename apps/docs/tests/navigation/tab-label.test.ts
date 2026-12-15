import { describe, expect, test } from 'bun:test';

import { getOutlines } from '@/content-tree/tree';
import { tabLabelOf } from '@/navigation/tab-label';

describe('tabLabelOf', () => {
  test('gives every section of For humans its short label', () => {
    expect(getOutlines()['for-humans'].map(tabLabelOf)).toEqual([
      'Overview',
      'Components',
      'Usage',
      'Maintenance',
      'Session',
      'Library',
      'Installation',
      'Add to project',
    ]);
  });

  test('names the top page of Thoughts in progress as its overview', () => {
    expect(tabLabelOf({ title: 'Thoughts in progress', route: '/thoughts-in-progress' })).toBe('Overview');
  });

  test('falls back to the title of a section without a short label', () => {
    expect(tabLabelOf({ title: 'Glossary', route: '/for-humans/glossary' })).toBe('Glossary');
  });
});
