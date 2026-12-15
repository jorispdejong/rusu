import { useId } from 'react';

import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';

const LABEL_GAP = 42;

interface UserProps {
  x: number;
  y: number;
  label?: string;
  delay?: number;
  steps?: number[];
}

export const User = ({ x, y, label, delay = 0, steps }: UserProps) => {
  const bodyId = useId();

  return (
    <Part steps={steps}>
      <g className={FADE} style={at(delay)}>
        <defs>
          <radialGradient id={bodyId} cx='0.35' cy='0.3' r='0.85'>
            <stop offset='0' stopColor='var(--color-blue)' />
            <stop offset='1' stopColor='var(--color-ink)' />
          </radialGradient>
        </defs>
        <circle cx={x} cy={y} r='20' className='fill-ink/6' />
        <circle cx={x} cy={y} r='12' fill={`url(#${bodyId})`} />
      </g>
      {label && (
        <FigureText x={x} y={y + LABEL_GAP} anchor='middle' delay={delay}>
          {label}
        </FigureText>
      )}
    </Part>
  );
};
