import { useId } from 'react';

import type { Point } from '@/figure/look/point';

const POOL_COLOURS = {
  mint: { colour: 'var(--color-mint)', strength: 1 },
  cyan: { colour: 'var(--color-cyan)', strength: 0.34 },
  blue: { colour: 'var(--color-blue)', strength: 0.16 },
} as const;

const FALLOFF = [
  { offset: 0, share: 1 },
  { offset: 0.16, share: 0.82 },
  { offset: 0.34, share: 0.45 },
  { offset: 0.52, share: 0.14 },
  { offset: 0.74, share: 0 },
];

const MOST_RADIUS = 300;

export type PoolColour = keyof typeof POOL_COLOURS;

interface PoolProps {
  cx: number;
  cy: number;
  r: number;
  colour: PoolColour;
  strength?: number;
}

export const Pool = ({ cx, cy, r, colour, strength = 1 }: PoolProps) => {
  const gradientId = useId();
  const tint = POOL_COLOURS[colour];

  return (
    <g aria-hidden='true' opacity={Math.min(strength, 1) * tint.strength}>
      <defs>
        <radialGradient id={gradientId}>
          {FALLOFF.map(({ offset, share }) => (
            <stop
              key={offset}
              offset={offset}
              stopColor={tint.colour}
              style={{ stopOpacity: `calc(var(--figure-pool) * ${share})` }}
            />
          ))}
        </radialGradient>
      </defs>
      <circle
        cx={cx}
        cy={cy}
        r={Math.min(r, MOST_RADIUS)}
        fill={`url(#${gradientId})`}
        data-alive=''
        className='origin-center animate-breathe [transform-box:fill-box]'
      />
    </g>
  );
};

export type PoolSpot = { at: Point; r: number; colour: PoolColour; strength?: number };

export const Pools = ({ pools }: { pools: PoolSpot[] }) =>
  pools.map(({ at, r, colour, strength }, index) => (
    <Pool key={index} cx={at.x} cy={at.y} r={r} colour={colour} strength={strength} />
  ));
