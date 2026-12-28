'use client';

import { useContext } from 'react';

import { FlipMark, Mark } from '@/figure/acts/flip';
import { arrivalKey } from '@/figure/agent/arrival-count';
import type { Box, Point } from '@/figure/look/point';
import { ArrivalsContext, PlayContext } from '@/figure/player/player-context';

import { StaleRing } from './stale-ring';

const KEPT_GAP = 6;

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

  if (isBehind) return <StaleRing key={`behind-${behind}`} box={box} corner={corner} mark={mark} />;

  if (kept === 0) return null;

  return (
    <g key={`kept-${kept}`}>
      <rect
        x={box.x - KEPT_GAP}
        y={box.y - KEPT_GAP}
        width={box.width + KEPT_GAP * 2}
        height={box.height + KEPT_GAP * 2}
        rx={corner + KEPT_GAP}
        strokeWidth='2'
        data-act=''
        className='fill-mint/30 stroke-mint'
        style={{ animation: 'figure-flash 2200ms ease-out both' }}
      />
      <FlipMark {...mark} from='stale' to='holds' />
    </g>
  );
};
