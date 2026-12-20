import type { ReactNode } from 'react';

import { ReadSweep } from '@/figure/drawings/effects';
import { Sheet } from '@/figure/drawings/sheet';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, at } from '@/figure/look/motion';
import { OUTSIDE_DASH } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepDim } from '@/figure/player/step-dim';
import { Block } from '@/visual/pages/for-humans/block';
import { OwnerOutline } from '@/visual/pages/for-humans/owner-outline';
import { type Box, blockBox } from '@/visual/pages/for-humans/parts';

export const TURN_WIDTH = 400;
export const TURN_HEIGHT = 440;

export const PROMPT_STEP = 1;
export const MANUAL_STEP = 2;
export const CROSSROAD_STEP = 3;

export const QUESTION = 'a refund limit?';
export const NO_LIMIT = 'no limit';
export const PER_REFUND = 'a limit per refund';

export const PROMPT: Box = { x: 12, y: 28, width: 168, height: 110 };
const MANUALS: Box = { x: 204, y: 28, width: 184, height: 110 };
export const REFUNDS: Box = { x: 12, y: 168, width: 168, height: 136 };
export const LOWER_RIGHT: Box = { x: 204, y: 168, width: 184, height: 190 };
export const USER_AT: Point = { x: 296, y: 386 };
export const ANSWER_LINE: Point = { x: REFUNDS.x + 30, y: REFUNDS.y + 106 };

export const STAND: Record<'prompt' | 'manuals' | 'crossroad' | 'right', Point> = {
  prompt: { x: 96, y: 152 },
  manuals: { x: 296, y: 152 },
  crossroad: { x: 192, y: 273 },
  right: { x: 192, y: 214 },
};

export const CROSSROAD_BOX: Box = { x: REFUNDS.x + 12, y: REFUNDS.y + 86, width: 144, height: 34 };

const MANUAL_ROWS = { communication: { x: 216, y: 46, width: 160 }, there: { x: 216, y: 90, width: 160 } };
const PROMPT_LINE = { x: PROMPT.x + 30, y: PROMPT.y + 76 };
const MARKER = { x: REFUNDS.x + REFUNDS.width - 16, y: REFUNDS.y + 31 };
const LINE_GAP = 22;
const BLOCK_CORNER = 10;

export type Presence = 'there' | 'away';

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

export const PromptRead = () => <ReadSweep {...PROMPT} corner={20} />;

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
      {QUESTION}
    </text>
  </g>
);

export const AnswerLine = () => (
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

const BUBBLE_LOOK = {
  agent: 'fill-coral/10 stroke-coral/45',
  user: 'fill-ink/[0.06] stroke-ink/25',
} as const;

interface BubbleProps {
  box: Box;
  from: keyof typeof BUBBLE_LOOK;
  children: ReactNode;
}

export const Bubble = ({ box, from, children }: BubbleProps) => (
  <g>
    <rect {...box} rx='16' className='fill-surface' />
    <rect {...box} rx='16' strokeWidth='1.3' className={BUBBLE_LOOK[from]} />
    {children}
  </g>
);
