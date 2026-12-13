'use client';

import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { Ping, ReadSweep } from '@/figure/effects';
import { FADE, at } from '@/figure/motion';
import type { Plan } from '@/figure/plan-tree';
import { monoWidth } from '@/figure/text-width';

import { useRestBeat } from './rest-beat';

const CAPSULE_HEIGHT = 30;
const CAPSULE_NAME = 14;
const CAPSULE_ROOM = 30;
const CAPSULE_BASELINE = 20;
const CURSOR_GAP = 6;
const BEAT_MS = 2300;
const BEATS = 4;

type Capsule = { x: number; y: number; width: number; label: string };

const capsuleOf = (tree: Plan[], id: string): Capsule => {
  const plan = tree.find(each => each.id === id);
  if (!plan) throw new Error(`The tree has no plan ${id}`);
  const width = Math.round(monoWidth(plan.label, CAPSULE_NAME) + CAPSULE_ROOM);
  return { x: plan.x - width / 2, y: plan.y, width, label: plan.label };
};

interface DoneFillProps {
  capsule: Capsule;
  isDone: boolean;
}

const DoneFill = ({ capsule, isDone }: DoneFillProps) => {
  const fillId = useId();

  return (
    <g
      aria-hidden='true'
      className={cn('transition-opacity duration-700 ease-settle', isDone ? 'opacity-100' : 'opacity-0')}
    >
      <defs>
        <linearGradient id={fillId} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='var(--color-mint)' />
          <stop offset='1' stopColor='var(--color-cyan)' />
        </linearGradient>
      </defs>
      <rect
        x={capsule.x}
        y={capsule.y}
        width={capsule.width}
        height={CAPSULE_HEIGHT}
        rx={CAPSULE_HEIGHT / 2}
        strokeWidth='1.5'
        fill={`url(#${fillId})`}
        className='stroke-cyan'
      />
      <text
        x={capsule.x + capsule.width / 2}
        y={capsule.y + CAPSULE_BASELINE}
        textAnchor='middle'
        className='fill-night font-code text-[14px] font-medium dark:fill-ink'
      >
        {capsule.label}
      </text>
      {isDone && (
        <Ping
          x={capsule.x + capsule.width / 2}
          y={capsule.y + CAPSULE_HEIGHT / 2}
          r={capsule.width / 2}
          colour='holds'
        />
      )}
    </g>
  );
};

interface CursorProps {
  from: Capsule;
  to: Capsule;
  hasMoved: boolean;
}

const Cursor = ({ from, to, hasMoved }: CursorProps) => {
  const shift = hasMoved ? { x: to.x - from.x, y: to.y - from.y } : { x: 0, y: 0 };
  const ring = {
    x: from.x - CURSOR_GAP,
    y: from.y - CURSOR_GAP,
    width: from.width + CURSOR_GAP * 2,
    height: CAPSULE_HEIGHT + CURSOR_GAP * 2,
    rx: CAPSULE_HEIGHT / 2 + CURSOR_GAP,
  };

  return (
    <g
      className={cn('transition-transform ease-settle', hasMoved ? 'duration-1000' : 'duration-0')}
      style={{ transform: `translate(${shift.x}px, ${shift.y}px)` }}
    >
      <rect
        {...ring}
        fill='none'
        strokeWidth='2'
        data-alive=''
        className='origin-center animate-[figure-ping_2.4s_ease-out_infinite] stroke-coral [transform-box:fill-box]'
      />
      <rect {...ring} fill='none' strokeWidth='2.25' className='stroke-coral' />
    </g>
  );
};

type Rows = { x: number; y: number; width: number; height: number };

interface WorkGoesOnProps {
  tree: Plan[];
  rows: Rows;
  delay: number;
}

export const WorkGoesOn = ({ tree, rows, delay }: WorkGoesOnProps) => {
  const rest = useRestBeat(BEATS, BEAT_MS);
  const beat = rest?.beat ?? 0;
  const inside = capsuleOf(tree, 'inside');
  const docs = capsuleOf(tree, 'docs');
  const engine = capsuleOf(tree, 'engine');

  return (
    <>
      {rest && beat === 0 && <ReadSweep key={rest.lap} {...rows} />}
      <DoneFill capsule={inside} isDone={beat >= 1} />
      <DoneFill capsule={docs} isDone={beat >= 2} />
      <g className={FADE} style={at(delay)}>
        <Cursor from={inside} to={engine} hasMoved={beat >= 3} />
      </g>
    </>
  );
};
