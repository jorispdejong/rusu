import { Rewrite } from '@/figure/acts/rewrite';
import { ByArrivals, OnArrival } from '@/figure/agent/arrivals';
import { Flash, WriteMark } from '@/figure/drawings/effects';
import { HoldsCheck } from '@/figure/drawings/holds-check';
import { Sheet } from '@/figure/drawings/sheet';
import { LINE_CORNER } from '@/figure/drawings/sheet-layout';
import { FigureText } from '@/figure/look/figure-text';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { stepsFrom } from '@/figure/player/step-sequence';
import type { Row } from '@/visual/pages/for-humans/parts';

import { AT_REST, JUDGED_AT, REWRITE_AT, RULE_STOP, RUNBOOK_AT, STEPS } from './self-maintenance-story';

const RULE_FILE = 'conventions/tooling.md';

const BEFORE = 'Install with npm install.';

const AFTER = 'Install with bun install.';

const RULE_SIZE = 14.5;

const RULE_SHEET_HEIGHT = 124;

interface RewrittenRuleProps {
  sheet: Row;
}

export const RewrittenRule = ({ sheet }: RewrittenRuleProps) => {
  const text = { x: sheet.x + 30, y: sheet.y + 86 };
  const band = { x: sheet.x + 14, y: text.y - 26, width: sheet.width - 28, height: 38 };
  const check = { x: band.x + band.width - 16, y: band.y + band.height / 2 };
  const staleRule = (
    <text {...text} className='fill-ink/70 font-text font-medium' style={{ fontSize: RULE_SIZE }}>
      {BEFORE}
    </text>
  );
  const finalRule = (
    <text {...text} className='fill-ink font-text font-medium' style={{ fontSize: RULE_SIZE }}>
      {AFTER}
    </text>
  );
  const rewrite = <Rewrite {...text} before={BEFORE} after={AFTER} size={RULE_SIZE} look='text' />;

  return (
    <>
      <Sheet
        x={sheet.x}
        y={sheet.y}
        width={sheet.width}
        height={RULE_SHEET_HEIGHT}
        owner='project'
        name={RULE_FILE}
        hasGlow
        delay={400}
        steps={stepsFrom(1, STEPS.length)}
      >
        <StepGate until={REWRITE_AT}>{staleRule}</StepGate>
        <StepGate at={[REWRITE_AT]}>
          <ByArrivals
            actor='helper'
            stop={RULE_STOP}
            items={[
              <g key='before'>{staleRule}</g>,
              <OnArrival key='after' actor='helper' stop={RULE_STOP}>
                {rewrite}
              </OnArrival>,
            ]}
          />
        </StepGate>
        <StepGate at={[RUNBOOK_AT]}>{finalRule}</StepGate>
        <StepGate from={AT_REST}>
          <OnArrival actor='helper' stop={RULE_STOP} still={finalRule}>
            {rewrite}
          </OnArrival>
        </StepGate>
        <StepGate from={REWRITE_AT}>
          <FigureText x={text.x} y={sheet.y + RULE_SHEET_HEIGHT - 16} kind='note'>
            one rule, rewritten in place
          </FigureText>
        </StepGate>
      </Sheet>
      <StepGate from={REWRITE_AT}>
        <HoldsCheck x={check.x} y={check.y} />
      </StepGate>
      <OnStep at={[JUDGED_AT]}>
        <Flash {...band} corner={LINE_CORNER} />
      </OnStep>
      <OnArrival actor='helper' stop={RULE_STOP}>
        <WriteMark {...band} corner={LINE_CORNER} check={check} />
      </OnArrival>
    </>
  );
};
