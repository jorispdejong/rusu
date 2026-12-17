import { describe, expect, test } from 'bun:test';

import { partOfPath, routeOfPart } from '@/content-tree/parts';

describe('partOfPath', () => {
  test('reads the part from the first piece of an address', () => {
    expect(partOfPath('/for-agents')).toBe('for-agents');
    expect(partOfPath('/for-agents/install')).toBe('for-agents');
    expect(partOfPath('/for-humans')).toBe('for-humans');
    expect(partOfPath('/for-humans/using-it/where-to-start')).toBe('for-humans');
    expect(partOfPath('/ideas/orchestration')).toBe('ideas');
  });

  test('finds no part for the first page or for an address outside every part', () => {
    expect(partOfPath('/')).toBeNull();
    expect(partOfPath('/ideas-notes')).toBeNull();
    expect(partOfPath('/install/for-humans')).toBeNull();
  });
});

describe('routeOfPart', () => {
  test('names the address each part starts at', () => {
    expect(routeOfPart('for-agents')).toBe('/for-agents');
    expect(routeOfPart('for-humans')).toBe('/for-humans');
    expect(routeOfPart('ideas')).toBe('/ideas');
  });

  test('leads back to its own part', () => {
    expect(partOfPath(routeOfPart('for-agents'))).toBe('for-agents');
    expect(partOfPath(routeOfPart('for-humans'))).toBe('for-humans');
    expect(partOfPath(routeOfPart('ideas'))).toBe('ideas');
  });
});
