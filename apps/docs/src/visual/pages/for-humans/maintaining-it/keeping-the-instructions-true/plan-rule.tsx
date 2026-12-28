import { Rewrite } from '@/figure/acts/rewrite';
import { PopCheck } from '@/figure/drawings/effects';
import type { LineBox } from '@/figure/drawings/sheet-layout';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import { LinkArrow, RowBand, RowText, markOf, textAt } from './manual-row';

export const ONE_RULE_FROM = 5;

export const POINTER_WRITTEN_MS = 1600;

export const OTHER_RULE = 'Run the tests with vitest.';

const POINTER = 'See conventions/testing.md';

interface PlanRuleProps {
  box: LineBox;
}

export const PlanRule = ({ box }: PlanRuleProps) => {
  const text = textAt(box);

  return (
    <g>
      <RowBand box={box} />
      <StepGate from={ONE_RULE_FROM} otherwise={<RowText box={box} text={OTHER_RULE} />}>
        <LinkArrow box={box} />
        <Part steps={[ONE_RULE_FROM]}>
          <Rewrite {...text} before={OTHER_RULE} after={POINTER} look='text' className='fill-ink/85' />
          <PopCheck {...markOf(box)} delay={POINTER_WRITTEN_MS} />
        </Part>
      </StepGate>
    </g>
  );
};
