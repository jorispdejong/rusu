import { FigureText } from '@/figure/look/figure-text';
import type { Box } from '@/figure/look/point';

import { PLAN_LINE } from './memory-story';

const TEXT_INSET = 14;
const BASELINES = { says: 24, why: 50, stops: 74 };

interface EntryProps {
  box: Box;
}

export const Entry = ({ box }: EntryProps) => {
  const left = box.x + TEXT_INSET;

  return (
    <>
      <rect {...box} rx='12' className='fill-ink/[0.035] dark:fill-ink/[0.06]' />
      <FigureText x={left} y={box.y + BASELINES.says} delay={100}>
        {PLAN_LINE}
      </FigureText>
      <FigureText x={left} y={box.y + BASELINES.why} kind='note' delay={250}>
        why: a card refund costs a fee
      </FigureText>
      <FigureText x={left} y={box.y + BASELINES.stops} kind='note' delay={400}>
        stops: a “fix” back to the card
      </FigureText>
    </>
  );
};
