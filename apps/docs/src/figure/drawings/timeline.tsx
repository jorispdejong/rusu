import { cn } from '@rusu/ui/class-names';

import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, DRAW, at, drawable } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';

export type Moment = { offset: number; label: string; note?: string; isAhead?: boolean; holds?: boolean };

const LABEL_GAP = 28;
const NOTE_RISE = 24;
const STAGGER = 150;

interface TimelineProps {
  x: number;
  y: number;
  width: number;
  moments: Moment[];
  delay?: number;
  steps?: number[];
}

export const Timeline = ({ x, y, width, moments, delay = 0, steps }: TimelineProps) => (
  <Part steps={steps}>
    <line
      x1={x}
      x2={x + width}
      y1={y}
      y2={y}
      {...drawable}
      strokeWidth='1.5'
      className={cn('stroke-ink/30', DRAW)}
      style={at(delay)}
    />
    {moments.map((moment, index) => (
      <g key={moment.label} className={APPEAR} style={at(delay + (index + 1) * STAGGER)}>
        {moment.holds && (
          <circle cx={x + moment.offset} cy={y} r='12' fill='none' strokeWidth='3' className='stroke-mint' />
        )}
        <circle
          cx={x + moment.offset}
          cy={y}
          r='5'
          strokeWidth='1.5'
          className={cn('stroke-ink', moment.isAhead ? 'fill-surface' : 'fill-ink')}
        />
        <FigureText x={x + moment.offset} y={y + LABEL_GAP} kind='mono' anchor='middle' className='fill-ink/70'>
          {moment.label}
        </FigureText>
        {moment.note && (
          <FigureText x={x + moment.offset} y={y - NOTE_RISE} kind='name' anchor='middle'>
            {moment.note}
          </FigureText>
        )}
      </g>
    ))}
  </Part>
);
