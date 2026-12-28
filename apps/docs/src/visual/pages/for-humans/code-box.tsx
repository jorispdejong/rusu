import { FigureText } from '@/figure/look/figure-text';
import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Box, Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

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
    <rect {...box} rx='18' className='fill-surface' />
    <rect
      {...box}
      rx='18'
      fill={OWNER_COLOUR.project}
      fillOpacity='0.05'
      stroke={OWNER_COLOUR.project}
      strokeOpacity='0.4'
      strokeWidth='1.2'
    />
    <FigureText {...nameAt} kind='caps' className='fill-ink/55'>
      code
    </FigureText>
  </Part>
);
