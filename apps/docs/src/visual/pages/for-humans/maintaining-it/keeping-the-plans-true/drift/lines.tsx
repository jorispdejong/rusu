import type { ReactNode } from 'react';

import { Rewrite } from '@/figure/acts/rewrite';
import { APPEAR, at } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';

import type { Layout } from './scene';

const LINE_SIZE = 13.5;
const LINE_INSET = 8;
const LINE_BASELINE = 20;

interface LineBoxProps {
  box: Box;
  children: ReactNode;
}

const LineBox = ({ box, children }: LineBoxProps) => (
  <g>
    <rect {...box} rx='9' className='fill-ink/[0.045] dark:fill-ink/[0.08]' />
    {children}
  </g>
);

interface ChangingLineProps {
  box: Box;
  before: string;
  after: string;
  changeAt?: number;
}

const lineText = (box: Box, text: string) => (
  <text
    x={box.x + LINE_INSET}
    y={box.y + LINE_BASELINE}
    className='fill-ink font-code font-medium'
    style={{ fontSize: LINE_SIZE }}
  >
    {text}
  </text>
);

const ChangingLine = ({ box, before, after, changeAt }: ChangingLineProps) => {
  if (changeAt === undefined) return <LineBox box={box}>{lineText(box, before)}</LineBox>;

  return (
    <LineBox box={box}>
      <StepGate from={1} until={changeAt}>
        {lineText(box, before)}
      </StepGate>
      <OnStep at={[changeAt]}>
        <Rewrite
          x={box.x + LINE_INSET}
          y={box.y + LINE_BASELINE}
          before={before}
          after={after}
          size={LINE_SIZE}
          delay={300}
          className='fill-ink'
        />
      </OnStep>
      <StepGate from={changeAt + 1}>{lineText(box, after)}</StepGate>
    </LineBox>
  );
};

interface LinesProps {
  layout: Layout;
  code: { before: string; after?: string; changeAt?: number };
  plan: { before: string; after?: string; changeAt?: number };
  steps: number[];
}

export const Lines = ({ layout, code, plan, steps }: LinesProps) => (
  <Part steps={steps}>
    <g className={APPEAR} style={at(600)}>
      <ChangingLine
        box={layout.codeLine}
        before={code.before}
        after={code.after ?? code.before}
        changeAt={code.changeAt}
      />
      <ChangingLine
        box={layout.planLine}
        before={plan.before}
        after={plan.after ?? plan.before}
        changeAt={plan.changeAt}
      />
    </g>
  </Part>
);
