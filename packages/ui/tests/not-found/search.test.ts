import { expect, test } from 'bun:test';

import { LAST_SEARCH, nextLevel, remarkAt, searchAt } from '#not-found/search.ts';

test('starts with 404 agents and doubles them with each search', () => {
  expect([0, 1, 2, 3].map(level => searchAt(level).agents)).toEqual([404, 808, 1616, 3232]);
});

test('starts over after the last search', () => {
  expect(nextLevel(LAST_SEARCH)).toBe(0);
});

test('opens with the address that was asked for, then goes through the remarks in turn', () => {
  expect(remarkAt(0, 0, '/nowhere')).toBe('agent a7f2 looked at /nowhere. nothing');
  expect(remarkAt(0, 1, '/nowhere')).toBe(`agent 3c9e ${searchAt(0).remarks[0]}`);
  expect(remarkAt(0, 5, '/nowhere')).toBe(`agent e41b ${searchAt(0).remarks[0]}`);
});
