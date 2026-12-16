import type { CSSProperties } from 'react';

import { FigureText } from '@/figure/look/figure-text';
import { StepGate } from '@/figure/player/step-gate';

import { type Track, along, atRestOnly } from './lane-layout';
import './scheduling.css';

const ROUND_MS = 9000;
const LABEL_RISE = 10;

export type Reached = { track: Track; shares: number[] };

interface NowLineProps {
  track: Track;
  top: number;
  bottom: number;
  stepCount: number;
  reached: Reached[];
}

export const NowLine = ({ track, top, bottom, stepCount, reached }: NowLineProps) => {
  const sweep = {
    '--now-reach': `${track.width}px`,
    animation: `schedule-now ${ROUND_MS}ms linear infinite both`,
  } as CSSProperties;
  const pulseAt = (share: number): CSSProperties => ({
    animation: `schedule-reached ${ROUND_MS}ms ease-out ${share * ROUND_MS}ms infinite`,
  });

  return (
    <StepGate from={atRestOnly(stepCount)}>
      <g aria-hidden='true'>
        {reached.flatMap(lane =>
          lane.shares.map(share => (
            <circle
              key={`${lane.track.y}-${share}`}
              cx={along(lane.track, share)}
              cy={lane.track.y}
              r='9'
              strokeWidth='4'
              data-alive=''
              className='origin-center fill-mint/40 stroke-mint opacity-0 [transform-box:fill-box]'
              style={pulseAt(share)}
            />
          )),
        )}
        <g data-alive='' className='opacity-0' style={sweep}>
          <line
            x1={track.x}
            x2={track.x}
            y1={top}
            y2={bottom}
            strokeWidth='2'
            strokeLinecap='round'
            className='stroke-blue/60'
          />
          <circle cx={track.x} cy={top} r='4' className='fill-blue' />
          <FigureText x={track.x} y={top - LABEL_RISE} kind='note' anchor='middle' className='fill-blue'>
            now
          </FigureText>
        </g>
      </g>
    </StepGate>
  );
};
