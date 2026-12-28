import { cn } from '@rusu/ui/class-names';

import type { Point } from '@/figure/look/point';

const PILL_HEIGHT = 34;

const pillWidth = (text: string): number => text.length * 8.1 + 36;

interface RecordPillProps {
  at: Point;
  text: string;
  isStale?: boolean;
}

export const RecordPill = ({ at: point, text, isStale = false }: RecordPillProps) => {
  const width = pillWidth(text);

  return (
    <g>
      <rect
        x={point.x - width / 2}
        y={point.y - PILL_HEIGHT / 2}
        width={width}
        height={PILL_HEIGHT}
        rx={PILL_HEIGHT / 2}
        strokeWidth='1.5'
        className={cn('fill-surface', isStale ? 'stroke-coral' : 'stroke-mint')}
      />
      <circle cx={point.x - width / 2 + 16} cy={point.y} r='4' className={isStale ? 'fill-coral' : 'fill-mint'} />
      <text
        x={point.x + 7}
        y={point.y + 5}
        textAnchor='middle'
        className='fill-ink font-code text-[13.5px] font-medium'
      >
        {text}
      </text>
    </g>
  );
};
