import { useId } from 'react';

import { FADE, at } from '@/figure/look/motion';

import { DotLabel } from './lane';
import { type Span, type Track, along } from './lane-layout';

const HALF = 13;

interface OpenTimeProps {
  track: Track;
  span: Span;
  opens?: string;
  closes?: string;
}

export const OpenTime = ({ track, span, opens, closes }: OpenTimeProps) => {
  const fadeId = useId();
  const [from, to] = [along(track, span.from), along(track, span.to)];
  const edges = [
    { x: from, label: opens },
    { x: to, label: closes },
  ].filter(edge => edge.label);

  return (
    <g>
      <defs>
        <linearGradient id={fadeId}>
          <stop offset='0' stopColor='var(--color-mint)' stopOpacity={opens ? 0.9 : 0} />
          <stop offset='0.4' stopColor='var(--color-mint)' stopOpacity='0.75' />
          <stop offset='0.6' stopColor='var(--color-mint)' stopOpacity='0.75' />
          <stop offset='1' stopColor='var(--color-mint)' stopOpacity={closes ? 0.9 : 0} />
        </linearGradient>
      </defs>
      <rect
        data-act=''
        x={from}
        y={track.y - HALF}
        width={to - from}
        height={HALF * 2}
        rx='6'
        fill={`url(#${fadeId})`}
        className='origin-left [transform-box:fill-box]'
        style={{ animation: 'figure-grow 1200ms var(--ease-settle) 400ms both' }}
      />
      {edges.map(({ x, label }) => (
        <g key={label}>
          <line
            x1={x}
            x2={x}
            y1={track.y - HALF - 3}
            y2={track.y + HALF + 1}
            strokeWidth='4'
            strokeLinecap='round'
            className={`stroke-ink ${FADE}`}
            style={at(500)}
          />
          <DotLabel x={x} y={track.y + 5} text={label ?? ''} delay={600} />
        </g>
      ))}
    </g>
  );
};
