import { Rewrite } from '@/figure/acts/rewrite';
import { PopCheck } from '@/figure/drawings/effects';
import { type LineBox, lineMarkAt, lineTextAt } from '@/figure/drawings/sheet-layout';
import { LINK_LOOK, LineBand, LinkArrow, SheetLineView } from '@/figure/drawings/sheet-line';
import { OWNER_COLOUR } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

export const ONE_RULE_FROM = 5;

export const POINTER_WRITTEN_MS = 1600;

export const OTHER_RULE = 'Run the tests with vitest.';

const POINTER = 'See conventions/testing.md';

interface PlanRuleProps {
  box: LineBox;
}

export const PlanRule = ({ box }: PlanRuleProps) => {
  const text = lineTextAt(box);

  return (
    <g>
      <StepGate
        from={ONE_RULE_FROM}
        otherwise={<SheetLineView line={{ text: OTHER_RULE }} box={box} colour={OWNER_COLOUR.project} />}
      >
        <LineBand box={box} />
        <LinkArrow box={box} colour={OWNER_COLOUR.project} />
        <Part steps={[ONE_RULE_FROM]}>
          <Rewrite
            {...text}
            before={OTHER_RULE}
            after={POINTER}
            look='text'
            className='fill-ink/85'
            afterClassName={LINK_LOOK}
          />
          <PopCheck {...lineMarkAt(box)} delay={POINTER_WRITTEN_MS} />
        </Part>
      </StepGate>
    </g>
  );
};
