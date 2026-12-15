import { clamp, smooth } from '@rusu/ui/scene/scene';

export const ARRIVE_SECONDS = 1.3;
export const MOVE_SECONDS = 1.5;
export const LEAVE_SECONDS = 1.3;

const WHOLE_SECONDS = 0.5;
const TAKE_TURNS_SECONDS = 3;
const OPEN_SECONDS = 0.8;
const REARRANGE_SECONDS = 2.4;

const FIRST_PULL = WHOLE_SECONDS + ARRIVE_SECONDS;
const REARRANGE_AT = FIRST_PULL + TAKE_TURNS_SECONDS + MOVE_SECONDS + OPEN_SECONDS;
const FIRST_PUSH = REARRANGE_AT + REARRANGE_SECONDS + OPEN_SECONDS;

export const ROUND_SECONDS = FIRST_PUSH + TAKE_TURNS_SECONDS + MOVE_SECONDS + LEAVE_SECONDS;
export const OPENED_AT = REARRANGE_AT - OPEN_SECONDS / 2;

export interface Counts {
  before: number;
  after: number;
}

export interface Visit {
  lobe: number;
  isPull: boolean;
  startsAt: number;
}

const turnStart = (first: number, lobe: number, count: number): number => first + (lobe * TAKE_TURNS_SECONDS) / count;

export const rearrangedAt = (time: number): number => smooth(clamp((time - REARRANGE_AT) / REARRANGE_SECONDS));

export const opennessOf = (lobe: number, time: number, { before, after }: Counts): number => {
  if (time < REARRANGE_AT) return smooth(clamp((time - turnStart(FIRST_PULL, lobe, before)) / MOVE_SECONDS));

  return 1 - smooth(clamp((time - turnStart(FIRST_PUSH, lobe, after)) / MOVE_SECONDS));
};

export const visitsOf = ({ before, after }: Counts): Visit[] => [
  ...Array.from({ length: before }, (_, lobe) => ({
    lobe,
    isPull: true,
    startsAt: turnStart(FIRST_PULL, lobe, before),
  })),
  ...Array.from({ length: after }, (_, lobe) => ({
    lobe,
    isPull: false,
    startsAt: turnStart(FIRST_PUSH, lobe, after),
  })),
];
