import type { ReactNode } from 'react';

import { Mark } from '@/figure/acts/flip';
import { TRAVEL_MS, Travel } from '@/figure/acts/travel';
import { CommandChip, chipWidth as commandWidth } from '@/figure/drawings/command-chip';
import { BEAD } from '@/figure/drawings/history';
import { PlanTree } from '@/figure/drawings/plan-tree';
import type { Point } from '@/figure/look/point';
import { type ExampleLeaf, exampleLabel } from '@/visual/pages/how-rusu-works/example';
import { type Box, chipBox, markOf, openPlan } from '@/visual/pages/how-rusu-works/parts';
import { CHIP_HEIGHT, WorkChip } from '@/visual/pages/how-rusu-works/work-group';

import { type Scene, capsuleOf } from './scene';

const STRIKE_ROOM = 10;
const FADED = 0.55;
const CARRY_LEAVES_MS = 240;
const CONFLICT_GAP = 5;
const GHOST_DASH = '5 5';
const PLAN_ABOVE_BEAD = 15;

export const BEAD_AFTER_MS = TRAVEL_MS + 150;

export const EditDot = ({ x, y }: Point) => (
  <g aria-hidden='true'>
    <circle
      cx={x}
      cy={y}
      r='9'
      fill='none'
      strokeWidth='1.5'
      data-alive=''
      className='origin-center animate-[figure-ping_2.2s_ease-out_infinite] stroke-coral [transform-box:fill-box]'
    />
    <circle cx={x} cy={y} r='5.5' className='fill-coral' />
  </g>
);

interface EditDotsProps {
  scene: Scene;
  leaf: ExampleLeaf;
}

export const EditDots = ({ scene, leaf }: EditDotsProps) => (
  <>
    <EditDot {...markOf(chipBox(scene.work.chips[leaf], exampleLabel(leaf)))} />
    <EditDot {...markOf(capsuleOf(scene, leaf))} />
  </>
);

interface CarryProps {
  from: Point;
  to: Point;
  delay?: number;
  children: ReactNode;
}

export const Carry = ({ from, to, delay = 0, children }: CarryProps) => (
  <Travel from={from} to={to} delay={delay}>
    <g data-act='' style={{ animation: `figure-gone ${CARRY_LEAVES_MS}ms ease-in ${delay + TRAVEL_MS + 120}ms both` }}>
      {children}
    </g>
  </Travel>
);

interface CarryWorkProps {
  scene: Scene;
  leaf: ExampleLeaf;
  bead: Point;
  delay?: number;
}

export const CarryWork = ({ scene, leaf, bead, delay = 0 }: CarryWorkProps) => {
  const name = exampleLabel(leaf);
  const chip = scene.work.chips[leaf];
  const landed = { x: bead.x - chipBox(chip, name).width / 2, y: bead.y - CHIP_HEIGHT / 2 };
  const planAt = scene.tree[leaf];
  const plan = openPlan(`${leaf}-carried`, name, { x: bead.x, y: bead.y - PLAN_ABOVE_BEAD });

  return (
    <>
      <Carry from={chip} to={landed} delay={delay}>
        <WorkChip {...landed} name={name} />
      </Carry>
      <Carry from={planAt} to={{ x: plan.x, y: plan.y }} delay={delay}>
        <PlanTree plans={[plan]} />
      </Carry>
    </>
  );
};

interface StruckCommandProps {
  at: Point;
  command: string;
}

export const StruckCommand = ({ at, command }: StruckCommandProps) => {
  const middle = at.y + 20;

  return (
    <g>
      <g opacity={FADED}>
        <CommandChip x={at.x} y={at.y} command={command} />
      </g>
      <line
        x1={at.x - STRIKE_ROOM / 2}
        y1={middle}
        x2={at.x + commandWidth(command) + STRIKE_ROOM / 2}
        y2={middle}
        strokeWidth='2.5'
        strokeLinecap='round'
        className='stroke-ink/70'
      />
    </g>
  );
};

export const ConflictRing = ({ box }: { box: Box }) => (
  <g
    data-act=''
    className='origin-center [transform-box:fill-box]'
    style={{ animation: 'figure-pop 600ms var(--ease-spring) both' }}
  >
    <rect
      x={box.x - CONFLICT_GAP}
      y={box.y - CONFLICT_GAP}
      width={box.width + CONFLICT_GAP * 2}
      height={box.height + CONFLICT_GAP * 2}
      rx={box.height / 2 + CONFLICT_GAP}
      fill='none'
      strokeWidth='1.8'
      strokeDasharray='4 5'
      className='stroke-coral'
    />
    <Mark {...markOf(box)} kind='stale' />
  </g>
);

export const GhostRail = ({ d }: { d: string }) => (
  <path
    d={d}
    fill='none'
    strokeWidth='2'
    strokeLinecap='round'
    strokeDasharray={GHOST_DASH}
    className='stroke-ink/30'
  />
);

export const StruckCommit = ({ x, y }: Point) => {
  const reach = BEAD * 0.9;

  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={BEAD}
        strokeWidth='1.6'
        strokeDasharray='4 4'
        className='fill-surface/40 stroke-ink/40'
      />
      <line
        x1={x - reach}
        y1={y + reach}
        x2={x + reach}
        y2={y - reach}
        strokeWidth='2'
        strokeLinecap='round'
        className='stroke-ink/55'
      />
    </g>
  );
};

const CROSS_ARM = 7;
const RETURN_END = 4.5;

interface StruckReturnProps {
  d: string;
  end: Point;
  cross: Point;
  delay?: number;
}

export const StruckReturn = ({ d, end, cross, delay = 0 }: StruckReturnProps) => (
  <g data-act='' style={{ animation: `figure-enter 700ms var(--ease-settle) ${delay}ms both` }}>
    <path
      d={d}
      fill='none'
      strokeWidth='2'
      strokeLinecap='round'
      strokeDasharray={GHOST_DASH}
      className='stroke-ink/40'
    />
    <circle cx={end.x} cy={end.y} r={RETURN_END} className='fill-ink/40' />
    <circle cx={cross.x} cy={cross.y} r={CROSS_ARM + 4} className='fill-surface' />
    <path
      d={`M ${cross.x - CROSS_ARM} ${cross.y - CROSS_ARM} L ${cross.x + CROSS_ARM} ${cross.y + CROSS_ARM} M ${cross.x - CROSS_ARM} ${cross.y + CROSS_ARM} L ${cross.x + CROSS_ARM} ${cross.y - CROSS_ARM}`}
      fill='none'
      strokeWidth='2.4'
      strokeLinecap='round'
      className='stroke-ink/70'
    />
  </g>
);

export const LostLink = ({ d }: { d: string }) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray='0.02 0.025'
    fill='none'
    strokeWidth='2.2'
    strokeLinecap='round'
    data-act=''
    className='stroke-coral'
    style={{ animation: 'figure-enter 700ms var(--ease-settle) 200ms both' }}
  />
);
