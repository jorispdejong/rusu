import { cn } from '@rusu/ui/class-names';

import { FigureText } from '@/figure/look/figure-text';
import { DRAW, at, drawable } from '@/figure/look/motion';
import { OUTSIDE_DASH, OWNER_COLOUR, type Owner, isOutside } from '@/figure/look/owner';
import { Part } from '@/figure/player/part';

const ARM = 7;
const LABEL_RISE = 12;

interface SpanProps {
  x: number;
  top: number;
  bottom: number;
  owner: Owner;
  label?: string;
  delay?: number;
  steps?: number[];
}

export const Span = ({ x, top, bottom, owner, label, delay = 0, steps }: SpanProps) => (
  <Part steps={steps}>
    <path
      d={`M ${x - ARM} ${top} H ${x} V ${bottom} H ${x - ARM}`}
      {...(isOutside(owner) ? { strokeDasharray: OUTSIDE_DASH } : drawable)}
      fill='none'
      stroke={OWNER_COLOUR[owner]}
      strokeOpacity='0.6'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={cn(!isOutside(owner) && DRAW)}
      style={at(delay)}
    />
    {label && (
      <FigureText x={x} y={top - LABEL_RISE} kind='mono' anchor='middle' className='font-medium' delay={delay}>
        {label}
      </FigureText>
    )}
  </Part>
);
