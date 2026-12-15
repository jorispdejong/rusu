import { describe, expect, test } from 'bun:test';

import { partOfPath, routeOfPart } from '@/content-tree/parts';

describe('partOfPath', () => {
  test('reads the part from the first piece of an address', () => {
    expect(partOfPath('/')).toBe('for-agents');
    expect(partOfPath('/install')).toBe('for-agents');
    expect(partOfPath('/for-humans')).toBe('for-humans');
    expect(partOfPath('/for-humans/using-it/where-to-start')).toBe('for-humans');
    expect(partOfPath('/miscellaneous/the-surface')).toBe('miscellaneous');
  });

  test('keeps an address that only starts with the name of a part in the part at the root', () => {
    expect(partOfPath('/miscellaneous-notes')).toBe('for-agents');
    expect(partOfPath('/install/for-humans')).toBe('for-agents');
  });
});

describe('routeOfPart', () => {
  test('names the address each part starts at', () => {
    expect(routeOfPart('for-agents')).toBe('/');
    expect(routeOfPart('for-humans')).toBe('/for-humans');
    expect(routeOfPart('miscellaneous')).toBe('/miscellaneous');
  });

  test('leads back to its own part', () => {
    expect(partOfPath(routeOfPart('for-humans'))).toBe('for-humans');
    expect(partOfPath(routeOfPart('miscellaneous'))).toBe('miscellaneous');
  });
});
