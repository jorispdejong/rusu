import { Rewrite } from '@/figure/acts/rewrite';
import type { Point } from '@/figure/look/point';
import { OnStep, StepGate } from '@/figure/player/step-gate';

import { NOTE_LOOK, NOTE_SIZE, Note } from './note';

interface ChangingNoteProps {
  at: Point;
  before: string;
  after: string;
  changeAt: number;
  delay?: number;
}

export const ChangingNote = ({ at, before, after, changeAt, delay = 300 }: ChangingNoteProps) => (
  <>
    <StepGate from={1} until={changeAt}>
      <Note at={at} text={before} />
    </StepGate>
    <OnStep at={[changeAt]}>
      <Rewrite {...at} before={before} after={after} size={NOTE_SIZE} look='text' delay={delay} className={NOTE_LOOK} />
    </OnStep>
    <StepGate from={changeAt + 1}>
      <Note at={at} text={after} />
    </StepGate>
  </>
);
