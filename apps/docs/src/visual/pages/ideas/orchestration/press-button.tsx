import { useId } from 'react';

import { Ping } from '@/figure/drawings/effects';
import { SoftShadow } from '@/figure/look/depth';
import { APPEAR, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';

const HEIGHT = 36;
const TEXT_DROP = 23;
const PING_RADIUS = 15;

interface PressButtonProps {
  x: number;
  y: number;
  width: number;
  text: string;
  pressedAt: number;
  steps: number[];
}

export const PressButton = ({ x, y, width, text, pressedAt, steps }: PressButtonProps) => {
  const shadowId = useId();

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(300)}>
        <defs>
          <SoftShadow id={shadowId} lift={8} blur={9} />
        </defs>
        <rect
          x={x}
          y={y}
          width={width}
          height={HEIGHT}
          rx={HEIGHT / 2}
          filter={`url(#${shadowId})`}
          className='fill-ink'
        />
        <text
          x={x + width / 2}
          y={y + TEXT_DROP}
          textAnchor='middle'
          className='fill-surface font-text text-[14px] font-bold'
        >
          {text}
        </text>
      </g>
      <Part steps={[pressedAt]}>
        <Ping x={x + width / 2} y={y + HEIGHT / 2} r={PING_RADIUS} delay={300} />
      </Part>
    </Part>
  );
};
