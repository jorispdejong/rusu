import { cn } from '@rusu/ui/class-names';

import { FigureText } from '@/figure/look/figure-text';
import { DRAW, at, drawable } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';

const BAND = 14;
const LABEL_GAP = 24;

interface WallProps {
  x: number;
  top: number;
  bottom: number;
  label?: string;
  delay?: number;
  steps?: number[];
}

export const Wall = ({ x, top, bottom, label, delay = 0, steps }: WallProps) => (
  <Part steps={steps}>
    <rect x={x - BAND / 2} y={top} width={BAND} height={bottom - top} rx={BAND / 2} className='fill-ink/6' />
    <line
      x1={x}
      x2={x}
      y1={top + 4}
      y2={bottom - 4}
      {...drawable}
      strokeWidth='2'
      strokeLinecap='round'
      className={cn('stroke-ink/45', DRAW)}
      style={at(delay)}
    />
    {label && (
      <FigureText x={x} y={bottom + LABEL_GAP} kind='mono' anchor='middle' className='fill-ink/70' delay={delay}>
        {label}
      </FigureText>
    )}
  </Part>
);
