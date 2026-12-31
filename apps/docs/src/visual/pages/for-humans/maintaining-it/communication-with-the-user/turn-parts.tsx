import type { ReactNode } from 'react';

import { Travel } from '@/figure/acts/travel';
import { ReadSweep } from '@/figure/drawings/effects';
import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepDim } from '@/figure/player/step-dim';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';
import { BLOCK_CORNER, Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { blockBox } from '@/visual/pages/for-humans/parts';

import { PER_REFUND } from './refund-question';
import {
  ANSWER_LINE,
  CROSSROAD,
  CROSSROAD_BOX,
  MANUALS,
  MANUAL_STEP,
  PROMPT,
  PROMPT_STEP,
  type Presence,
  REFUNDS,
} from './turn-scene';

const MANUAL_ROWS = { communication: { x: 216, y: 46, width: 160 }, there: { x: 216, y: 90, width: 160 } };
const PROMPT_LINE = { x: PROMPT.x + 30, y: PROMPT.y + 76 };
const MARKER = { x: REFUNDS.x + REFUNDS.width - 16, y: REFUNDS.y + 31 };
const LINE_GAP = 22;

interface PromptProps {
  presence: Presence;
}

export const Prompt = ({ presence }: PromptProps) => (
  <Sheet {...PROMPT} owner='outside' caps='prompt' delay={100} steps={[PROMPT_STEP]}>
    <Part steps={[PROMPT_STEP]}>
      <FigureText {...PROMPT_LINE} kind='note' delay={300}>
        work on refunds
      </FigureText>
      {presence === 'away' && (
        <FigureText x={PROMPT_LINE.x} y={PROMPT_LINE.y + LINE_GAP} delay={450}>
          the user is away
        </FigureText>
      )}
    </Part>
  </Sheet>
);

interface ManualsProps {
  presence: Presence;
}

export const Manuals = ({ presence }: ManualsProps) => {
  const there = <Block {...MANUAL_ROWS.there} name='the user is there' nameKind='thing' owner='engine' delay={300} />;

  return (
    <Part steps={[PROMPT_STEP]}>
      <OwnerOutline {...MANUALS} owner='engine' label='manuals' delay={150} />
      <Block {...MANUAL_ROWS.communication} name='communication' nameKind='thing' owner='engine' delay={300} />
      {presence === 'there' ? there : <StepDim from={MANUAL_STEP}>{there}</StepDim>}
    </Part>
  );
};

export const PromptRead = () => <ReadSweep {...PROMPT} corner={SHEET_CORNER} />;

interface ManualReadProps {
  presence: Presence;
}

export const ManualRead = ({ presence }: ManualReadProps) => (
  <>
    <ReadSweep {...blockBox(MANUAL_ROWS.communication)} corner={BLOCK_CORNER} />
    {presence === 'there' && <ReadSweep {...blockBox(MANUAL_ROWS.there)} corner={BLOCK_CORNER} />}
  </>
);

export const Crossroad = () => (
  <g className={APPEAR} style={at(200)}>
    <rect
      {...CROSSROAD_BOX}
      rx='12'
      className='fill-surface stroke-coral'
      strokeWidth='1.5'
      strokeDasharray={OUTSIDE_DASH}
    />
    <text x={CROSSROAD_BOX.x + 14} y={CROSSROAD_BOX.y + 22} className='fill-coral font-text text-[15px] font-semibold'>
      {CROSSROAD}
    </text>
  </g>
);

const AnswerLine = () => (
  <FigureText {...ANSWER_LINE} className='fill-ink'>
    {PER_REFUND}
  </FigureText>
);

const MARKER_LOOK = { open: 'fill-ink/50', blocked: 'fill-coral font-bold' } as const;

interface MarkerProps {
  kind: keyof typeof MARKER_LOOK;
}

export const Marker = ({ kind }: MarkerProps) => (
  <FigureText {...MARKER} kind='mono' anchor='end' className={MARKER_LOOK[kind]}>
    {kind === 'open' ? '[~]' : '[!]'}
  </FigureText>
);

interface RefundsProps {
  children?: ReactNode;
}

export const Refunds = ({ children }: RefundsProps) => (
  <Sheet {...REFUNDS} name='refunds.md' owner='project' delay={200} steps={[PROMPT_STEP]}>
    <Part steps={[PROMPT_STEP]}>
      <FigureText x={ANSWER_LINE.x} y={REFUNDS.y + 78} kind='note' delay={400}>
        store credit
      </FigureText>
    </Part>
    {children}
  </Sheet>
);

interface AnswerInRefundsProps {
  from: Point;
  step: number;
  delay: number;
}

export const AnswerInRefunds = ({ from, step, delay }: AnswerInRefundsProps) => (
  <Part steps={[step]}>
    <Added step={step} box={{ x: ANSWER_LINE.x - 8, y: ANSWER_LINE.y - 18, width: 136, height: 26 }} corner={8}>
      <StepGate at={[step]} otherwise={<AnswerLine />}>
        <Travel from={from} to={ANSWER_LINE} delay={delay}>
          <AnswerLine />
        </Travel>
      </StepGate>
    </Added>
  </Part>
);
