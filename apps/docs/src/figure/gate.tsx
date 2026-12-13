import { useId } from 'react';

import { SoftShadow } from './depth';
import { APPEAR, at } from './motion';
import { Part } from './part';

const LINE_GAP = 20;

interface GateProps {
  x: number;
  y: number;
  r: number;
  lines: string[];
  delay?: number;
  steps?: number[];
}

export const Gate = ({ x, y, r, lines, delay = 0, steps }: GateProps) => {
  const shadowId = useId();
  const rimId = useId();
  const first = y - ((lines.length - 1) * LINE_GAP) / 2 + 5;

  return (
    <Part steps={steps}>
      <g className={APPEAR} style={at(delay)}>
        <defs>
          <SoftShadow id={shadowId} lift={14} blur={16} />
          <linearGradient id={rimId} x1='0' y1='0' x2='1' y2='1'>
            <stop offset='0' stopColor='var(--color-coral)' stopOpacity='0.9' />
            <stop offset='1' stopColor='var(--color-coral)' stopOpacity='0.25' />
          </linearGradient>
        </defs>
        <circle cx={x} cy={y} r={r} filter={`url(#${shadowId})`} className='fill-surface' />
        <circle cx={x} cy={y} r={r - 5} fill='none' stroke={`url(#${rimId})`} strokeWidth='2' />
        {lines.map((line, order) => (
          <text
            key={line}
            x={x}
            y={first + order * LINE_GAP}
            textAnchor='middle'
            className='fill-ink font-text text-[15px] font-semibold'
          >
            {line}
          </text>
        ))}
      </g>
    </Part>
  );
};
