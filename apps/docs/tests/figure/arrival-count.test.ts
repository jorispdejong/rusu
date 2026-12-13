import { describe, expect, test } from 'bun:test';

import { type ArrivalEvent, NO_ARRIVALS, countArrivals } from '@/figure/arrival-count';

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
