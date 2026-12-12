import { describe, expect, test } from 'bun:test';

import { pickActiveHeading } from '@/page/active-heading';

const TOP_OFFSET = 140;

describe('pickActiveHeading', () => {
  test('marks the last heading that has passed the offset', () => {
    const positions = [
      { id: 'first', top: -400 },
      { id: 'second', top: 120 },
      { id: 'third', top: 600 },
    ];

    expect(pickActiveHeading(positions, TOP_OFFSET, false)).toBe('second');
  });

  test('marks the first heading before any has passed the offset', () => {
    const positions = [
      { id: 'first', top: 300 },
      { id: 'second', top: 900 },
    ];

    expect(pickActiveHeading(positions, TOP_OFFSET, false)).toBe('first');
  });

  test('counts a heading that stands exactly at the offset as passed', () => {
    const positions = [
      { id: 'first', top: -10 },
      { id: 'second', top: 140 },
    ];

    expect(pickActiveHeading(positions, TOP_OFFSET, false)).toBe('second');
  });

  test('marks the last heading at the end of the page, though it never reached the offset', () => {
    const positions = [
      { id: 'first', top: -50 },
      { id: 'second', top: 420 },
    ];

    expect(pickActiveHeading(positions, TOP_OFFSET, true)).toBe('second');
  });

  test('marks nothing on a page without headings', () => {
    expect(pickActiveHeading([], TOP_OFFSET, false)).toBeNull();
    expect(pickActiveHeading([], TOP_OFFSET, true)).toBeNull();
  });
});
