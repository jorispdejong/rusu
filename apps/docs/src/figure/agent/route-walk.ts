import type { CurrentStep } from '@/figure/player/step-sequence';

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

export const wayIndexOn = (lap: number, wayCount: number): number => lap % wayCount;

export const restMovesAfter = (stop: number, lastStop: number, hasExit: boolean): Move[] => {
  if (stop === ABSENT) return movesBetween(ABSENT, 0);
  if (stop < lastStop) return movesBetween(stop, stop + 1);
  return hasExit ? [{ kind: 'exit' }, { kind: 'vanish' }] : [{ kind: 'vanish' }];
};

export type Walker = { stepStops?: number[]; standing: number; lastStop: number; rest: 'walk' | 'stay' };

const storyMoves = (stepStops: number[], standing: number, through: number): { moves: Move[]; at: number } =>
  Array.from({ length: through }, (_, index) => stepStops[index] ?? standing).reduce(
    ({ moves, at }, target, index) => ({
      moves: [...moves, ...(index === 0 ? freshMovesTo(target) : movesBetween(at, target))],
      at: target,
    }),
    { moves: [] as Move[], at: ABSENT },
  );

const walkedMoves = ({ stepStops, standing, lastStop, rest }: Walker, step: CurrentStep): Move[] => {
  if (!stepStops) return rest === 'walk' ? movesBetween(ABSENT, lastStop) : [];
  if (step !== null) return storyMoves(stepStops, standing, step).moves;
  const story = storyMoves(stepStops, standing, stepStops.length);
  return [...story.moves, ...movesBetween(story.at, rest === 'walk' ? lastStop : standing)];
};

const landingsOf = (move: Move): number[] => {
  if (move.kind !== 'leg') return [];
  return [move.isReverse ? move.leg - 1 : move.leg];
};

export const standingArrivals = (walker: Walker, step: CurrentStep): ReadonlyMap<number, number> =>
  walkedMoves(walker, step)
    .flatMap(landingsOf)
    .reduce((counts, stop) => counts.set(stop, (counts.get(stop) ?? 0) + 1), new Map<number, number>());

const SLOWEST_MS = 2000;
const QUICKEST_MS = 650;
const MS_PER_UNIT = 4.2;

export const travelMs = (length: number): number => Math.min(SLOWEST_MS, Math.max(QUICKEST_MS, length * MS_PER_UNIT));

export const easeInOut = (share: number): number => (share < 0.5 ? 4 * share ** 3 : 1 - (-2 * share + 2) ** 3 / 2);
