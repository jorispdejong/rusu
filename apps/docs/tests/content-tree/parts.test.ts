import { describe, expect, test } from 'bun:test';

import { partOfPath, routeOfPart } from '@/content-tree/parts';

describe('partOfPath', () => {
  test('reads the part from the first piece of an address', () => {
    expect(partOfPath('/')).toBe('main');
    expect(partOfPath('/install')).toBe('main');
    expect(partOfPath('/for-humans')).toBe('works');
    expect(partOfPath('/for-humans/using-it/where-to-start')).toBe('works');
    expect(partOfPath('/surface')).toBe('surface');
  });

  test('keeps an address that only starts with the name of a part in the main part', () => {
    expect(partOfPath('/surface-area')).toBe('main');
    expect(partOfPath('/install/for-humans')).toBe('main');
  });
});

describe('routeOfPart', () => {
  test('names the address each part starts at', () => {
    expect(routeOfPart('main')).toBe('/');
    expect(routeOfPart('works')).toBe('/for-humans');
    expect(routeOfPart('surface')).toBe('/surface');
  });

  test('leads back to its own part', () => {
    expect(partOfPath(routeOfPart('works'))).toBe('works');
    expect(partOfPath(routeOfPart('surface'))).toBe('surface');
  });
});
