import { useId } from 'react';

import { SoftShadow } from '@/figure/look/depth';
import { APPEAR, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';

export const CHOICE_WIDTH = 92;
const HEIGHT = 32;
const HALF = CHOICE_WIDTH / 2;
const CHOSEN = 'fill-surface font-text text-[13.5px] font-bold';
const OTHER = 'fill-ink/55 font-text text-[13.5px] font-semibold';

interface ChoiceProps {
  x: number;
  y: number;
  answer?: 'yes' | 'no';
  delay?: number;
  steps?: number[];
}

export const Choice = ({ x, y, answer = 'yes', delay = 0, steps }: ChoiceProps) => {
  const shadowId = useId();
  const isYes = answer === 'yes';

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <defs>
          <SoftShadow id={shadowId} lift={6} blur={8} />
        </defs>
        <rect
          x={x}
          y={y}
          width={CHOICE_WIDTH}
          height={HEIGHT}
          rx={HEIGHT / 2}
          filter={`url(#${shadowId})`}
          className='fill-surface stroke-ink/8 dark:stroke-ink/14'
        />
        <rect
          x={isYes ? x + 3 : x + HALF}
          y={y + 3}
          width={HALF - 3}
          height={HEIGHT - 6}
          rx={(HEIGHT - 6) / 2}
          className='fill-ink'
        />
        <text x={x + 3 + (HALF - 3) / 2} y={y + 21} textAnchor='middle' className={isYes ? CHOSEN : OTHER}>
          yes
        </text>
        <text
          x={x + HALF + (isYes ? HALF : HALF - 3) / 2}
          y={y + 21}
          textAnchor='middle'
          className={isYes ? OTHER : CHOSEN}
        >
          no
        </text>
      </g>
    </Part>
  );
};
