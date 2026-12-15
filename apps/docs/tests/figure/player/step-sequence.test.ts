import { describe, expect, mock, test } from 'bun:test';

import {
  type CurrentStep,
  STEP_MS,
  type Schedule,
  type Settle,
  isGateOpen,
  nextStep,
  partState,
  playSteps,
  previousStep,
  stepForKey,
  stepsFrom,
} from '@/figure/player/step-sequence';

const manualSchedule = () => {
  const pending: Array<{ callback: () => void; delayMs: number; isCancelled: boolean }> = [];
  const schedule: Schedule = (callback, delayMs) => {
    const entry = { callback, delayMs, isCancelled: false };
    pending.push(entry);
    return () => {
      entry.isCancelled = true;
    };
  };
  const fireNext = () => {
    const entry = pending.shift();
    if (entry && !entry.isCancelled) entry.callback();
  };
  return { schedule, pending, fireNext };
};

describe('moving between steps', () => {
  test('starts at the first step going forward and at the last going back', () => {
    expect(nextStep(null, 4)).toBe(1);
    expect(previousStep(null, 4)).toBe(4);
  });

  test('moves one step and stops at either end', () => {
    expect(nextStep(2, 4)).toBe(3);
    expect(nextStep(4, 4)).toBe(4);
    expect(previousStep(3, 4)).toBe(2);
    expect(previousStep(1, 4)).toBe(1);
  });

  test('maps the arrow keys, Home, End and Escape, and ignores every other key', () => {
    expect(stepForKey('ArrowRight', 1, 4)).toBe(2);
    expect(stepForKey('ArrowDown', 1, 4)).toBe(2);
    expect(stepForKey('ArrowLeft', 3, 4)).toBe(2);
    expect(stepForKey('ArrowUp', 3, 4)).toBe(2);
    expect(stepForKey('Home', 3, 4)).toBe(1);
    expect(stepForKey('End', null, 4)).toBe(4);
    expect(stepForKey('Escape', 3, 4)).toBeNull();
    expect(stepForKey('Enter', 2, 4)).toBeUndefined();
  });
});

const settledAtOnce: Settle = (_step, onSettled) => {
  onSettled();
  return () => {};
};

const manualSettle = () => {
  const waiting: Array<{ step: number; onSettled: () => void; isCancelled: boolean }> = [];
  const settle: Settle = (step, onSettled) => {
    const entry = { step, onSettled, isCancelled: false };
    waiting.push(entry);
    return () => {
      entry.isCancelled = true;
    };
  };
  const arrive = () => {
    const entry = waiting.shift();
    if (entry && !entry.isCancelled) entry.onSettled();
  };
  return { settle, waiting, arrive };
};

describe('stepsFrom', () => {
  test('names every step from the first to the last, both included', () => {
    expect(stepsFrom(3, 6)).toEqual([3, 4, 5, 6]);
    expect(stepsFrom(6, 6)).toEqual([6]);
  });
});

describe('playSteps', () => {
  test('walks every step once, each shown a fixed time, and ends in the finished state', () => {
    const { schedule, pending, fireNext } = manualSchedule();
    const seen: CurrentStep[] = [];

    playSteps(
      3,
      schedule,
      settledAtOnce,
      step => seen.push(step),
      step => seen.push(step),
    );
    expect(seen).toEqual([1, 1]);
    expect(pending[0]?.delayMs).toBe(STEP_MS);

    fireNext();
    fireNext();
    fireNext();

    expect(seen).toEqual([1, 1, 2, 2, 3, 3, null, null]);
    expect(pending).toEqual([]);
  });

  test('shows a step only once the drawing has settled on it, and times the step from then', () => {
    const { schedule, pending, fireNext } = manualSchedule();
    const { settle, waiting, arrive } = manualSettle();
    const asked: CurrentStep[] = [];
    const shown: CurrentStep[] = [];

    playSteps(
      2,
      schedule,
      settle,
      step => asked.push(step),
      step => shown.push(step),
    );
    expect(asked).toEqual([1]);
    expect(shown).toEqual([]);
    expect(pending).toEqual([]);

    arrive();
    expect(shown).toEqual([1]);
    expect(pending[0]?.delayMs).toBe(STEP_MS);

    fireNext();
    expect(asked).toEqual([1, 2]);
    expect(shown).toEqual([1]);
    expect(waiting.map(entry => entry.step)).toEqual([2]);

    arrive();
    fireNext();
    expect(asked).toEqual([1, 2, null]);
    expect(shown).toEqual([1, 2, null]);
  });

  test('can start part way, from the step it is given', () => {
    const { schedule, fireNext } = manualSchedule();
    const seen: CurrentStep[] = [];

    playSteps(
      3,
      schedule,
      settledAtOnce,
      step => seen.push(step),
      () => {},
      2,
    );
    fireNext();
    fireNext();

    expect(seen).toEqual([2, 3, null]);
  });

  test('stops at once when cancelled, and shows nothing after', () => {
    const { schedule, fireNext } = manualSchedule();
    const onStep = mock();

    const cancel = playSteps(3, schedule, settledAtOnce, onStep, () => {});
    fireNext();
    cancel();
    fireNext();

    expect(onStep.mock.calls).toEqual([[1], [2]]);
  });

  test('stops while it waits for the drawing to settle, and shows nothing when it does', () => {
    const { schedule, pending } = manualSchedule();
    const { settle, arrive } = manualSettle();
    const onShown = mock();

    const cancel = playSteps(3, schedule, settle, () => {}, onShown);
    cancel();
    arrive();

    expect(onShown).not.toHaveBeenCalled();
    expect(pending).toEqual([]);
  });
});

describe('the state of a part', () => {
  const span = { steps: [2, 4] };

  test('is absent before its first step, lit at its steps and stays after them', () => {
    expect([1, 2, 3, 4, 5].map(step => partState(step, false, span))).toEqual(['ahead', 'lit', 'past', 'lit', 'past']);
  });

  test('stands whole at rest, and is absent while the figure waits for its story', () => {
    expect(partState(null, false, span)).toBe('always');
    expect(partState(null, true, span)).toBe('ahead');
  });

  test('is gone from the step it lasts until, and at rest', () => {
    const until = { steps: [1], until: 3 };
    expect([1, 2, 3, 4, null].map(step => partState(step, false, until))).toEqual([
      'lit',
      'past',
      'gone',
      'gone',
      'gone',
    ]);
  });

  test('with only an end, stands from the start until that step', () => {
    const until = { until: 2 };
    expect([1, 2].map(step => partState(step, false, until))).toEqual(['always', 'gone']);
    expect(partState(null, true, until)).toBe('always');
  });

  test('with no steps, always stands', () => {
    expect([1, null].map(step => partState(step, true, {}))).toEqual(['always', 'always']);
  });

  test('named for step 0, stands through the story without ever being lit', () => {
    expect([1, 3].map(step => partState(step, false, { steps: [0] }))).toEqual(['past', 'past']);
  });
});

describe('a step gate', () => {
  test('opens from its first step on, and stands open at rest', () => {
    const gate = { from: 3 };
    expect([1, 2, 3, 4, null].map(step => isGateOpen(step, gate))).toEqual([false, false, true, true, true]);
  });

  test('closes at the step it lasts until, and stays closed at rest', () => {
    const gate = { from: 2, until: 4 };
    expect([1, 2, 3, 4, 5, null].map(step => isGateOpen(step, gate))).toEqual([false, true, true, false, false, false]);
  });

  test('opens only at the steps it names, and never at rest', () => {
    const gate = { at: [2, 5] };
    expect([1, 2, 3, 5, null].map(step => isGateOpen(step, gate))).toEqual([false, true, false, true, false]);
  });

  test('with nothing named, stands open at every step and at rest', () => {
    expect([1, 7, null].map(step => isGateOpen(step, {}))).toEqual([true, true, true]);
  });
});
