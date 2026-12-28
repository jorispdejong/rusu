import { cn } from '@rusu/ui/class-names';

import { FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

const VERDICT_TONES = {
  certain: 'fill-[color-mix(in_oklab,var(--color-mint)_45%,var(--color-ink))]',
  cheap: 'fill-[color-mix(in_oklab,var(--color-coral)_82%,var(--color-ink))]',
} as const;

const VERDICT_SIZE = 13.5;
const VERDICT_CAPS_UNIT = 0.8;
const VERDICT_ROOM = 10;
const VERDICT_AFTER_MS = 900;

interface VerdictProps {
  spot: Point;
  text: string;
  tone: keyof typeof VERDICT_TONES;
  step: number;
}

export const Verdict = ({ spot, text, tone, step }: VerdictProps) => {
  const width = text.length * VERDICT_SIZE * VERDICT_CAPS_UNIT + VERDICT_ROOM * 2;

  return (
    <Part steps={[step]}>
      <g className={FADE} style={at(VERDICT_AFTER_MS)}>
        <rect x={spot.x - width / 2} y={spot.y - 15} width={width} height='22' rx='11' className='fill-surface' />
        <text
          x={spot.x}
          y={spot.y}
          textAnchor='middle'
          className={cn('font-text text-[13.5px] font-bold tracking-[0.13em] uppercase', VERDICT_TONES[tone])}
        >
          {text}
        </text>
      </g>
    </Part>
  );
};
