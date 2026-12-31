import type { ReactNode } from 'react';

import { Mark } from '@/figure/acts/flip';
import { Travel } from '@/figure/acts/travel';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/for-humans/added';

import { NO_LIMIT, PER_REFUND } from './refund-question';
import { CROSSROAD, USER_AT } from './turn-scene';
import { ANSWER_STEP, ASK_STEP } from './user-is-there-story';

const BUBBLE_LOOK = {
  agent: 'fill-coral/10 stroke-coral/45',
  user: 'fill-ink/[0.06] stroke-ink/25',
} as const;

interface BubbleProps {
  box: Box;
  from: keyof typeof BUBBLE_LOOK;
  children: ReactNode;
}

const Bubble = ({ box, from, children }: BubbleProps) => (
  <g>
    <rect {...box} rx='16' className='fill-surface' />
    <rect {...box} rx='16' strokeWidth='1.3' className={BUBBLE_LOOK[from]} />
    {children}
  </g>
);

const ASKED: Box = { x: 216, y: 214, width: 160, height: 86 };
const ANSWERED: Box = { x: 224, y: 312, width: 152, height: 34 };
export const ANSWER_TEXT: Point = { x: ANSWERED.x + 14, y: ANSWERED.y + 22 };
const OPTION_INSET = { ring: 18, text: 32 };
const OPTION_ROWS = { first: 266, second: 290 };
const RING = 5;

interface OptionRingProps extends Point {
  className: string;
}

const OptionRing = ({ x, y, className }: OptionRingProps) => (
  <circle cx={x} cy={y} r={RING} fill='none' strokeWidth='1.4' className={className} />
);

interface OptionRowProps {
  y: number;
  text: string;
  isChosen: boolean;
}

const OptionRow = ({ y, text, isChosen }: OptionRowProps) => {
  const ring = { x: ASKED.x + OPTION_INSET.ring, y: y - RING };

  return (
    <>
      <StepGate from={ANSWER_STEP} otherwise={<OptionRing {...ring} className='stroke-ink/40' />}>
        {isChosen ? (
          <g transform={`translate(${ring.x} ${ring.y}) scale(0.7)`}>
            <Mark x={0} y={0} kind='holds' />
          </g>
        ) : (
          <OptionRing {...ring} className='stroke-ink/25' />
        )}
      </StepGate>
      <FigureText x={ASKED.x + OPTION_INSET.text} y={y} kind='note'>
        {text}
      </FigureText>
    </>
  );
};

export const AskedBubble = () => (
  <Added step={ASK_STEP} box={ASKED} corner={16}>
    <Bubble box={ASKED} from='agent'>
      <FigureText x={ASKED.x + 14} y={ASKED.y + 26}>
        {CROSSROAD}
      </FigureText>
      <OptionRow y={OPTION_ROWS.first} text={NO_LIMIT} isChosen={false} />
      <OptionRow y={OPTION_ROWS.second} text={PER_REFUND} isChosen />
    </Bubble>
  </Added>
);

const AnsweredBubble = () => (
  <Bubble box={ANSWERED} from='user'>
    <FigureText {...ANSWER_TEXT} kind='note' className='fill-ink'>
      {PER_REFUND}
    </FigureText>
  </Bubble>
);

export const AnswerBubble = () => (
  <Travel from={USER_AT} to={ANSWERED} delay={300}>
    <AnsweredBubble />
  </Travel>
);
