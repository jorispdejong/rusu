import { describe, expect, test } from 'bun:test';

import { getOutlines } from '@/content-tree/tree';
import { tabLabelOf } from '@/shell/navigation/tab-label';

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

  test('falls back to the title of a section without a short label', () => {
    expect(tabLabelOf({ title: 'Glossary', route: '/for-humans/glossary' })).toBe('Glossary');
  });
});
