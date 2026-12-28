import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { APPEAR, DRAW, at, drawable } from '@/figure/look/motion';
import type { Box } from '@/figure/look/point';
import { monoWidth } from '@/figure/look/text-width';
import { Part } from '@/figure/player/part';

import { Comet } from './flow';

export type PlanState = 'open' | 'started' | 'done' | 'blocked';

export type Plan = {
  id: string;
  label: string;
  x: number;
  y: number;
  state: PlanState;
  parent?: string;
  isCursor?: boolean;
};

const HEIGHT = 30;
export const CAPSULE_CORNER = HEIGHT / 2;
const NAME_SIZE = 14;
const SIDE_ROOM = 30;
const BASELINE = 20;
const CURSOR_GAP = 6;
const STAGGER = 110;
const EDGE_LEAD = 220;
const BLOCKED_DASH = '4 3';
const COMET_SPACING = 700;

const widthOf = (plan: Pick<Plan, 'label'>): number => Math.round(monoWidth(plan.label, NAME_SIZE) + SIDE_ROOM);

export const capsuleBox = (plan: Pick<Plan, 'x' | 'y' | 'label'>): Box => {
  const width = widthOf(plan);
  return { x: plan.x - width / 2, y: plan.y, width, height: HEIGHT };
};

export const edgeOf = (parent: Plan, child: Plan): string => {
  const top = parent.y + HEIGHT;
  const middle = (top + child.y) / 2;
  return `M ${parent.x} ${top} C ${parent.x} ${middle}, ${child.x} ${middle}, ${child.x} ${child.y}`;
};

interface CapsuleProps {
  plan: Plan;
  delay: number;
}

const Capsule = ({ plan, delay }: CapsuleProps) => {
  const fillId = useId();
  const clipId = useId();
  const width = widthOf(plan);
  const left = plan.x - width / 2;
  const isDone = plan.state === 'done';

  return (
    <g className={APPEAR} style={at(delay)}>
      <defs>
        <linearGradient id={fillId} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='var(--color-mint)' />
          <stop offset='1' stopColor='var(--color-cyan)' />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x={left} y={plan.y} width={width} height={HEIGHT} rx={CAPSULE_CORNER} />
        </clipPath>
      </defs>
      {plan.isCursor && (
        <rect
          x={left - CURSOR_GAP}
          y={plan.y - CURSOR_GAP}
          width={width + CURSOR_GAP * 2}
          height={HEIGHT + CURSOR_GAP * 2}
          rx={CAPSULE_CORNER + CURSOR_GAP}
          fill='none'
          strokeWidth='2'
          data-alive=''
          className='origin-center animate-[figure-ping_2.4s_ease-out_infinite] stroke-coral [transform-box:fill-box]'
        />
      )}
      <rect
        x={left}
        y={plan.y}
        width={width}
        height={HEIGHT}
        rx={CAPSULE_CORNER}
        strokeWidth='1.5'
        strokeDasharray={plan.state === 'blocked' ? BLOCKED_DASH : undefined}
        fill={isDone ? `url(#${fillId})` : undefined}
        className={cn(
          'stroke-cyan [filter:drop-shadow(0_4px_8px_color-mix(in_oklab,var(--color-night)_10%,transparent))]',
          !isDone && 'fill-surface',
        )}
      />
      {plan.state === 'started' && (
        <rect
          x={left}
          y={plan.y}
          width={width / 2}
          height={HEIGHT}
          clipPath={`url(#${clipId})`}
          fill={`url(#${fillId})`}
          opacity='0.7'
        />
      )}
      {plan.state === 'blocked' && <circle cx={left + width - 4} cy={plan.y + 4} r='5' className='fill-coral' />}
      {plan.isCursor && (
        <rect
          x={left - CURSOR_GAP}
          y={plan.y - CURSOR_GAP}
          width={width + CURSOR_GAP * 2}
          height={HEIGHT + CURSOR_GAP * 2}
          rx={CAPSULE_CORNER + CURSOR_GAP}
          fill='none'
          strokeWidth='2.25'
          className='stroke-coral'
        />
      )}
      <text
        x={plan.x}
        y={plan.y + BASELINE}
        textAnchor='middle'
        className={cn('font-code text-[14px] font-medium', isDone ? 'fill-night dark:fill-ink' : 'fill-ink')}
      >
        {plan.label}
      </text>
    </g>
  );
};

interface PlanTreeProps {
  plans: Plan[];
  delay?: number;
  steps?: number[];
}

export const PlanTree = ({ plans, delay = 0, steps }: PlanTreeProps) => {
  const byId = new Map(plans.map(plan => [plan.id, plan]));
  const edges = plans.flatMap(plan => {
    const parent = plan.parent ? byId.get(plan.parent) : undefined;
    return parent ? [{ id: plan.id, d: edgeOf(parent, plan) }] : [];
  });

  return (
    <Part steps={steps}>
      {edges.map((edge, index) => (
        <g key={edge.id}>
          <path
            d={edge.d}
            {...drawable}
            fill='none'
            strokeWidth='1.5'
            className={cn('stroke-ink/25', DRAW)}
            style={at(delay + EDGE_LEAD + index * STAGGER)}
          />
          <Comet
            d={edge.d}
            colour='var(--color-cyan)'
            width={1}
            periodMs={2400}
            delay={delay + 1600 + index * COMET_SPACING}
          />
        </g>
      ))}
      {plans.map((plan, index) => (
        <Capsule key={plan.id} plan={plan} delay={delay + index * STAGGER} />
      ))}
    </Part>
  );
};
