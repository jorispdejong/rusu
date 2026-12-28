import { FigureText } from '@/figure/look/figure-text';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { WorkBox } from './work-box';

const NAME_INSET = { x: 16, y: 28 };

interface CodeBoxProps {
  box: Box;
  nameAt?: Point;
  steps?: number[];
}

export const CodeBox = ({
  box,
  nameAt = { x: box.x + NAME_INSET.x, y: box.y + NAME_INSET.y },
  steps,
}: CodeBoxProps) => (
  <Part steps={steps}>
    <WorkBox box={box} />
    <FigureText {...nameAt} kind='caps' className='fill-ink/55'>
      code
    </FigureText>
  </Part>
);
