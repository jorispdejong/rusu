import type { ReactNode } from 'react';

import { Sheet } from '@/figure/drawings/sheet';
import { SHEET_CORNER } from '@/figure/drawings/sheet-layout';
import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';

import { EmptySlot } from './empty-slot';
import { QUESTION, QUESTION_ID } from './refund-question';
import { ALONE_STEP, POINTS_STEP } from './what-a-question-blocks-story';

const PATH = '_rusu/plans/payments/refunds.md';

const ROWS = { question: 78, path: 106, first: 136, second: 160 };
const KEY_INSET = 30;
const SLOT = { height: 26, width: 120, lift: 18 };

interface PathRowProps {
  card: Box;
  children: ReactNode;
}

const PathRow = ({ card, children }: PathRowProps) => (
  <>
    <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.path} kind='mono' className='fill-ink/50'>
      path
    </FigureText>
    {children}
  </>
);

interface CardProps {
  card: Box;
  valueInset: number;
}

export const Blocking = ({ card, valueInset }: CardProps) => (
  <Sheet {...card} name={QUESTION_ID} owner='agent' delay={100} steps={[POINTS_STEP]}>
    <Part steps={[POINTS_STEP]}>
      <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.question} delay={250}>
        {QUESTION}
      </FigureText>
      <PathRow card={card}>
        <FigureText x={card.x + valueInset} y={card.y + ROWS.path} kind='mono' delay={350}>
          {PATH}
        </FigureText>
      </PathRow>
    </Part>
  </Sheet>
);

export const Alone = ({ card, valueInset }: CardProps) => (
  <Added step={ALONE_STEP} box={card} corner={SHEET_CORNER}>
    <Sheet {...card} name='q-2b91' owner='agent'>
      <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.question}>
        Should Rust get a convention?
      </FigureText>
      <PathRow card={card}>
        <EmptySlot
          box={{
            x: card.x + valueInset - 10,
            y: card.y + ROWS.path - SLOT.lift,
            width: SLOT.width,
            height: SLOT.height,
          }}
          corner={9}
        />
      </PathRow>
      <line
        x1={card.x + 16}
        x2={card.x + card.width - 16}
        y1={card.y + ROWS.path + 14}
        y2={card.y + ROWS.path + 14}
        className='stroke-ink/8'
      />
      <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.first + 8} kind='note'>
        if yes, a convention is written for Rust
      </FigureText>
      <FigureText x={card.x + KEY_INSET} y={card.y + ROWS.second + 8} kind='note'>
        if no, Rust follows no convention
      </FigureText>
    </Sheet>
  </Added>
);
