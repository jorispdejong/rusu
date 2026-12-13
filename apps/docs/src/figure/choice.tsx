import { useId } from 'react';

import { SoftShadow } from './depth';
import { APPEAR, at } from './motion';
import { Part } from './part';

export const CHOICE_WIDTH = 92;
const HEIGHT = 32;
const HALF = CHOICE_WIDTH / 2;

interface ChoiceProps {
  x: number;
  y: number;
  delay?: number;
  steps?: number[];
}

export const Choice = ({ x, y, delay = 0, steps }: ChoiceProps) => {
  const shadowId = useId();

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
        <rect x={x + 3} y={y + 3} width={HALF - 3} height={HEIGHT - 6} rx={(HEIGHT - 6) / 2} className='fill-ink' />
        <text
          x={x + 3 + (HALF - 3) / 2}
          y={y + 21}
          textAnchor='middle'
          className='fill-surface font-text text-[13.5px] font-bold'
        >
          yes
        </text>
        <text
          x={x + HALF + HALF / 2}
          y={y + 21}
          textAnchor='middle'
          className='fill-ink/55 font-text text-[13.5px] font-semibold'
        >
          no
        </text>
      </g>
    </Part>
  );
};
