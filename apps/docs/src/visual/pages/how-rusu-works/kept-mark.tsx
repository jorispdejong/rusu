'use client';

import { useContext } from 'react';

import { FlipMark, Mark } from '@/figure/acts/flip';
import { arrivalKey } from '@/figure/agent/arrival-count';
import type { Point } from '@/figure/look/point';
import { ArrivalsContext, PlayContext } from '@/figure/player/player-context';

type Box = { x: number; y: number; width: number; height: number };

const BEHIND_DASH = '4 5';

interface KeptMarkProps {
  actor: string;
  stop: number;
  behindAt: number;
  isLapStart?: boolean;
  box: Box;
  corner?: number;
  mark: Point;
}

export const KeptMark = ({ actor, stop, behindAt, isLapStart = false, box, corner = 12, mark }: KeptMarkProps) => {
  const arrivals = useContext(ArrivalsContext);
  const { isStill } = useContext(PlayContext);
  const countAt = (at: number) => arrivals.get(arrivalKey({ actor, stop: at })) ?? 0;
  const kept = countAt(stop);
  const behind = countAt(behindAt);
  const isBehind = isLapStart ? kept === behind : behind > kept;

  if (isStill) return <Mark {...mark} kind='holds' />;

  if (isBehind)
    return (
      <g
        key={`behind-${behind}`}
        data-act=''
        className='origin-center [transform-box:fill-box]'
        style={{ animation: 'figure-pop 600ms var(--ease-spring) both' }}
      >
        <rect
          x={box.x - 4}
          y={box.y - 4}
          width={box.width + 8}
          height={box.height + 8}
          rx={corner + 4}
          fill='none'
          strokeWidth='1.6'
          strokeDasharray={BEHIND_DASH}
          className='stroke-coral'
        />
        <Mark {...mark} kind='stale' />
      </g>
    );

  if (kept === 0) return null;

  return (
    <g key={`kept-${kept}`}>
      <rect
        x={box.x - 6}
        y={box.y - 6}
        width={box.width + 12}
        height={box.height + 12}
        rx={corner + 6}
        strokeWidth='2'
        data-act=''
        className='fill-mint/30 stroke-mint'
        style={{ animation: 'figure-flash 2200ms ease-out both' }}
      />
      <FlipMark {...mark} from='stale' to='holds' />
    </g>
  );
};
