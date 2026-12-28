import { stepsFrom } from '@/figure/player/step-sequence';

export const FRAMED_STEP = 1;
export const FLIGHT_STEP = 2;
export const FINISHED_STEP = 3;
export const VANISHED_STEP = 4;
export const WRITTEN_STEP = 5;

export const FROM_FLIGHT = stepsFrom(FLIGHT_STEP, WRITTEN_STEP);
export const FROM_FINISHED = stepsFrom(FINISHED_STEP, WRITTEN_STEP);
