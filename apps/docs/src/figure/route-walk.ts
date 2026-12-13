import { ABSENT } from './route';

export type Move =
  { kind: 'leg'; leg: number; isReverse: boolean } | { kind: 'exit' } | { kind: 'enter' } | { kind: 'vanish' };

const forwardLegs = (from: number, to: number): Move[] =>
  Array.from({ length: to - from }, (_, index) => ({ kind: 'leg', leg: from + index + 1, isReverse: false }));

export const movesBetween = (from: number, to: number): Move[] => {
  if (to === from) return [];
  if (to === ABSENT) return [{ kind: 'vanish' }];
  if (from === ABSENT) return [{ kind: 'enter' }, ...forwardLegs(ABSENT, to)];
  if (to === from - 1) return [{ kind: 'leg', leg: from, isReverse: true }];
  if (to < from) return [{ kind: 'vanish' }, { kind: 'enter' }, ...forwardLegs(ABSENT, to)];
  return forwardLegs(from, to);
};

export const freshMovesTo = (to: number): Move[] =>
  to === ABSENT ? [{ kind: 'vanish' }] : [{ kind: 'vanish' }, ...movesBetween(ABSENT, to)];

export const restMovesAfter = (stop: number, lastStop: number, hasExit: boolean): Move[] => {
  if (stop === ABSENT) return movesBetween(ABSENT, 0);
  if (stop < lastStop) return movesBetween(stop, stop + 1);
  return hasExit ? [{ kind: 'exit' }, { kind: 'vanish' }] : [{ kind: 'vanish' }];
};

const SLOWEST_MS = 2000;
const QUICKEST_MS = 650;
const MS_PER_UNIT = 4.2;

export const travelMs = (length: number): number => Math.min(SLOWEST_MS, Math.max(QUICKEST_MS, length * MS_PER_UNIT));

export const easeInOut = (share: number): number => (share < 0.5 ? 4 * share ** 3 : 1 - (-2 * share + 2) ** 3 / 2);
