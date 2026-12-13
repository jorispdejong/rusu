import { describe, expect, test } from 'bun:test';

import { ABSENT } from '@/figure/route';
import { type Move, easeInOut, freshMovesTo, movesBetween, restMovesAfter, travelMs } from '@/figure/route-walk';

const forward = (leg: number): Move => ({ kind: 'leg', leg, isReverse: false });

describe('moving between stops', () => {
  test('does nothing when it is already there', () => {
    expect(movesBetween(2, 2)).toEqual([]);
  });

  test('walks every leg in between going forward', () => {
    expect(movesBetween(0, 2)).toEqual([forward(1), forward(2)]);
  });

  test('enters and walks from the start when it was absent', () => {
    expect(movesBetween(ABSENT, 1)).toEqual([{ kind: 'enter' }, forward(0), forward(1)]);
  });

  test('vanishes when sent to the absent stop', () => {
    expect(movesBetween(2, ABSENT)).toEqual([{ kind: 'vanish' }]);
  });

  test('walks one leg back, and starts over for more than one', () => {
    expect(movesBetween(2, 1)).toEqual([{ kind: 'leg', leg: 2, isReverse: true }]);
    expect(movesBetween(3, 0)).toEqual([{ kind: 'vanish' }, { kind: 'enter' }, forward(0)]);
  });

  test('starts a fresh story from nothing', () => {
    expect(freshMovesTo(0)).toEqual([{ kind: 'vanish' }, { kind: 'enter' }, forward(0)]);
    expect(freshMovesTo(ABSENT)).toEqual([{ kind: 'vanish' }]);
  });
});

describe('walking at rest', () => {
  test('enters when absent and walks on one stop at a time', () => {
    expect(restMovesAfter(ABSENT, 3, false)).toEqual([{ kind: 'enter' }, forward(0)]);
    expect(restMovesAfter(1, 3, false)).toEqual([forward(2)]);
  });

  test('leaves after the last stop, through the exit when there is one', () => {
    expect(restMovesAfter(3, 3, true)).toEqual([{ kind: 'exit' }, { kind: 'vanish' }]);
    expect(restMovesAfter(3, 3, false)).toEqual([{ kind: 'vanish' }]);
  });
});

describe('timing a move', () => {
  test('takes longer for a longer path, within a quickest and a slowest time', () => {
    expect(travelMs(10)).toBe(650);
    expect(travelMs(300)).toBeCloseTo(1260);
    expect(travelMs(5000)).toBe(2000);
  });

  test('eases in and out, symmetric about the middle', () => {
    expect(easeInOut(0)).toBe(0);
    expect(easeInOut(0.5)).toBe(0.5);
    expect(easeInOut(1)).toBe(1);
    expect(easeInOut(0.25) + easeInOut(0.75)).toBeCloseTo(1);
  });
});
