import { describe, expect, test } from 'bun:test';

import { firstPartOf, menuEntriesOf } from '@/shell/menu/menu-entries';

const START = { title: 'Where to start', route: '/for-humans/using-it/where-to-start', children: [] };
const USING = { title: 'Using it', route: '/for-humans/using-it', children: [START] };
const SESSION = { title: 'A session', route: '/for-humans/a-session', children: [] };

describe('firstPartOf', () => {
  test('shows the part of the open page', () => {
    expect(firstPartOf('/for-agents/install')).toBe('for-agents');
    expect(firstPartOf('/thoughts-in-progress')).toBe('thoughts-in-progress');
  });

  test('shows For humans on a page in no part', () => {
    expect(firstPartOf('/')).toBe('for-humans');
  });
});

describe('menuEntriesOf', () => {
  test('names a section as its tab does and lists its own page first', () => {
    expect(menuEntriesOf([USING])).toEqual([
      {
        title: 'Usage',
        route: '/for-humans/using-it',
        children: [{ title: 'Overview', route: '/for-humans/using-it', children: [] }, START],
      },
    ]);
  });

  test('keeps a section without pages below it as one page', () => {
    expect(menuEntriesOf([SESSION])).toEqual([{ title: 'Session', route: '/for-humans/a-session', children: [] }]);
  });
});
