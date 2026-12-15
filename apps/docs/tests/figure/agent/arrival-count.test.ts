import { describe, expect, test } from 'bun:test';

import {
  type ArrivalEvent,
  NO_ARRIVALS,
  NO_STANDING,
  countArrivals,
  flatArrivals,
  standArrivals,
} from '@/figure/agent/arrival-count';

describe('standing arrivals', () => {
  test('replaces what an actor stood on and keeps the others', () => {
    const first = standArrivals(NO_STANDING, { actor: 'agent', counts: new Map([[1, 1]]) });
    const second = standArrivals(first, { actor: 'keeper', counts: new Map([[0, 2]]) });
    const third = standArrivals(second, { actor: 'agent', counts: new Map([[2, 1]]) });

    expect([...flatArrivals(third)]).toEqual([
      ['agent:2', 1],
      ['keeper:0', 2],
    ]);
  });

  test('keeps the same standing when nothing changed, so a render settles', () => {
    const first = standArrivals(NO_STANDING, { actor: 'agent', counts: new Map([[1, 1]]) });

    expect(standArrivals(first, { actor: 'agent', counts: new Map([[1, 1]]) })).toBe(first);
    expect(standArrivals(NO_STANDING, { actor: 'agent', counts: new Map() })).toBe(NO_STANDING);
  });
});

const play = (events: ArrivalEvent[]) => events.reduce(countArrivals, NO_ARRIVALS);

describe('counting arrivals', () => {
  test('counts each arrival of an actor at a stop', () => {
    const count = play([
      { kind: 'begin', story: 1 },
      { kind: 'arrive', arrival: { actor: 'agent', stop: 2, story: 1 } },
      { kind: 'arrive', arrival: { actor: 'agent', stop: 2, story: 1 } },
      { kind: 'arrive', arrival: { actor: 'agent', stop: 0, story: 1 } },
    ]);

    expect([...count.counts]).toEqual([
      ['agent:2', 2],
      ['agent:0', 1],
    ]);
  });

  test('starts from nothing when a new story begins', () => {
    const count = play([
      { kind: 'begin', story: 1 },
      { kind: 'arrive', arrival: { actor: 'agent', stop: 2, story: 1 } },
      { kind: 'begin', story: 2 },
      { kind: 'arrive', arrival: { actor: 'agent', stop: 0, story: 2 } },
    ]);

    expect([...count.counts]).toEqual([['agent:0', 1]]);
  });

  test('ignores an arrival from a story that has ended', () => {
    const count = play([
      { kind: 'begin', story: 1 },
      { kind: 'begin', story: 2 },
      { kind: 'arrive', arrival: { actor: 'agent', stop: 3, story: 1 } },
    ]);

    expect(count.counts.size).toBe(0);
  });
});
