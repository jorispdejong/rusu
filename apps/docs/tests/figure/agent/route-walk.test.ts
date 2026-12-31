import { describe, expect, test } from 'bun:test';

import { ABSENT } from '@/figure/agent/route';
import {
  type Move,
  easeInOut,
  freshMovesTo,
  movesBetween,
  restMovesAfter,
  standingArrivals,
  travelMs,
  wayIndexOn,
} from '@/figure/agent/route-walk';

const forward = (leg: number): Move => ({ kind: 'leg', leg, isReverse: false });

describe('the arrivals an actor stands on without motion', () => {
  const stepped = { stepStops: [ABSENT, 1, 3], standing: 3, lastStop: 4, rest: 'stay' as const };

  test('counts nothing before the step that brings the actor', () => {
    expect([...standingArrivals(stepped, 1)]).toEqual([]);
  });

  test('counts every stop the story has walked through by the shown step', () => {
    expect([...standingArrivals(stepped, 2)]).toEqual([
      [0, 1],
      [1, 1],
    ]);
    expect([...standingArrivals(stepped, 3)]).toEqual([
      [0, 1],
      [1, 1],
      [2, 1],
      [3, 1],
    ]);
  });

  test('keeps an arrival of an earlier step after the actor walks back', () => {
    const back = { stepStops: [2, 1], standing: 1, lastStop: 2, rest: 'stay' as const };

    expect([...standingArrivals(back, 2)]).toEqual([
      [0, 1],
      [1, 2],
      [2, 1],
    ]);
  });

  test('counts the whole story at rest, and the walk to its rest stop', () => {
    expect([...standingArrivals({ ...stepped, standing: 4 }, null)]).toEqual([
      [0, 1],
      [1, 1],
      [2, 1],
      [3, 1],
      [4, 1],
    ]);
  });

  test('counts every stop at rest for an actor that walks laps', () => {
    expect([...standingArrivals({ ...stepped, rest: 'walk' }, null).keys()]).toEqual([0, 1, 2, 3, 4]);
  });

  test('counts one lap at every step for an actor without stops for the steps', () => {
    const walking = { standing: 2, lastStop: 2, rest: 'walk' as const };

    expect([...standingArrivals(walking, 1).keys()]).toEqual([0, 1, 2]);
    expect([...standingArrivals(walking, null).keys()]).toEqual([0, 1, 2]);
    expect([...standingArrivals({ ...walking, rest: 'stay' }, null)]).toEqual([]);
  });
});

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

describe('the way of a lap', () => {
  test('starts on the way of the story, takes another way each lap, and comes round again', () => {
    expect([0, 1, 2, 3].map(lap => wayIndexOn(lap, 3))).toEqual([0, 1, 2, 0]);
  });

  test('stays the same for an actor with one way', () => {
    expect([0, 1, 5].map(lap => wayIndexOn(lap, 1))).toEqual([0, 0, 0]);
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
