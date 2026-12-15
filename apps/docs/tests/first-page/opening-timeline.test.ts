import { describe, expect, test } from 'bun:test';

import { OPENED_AT, ROUND_SECONDS, opennessOf, rearrangedAt, visitsOf } from '@/first-page/opening-timeline';

const COUNTS = { before: 3, after: 4 };
const LOBES_BEFORE = [0, 1, 2];
const LOBES_AFTER = [0, 1, 2, 3];

describe('the round in which a mark is taken apart', () => {
  test('starts and ends with a whole mark, so one round runs into the next', () => {
    expect(LOBES_BEFORE.map(lobe => opennessOf(lobe, 0, COUNTS))).toEqual([0, 0, 0]);
    expect(LOBES_AFTER.map(lobe => opennessOf(lobe, ROUND_SECONDS, COUNTS))).toEqual([0, 0, 0, 0]);
    expect(rearrangedAt(0)).toBe(0);
    expect(rearrangedAt(ROUND_SECONDS)).toBe(1);
  });

  test('rearranges the parts only while every part is out', () => {
    for (let time = 0; time <= ROUND_SECONDS; time += 0.05) {
      const share = rearrangedAt(time);
      if (share === 0 || share === 1) continue;
      expect(LOBES_AFTER.map(lobe => opennessOf(lobe, time, COUNTS))).toEqual([1, 1, 1, 1]);
    }
  });

  test('has every part out at the moment shown to a reader who wants no motion', () => {
    expect(LOBES_BEFORE.map(lobe => opennessOf(lobe, OPENED_AT, COUNTS))).toEqual([1, 1, 1]);
  });

  test('sends one agent for each part that moves, and each moves with its part', () => {
    const visits = visitsOf(COUNTS);

    expect(visits.filter(visit => visit.isPull).map(visit => visit.lobe)).toEqual(LOBES_BEFORE);
    expect(visits.filter(visit => !visit.isPull).map(visit => visit.lobe)).toEqual(LOBES_AFTER);
    for (const { lobe, isPull, startsAt } of visits) {
      expect(opennessOf(lobe, startsAt, COUNTS)).toBeCloseTo(isPull ? 0 : 1);
      expect(opennessOf(lobe, startsAt + 0.75, COUNTS)).toBeCloseTo(0.5);
    }
  });
});
