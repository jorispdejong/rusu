import { Place } from '@/figure/drawings/place';
import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { Added } from '@/visual/pages/for-humans/added';

import { ANSWER_STEP, VIEW_STEP } from './a-question-story';
import { HEADER, NO_LIMIT, PER_REFUND, QUESTION } from './refund-question';
import { ViewOption } from './view-option';

const OTHER = 'Other';

const VIEW_ROWS = { header: 74, question: 102, first: 138, second: 168, other: 198 };
const RING_INSET = 32;
const OPTION_INSET = 50;

export const viewOptionAt = (view: Box, row: keyof typeof VIEW_ROWS): Point => ({
  x: view.x + OPTION_INSET,
  y: view.y + VIEW_ROWS[row],
});

interface QuestionViewProps {
  view: Box;
}

export const QuestionView = ({ view }: QuestionViewProps) => {
  const otherRing = { x: view.x + RING_INSET, y: view.y + VIEW_ROWS.other - 5 };

  return (
    <Part steps={[VIEW_STEP]}>
      <Place {...view} name='what the user builds' isOutside delay={100} />
      <FigureText x={view.x + 24} y={view.y + VIEW_ROWS.header} kind='caps' className='fill-ink/60' delay={300}>
        {HEADER}
      </FigureText>
      <FigureText x={view.x + 24} y={view.y + VIEW_ROWS.question} delay={400}>
        {QUESTION}
      </FigureText>
      <ViewOption at={viewOptionAt(view, 'first')} text={NO_LIMIT} />
      <ViewOption at={viewOptionAt(view, 'second')} text={PER_REFUND} chosenFrom={ANSWER_STEP} />
      <Added
        step={VIEW_STEP}
        box={{ x: view.x + 16, y: view.y + VIEW_ROWS.other - 22, width: 110, height: 30 }}
        corner={10}
      >
        <circle
          cx={otherRing.x}
          cy={otherRing.y}
          r='8'
          fill='none'
          strokeWidth='1.6'
          strokeDasharray='3 3'
          className='stroke-ink/40'
        />
        <FigureText {...viewOptionAt(view, 'other')} kind='note'>
          {OTHER}
        </FigureText>
      </Added>
    </Part>
  );
};
