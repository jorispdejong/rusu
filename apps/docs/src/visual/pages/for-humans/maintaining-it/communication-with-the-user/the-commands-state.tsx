import { Rewrite } from '@/figure/acts/rewrite';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { StepGate } from '@/figure/player/step-gate';

import { ANSWER_STEP } from './the-commands-story';

const STATE_INSET = 74;

interface StateProps {
  at: Point;
}

const OpenText = ({ at }: StateProps) => (
  <FigureText {...at} kind='mono' className='fill-ink/60'>
    open
  </FigureText>
);

const AnsweredText = ({ at }: StateProps) => (
  <FigureText {...at} kind='mono' className='fill-ink'>
    answered
  </FigureText>
);

export const stateBeside = (id: Point): Point => ({ x: id.x + STATE_INSET, y: id.y });

export const QuestionState = ({ at }: StateProps) => (
  <StepGate from={ANSWER_STEP} otherwise={<OpenText at={at} />}>
    <StepGate at={[ANSWER_STEP]} otherwise={<AnsweredText at={at} />}>
      <Rewrite {...at} before='open' after='answered' delay={500} />
    </StepGate>
  </StepGate>
);
