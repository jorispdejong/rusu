export type CurrentStep = number | null;

export type Schedule = (callback: () => void, delayMs: number) => () => void;

export const STEP_MS = 2800;

export const SETTLE_MOST_MS = 4200;

export const MOST_STEPS = 12;

export const nextStep = (step: CurrentStep, count: number): number => (step === null ? 1 : Math.min(step + 1, count));

export const previousStep = (step: CurrentStep, count: number): number =>
  step === null ? count : Math.max(step - 1, 1);

export const stepsFrom = (first: number, last: number): number[] =>
  Array.from({ length: last - first + 1 }, (_, index) => first + index);

const KEY_MOVES: Record<string, (step: CurrentStep, count: number) => CurrentStep> = {
  ArrowRight: nextStep,
  ArrowDown: nextStep,
  ArrowLeft: previousStep,
  ArrowUp: previousStep,
  Home: () => 1,
  End: (_step, count) => count,
  Escape: () => null,
};

export const stepForKey = (key: string, step: CurrentStep, count: number): CurrentStep | undefined =>
  KEY_MOVES[key]?.(step, count);

export type StepGate = { from?: number; until?: number; at?: number[] };

export const isGateOpen = (step: CurrentStep, { from = 1, until, at }: StepGate): boolean => {
  if (step === null) return until === undefined && at === undefined;
  if (at) return at.includes(step);
  return step >= from && (until === undefined || step < until);
};

export type Settle = (step: number, onSettled: () => void) => () => void;

export const playSteps = (
  count: number,
  schedule: Schedule,
  settle: Settle,
  onTarget: (step: CurrentStep) => void,
  onShown: (step: CurrentStep) => void,
  first = 1,
): (() => void) => {
  let cancelSettle = () => {};
  let cancelWait = () => {};
  let isCancelled = false;

  const show = (step: number) => {
    if (isCancelled) return;
    if (step > count) {
      onTarget(null);
      onShown(null);
      return;
    }
    onTarget(step);
    cancelSettle = settle(step, () => {
      if (isCancelled) return;
      onShown(step);
      cancelWait = schedule(() => show(step + 1), STEP_MS);
    });
  };

  show(first);

  return () => {
    isCancelled = true;
    cancelSettle();
    cancelWait();
  };
};

export type PartState = 'always' | 'ahead' | 'lit' | 'past' | 'gone';

export type PartSpan = { steps?: number[]; until?: number };

export const partState = (step: CurrentStep, isWaiting: boolean, { steps = [], until }: PartSpan): PartState => {
  if (steps.length === 0 && until === undefined) return 'always';
  if (isWaiting) return steps.length === 0 ? 'always' : 'ahead';
  if (step === null) return until === undefined ? 'always' : 'gone';
  if (until !== undefined && step >= until) return 'gone';
  if (steps.length === 0) return 'always';
  if (step < Math.min(...steps)) return 'ahead';
  return steps.includes(step) ? 'lit' : 'past';
};
