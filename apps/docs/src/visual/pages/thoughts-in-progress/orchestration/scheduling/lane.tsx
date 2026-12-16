import { type ReactNode, useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { SoftShadow } from '@/figure/look/depth';
import { FigureText } from '@/figure/look/figure-text';
import { APPEAR, DRAW, FADE, at, drawable } from '@/figure/look/motion';
import { OWNER_COLOUR } from '@/figure/look/owner';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';

import { type LanePlace, type Span, type Track, along, spotOn } from './lane-layout';

const DOT = 7;
const LABEL_DROP = 25;
const ARC_RISE = 30;
const ARC_LIFT = 11;

interface LaneProps {
  place: LanePlace;
  name: string;
  example: string;
  steps: number[];
  children: ReactNode;
}

export const Lane = ({ place, name, example, steps, children }: LaneProps) => {
  const shadowId = useId();
  const { card, track } = place;

  return (
    <Part steps={steps}>
      <defs>
        <SoftShadow id={shadowId} lift={8} blur={12} />
      </defs>
      <rect {...card} rx='20' filter={`url(#${shadowId})`} className={cn('fill-surface/80 stroke-ink/6', FADE)} />
      <FigureText {...place.name} kind='title'>
        {name}
      </FigureText>
      <FigureText {...place.example} kind='note'>
        {example}
      </FigureText>
      <line
        x1={track.x}
        x2={track.x + track.width}
        y1={track.y}
        y2={track.y}
        {...drawable}
        strokeWidth='2'
        strokeLinecap='round'
        className={cn('stroke-ink/18', DRAW)}
        style={at(150)}
      />
      {children}
    </Part>
  );
};

interface DotProps extends Point {
  owner?: 'user' | 'agent';
  label?: string;
  delay?: number;
}

export const Dot = ({ x, y, owner = 'user', label, delay = 0 }: DotProps) => (
  <g className={APPEAR} style={at(delay)}>
    <circle cx={x} cy={y} r={DOT} fill={OWNER_COLOUR[owner]} />
    <circle cx={x - 2} cy={y - 2.5} r='2' className='fill-surface/60' />
    {label && <DotLabel x={x} y={y} text={label} />}
  </g>
);

interface DotLabelProps extends Point {
  text: string;
  delay?: number;
}

export const DotLabel = ({ x, y, text, delay = 0 }: DotLabelProps) => (
  <FigureText x={x} y={y + LABEL_DROP} kind='note' anchor='middle' delay={delay}>
    {text}
  </FigureText>
);

export const OpenDot = ({ x, y, owner = 'user', label, delay = 0 }: DotProps) => (
  <g className={APPEAR} style={at(delay)}>
    <circle
      cx={x}
      cy={y}
      r={DOT - 1}
      stroke={OWNER_COLOUR[owner]}
      strokeOpacity='0.45'
      strokeWidth='1.5'
      strokeDasharray='3 3'
      className='fill-surface'
    />
    {label && <DotLabel x={x} y={y} text={label} />}
  </g>
);

interface ArcProps {
  track: Track;
  span: Span;
  label?: string;
  delay?: number;
}

export const Arc = ({ track, span, label, delay = 0 }: ArcProps) => {
  const from = along(track, span.from);
  const to = along(track, span.to);
  const base = track.y - ARC_LIFT;

  return (
    <g>
      <path
        d={`M ${from} ${base} Q ${(from + to) / 2} ${base - ARC_RISE} ${to} ${base}`}
        {...drawable}
        fill='none'
        strokeWidth='2'
        strokeLinecap='round'
        className={cn('stroke-blue/70', DRAW)}
        style={at(delay)}
      />
      {label && <DotLabel x={(from + to) / 2} y={track.y} text={label} delay={delay + 200} />}
    </g>
  );
};

interface DotsProps {
  track: Track;
  shares: number[];
  labels?: string[];
  owner?: 'user' | 'agent';
  delay?: number;
}

const DOT_STAGGER = 130;

export const Dots = ({ track, shares, labels = [], owner, delay = 400 }: DotsProps) =>
  shares.map((share, index) => (
    <Dot
      key={share}
      {...spotOn(track, share)}
      owner={owner}
      label={labels[index]}
      delay={delay + index * DOT_STAGGER}
    />
  ));
