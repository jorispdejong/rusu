import { type CSSProperties, useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { softBend } from '@/figure/agent/route';
import { InCanvas } from '@/figure/frame/in-canvas';
import { DRAW, FADE, at, drawable } from '@/figure/look/motion';
import { OUTSIDE_DASH, OWNER_COLOUR, type Owner, isOutside } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

const COMET_MS = 2600;
const COMET_LEAD = 900;

export type Bend = { from: Point; to: Point; via: Point };

export const flowPath = (from: Point, to: Point, via?: Point): string => {
  const bend = via ?? softBend(from, to);
  return `M ${from.x} ${from.y} Q ${bend.x} ${bend.y} ${to.x} ${to.y}`;
};

interface CometProps {
  d: string;
  colour: string;
  width: number;
  delay: number;
  periodMs?: number;
}

export const Comet = ({ d, colour, width, delay, periodMs = COMET_MS }: CometProps) => {
  const motion: CSSProperties = { animation: `figure-comet ${periodMs}ms linear ${delay}ms infinite both` };

  return (
    <g aria-hidden='true' className={FADE} style={at(Math.max(delay, 0))}>
      <path
        d={d}
        pathLength='1'
        fill='none'
        stroke={colour}
        strokeWidth={width + 7}
        strokeLinecap='round'
        strokeDasharray='0.1 2'
        strokeDashoffset='0.16'
        opacity='0.16'
        data-alive=''
        style={motion}
      />
      <path
        d={d}
        pathLength='1'
        fill='none'
        stroke={colour}
        strokeWidth={width + 1.5}
        strokeLinecap='round'
        strokeDasharray='0.1 2'
        strokeDashoffset='0.16'
        data-alive=''
        style={motion}
      />
    </g>
  );
};

interface FlowProps {
  from: Point;
  to: Point;
  via?: Point;
  owner: Owner;
  width?: number;
  phase?: number;
  delay?: number;
  steps?: number[];
}

export const Flow = ({ from, to, via, owner, width = 2, phase = 0, delay = 0, steps }: FlowProps) => {
  const gradientId = useId();
  const d = flowPath(from, to, via);
  const colour = OWNER_COLOUR[owner];
  const isAway = isOutside(owner);

  return (
    <Part steps={steps}>
      <defs>
        <linearGradient id={gradientId} gradientUnits='userSpaceOnUse' x1={from.x} y1={from.y} x2={to.x} y2={to.y}>
          <stop offset='0' stopColor={colour} stopOpacity={isAway ? 0.35 : 0.15} />
          <stop offset='1' stopColor={colour} stopOpacity={isAway ? 0.5 : 0.75} />
        </linearGradient>
      </defs>
      <path
        d={d}
        {...(isAway ? { strokeDasharray: OUTSIDE_DASH } : drawable)}
        fill='none'
        stroke={`url(#${gradientId})`}
        strokeWidth={width}
        strokeLinecap='round'
        className={cn(!isAway && DRAW)}
        style={at(delay)}
      />
      <InCanvas>
        <Comet d={d} colour={colour} width={width} delay={delay + COMET_LEAD + phase} />
      </InCanvas>
      <circle cx={to.x} cy={to.y} r={width + 1.5} fill={colour} className={FADE} style={at(delay + 700)} />
    </Part>
  );
};

interface TrackProps {
  d: string;
  owner: Owner;
  comets?: number;
  periodMs?: number;
  isDashed?: boolean;
  delay?: number;
  steps?: number[];
}

const ROUTE_DASH = '2 7';

export const Track = ({ d, owner, comets = 2, periodMs = 7000, isDashed = false, delay = 0, steps }: TrackProps) => {
  const colour = OWNER_COLOUR[owner];

  return (
    <Part steps={steps}>
      <InCanvas>
        {isDashed ? (
          <path
            d={d}
            fill='none'
            stroke={colour}
            strokeOpacity='0.45'
            strokeWidth='2'
            strokeLinecap='round'
            strokeDasharray={ROUTE_DASH}
            className={FADE}
            style={at(delay)}
          />
        ) : (
          <>
            <path
              d={d}
              {...drawable}
              fill='none'
              stroke={colour}
              strokeOpacity='0.3'
              strokeWidth='2'
              strokeLinecap='round'
              className={cn(DRAW, 'duration-[1600ms]')}
              style={at(delay)}
            />
            <path d={d} fill='none' stroke={colour} strokeOpacity='0.06' strokeWidth='12' strokeLinecap='round' />
          </>
        )}
        {Array.from({ length: comets }, (_, order) => (
          <Comet
            key={order}
            d={d}
            colour={colour}
            width={1.5}
            periodMs={periodMs}
            delay={delay + COMET_LEAD - (order * periodMs) / comets}
          />
        ))}
      </InCanvas>
    </Part>
  );
};
