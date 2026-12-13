import { useId } from 'react';

import { cn } from '@rusu/ui/class-names';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Call } from '@/figure/call';
import { SoftShadow } from '@/figure/depth';
import { Ping, PopCheck, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Track } from '@/figure/flow';
import { APPEAR, DRAW, FADE, at, drawable } from '@/figure/motion';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Route, routeLine } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';

import { WorldObject } from './world-object';

const LABEL =
  'Two ways to write a manual, side by side. On the left, a path of steps: read the upload handler, add the size check, run the tests. Agent c2d7 follows it, and meets a folder upload that stops halfway. The path has no step for that case, so it ends there. On the right, a manual drawn as a box. Its rules are the walls, with a door where the reader comes in. Inside is the world: the objects upload, trash and search, each with its state, and what always holds, that a file in the trash never appears in search. Agent a7f2 arrives cold through the door, reads the world, moves freely up to the walls, and meets the same case. It reasons from what holds and handles the case inside the walls.';

const SUMMARY = 'a path ends at the first case nobody foresaw; a world with walls does not';

const STEPS: FigureStep[] = [
  { agent: 'c2d7', text: 'followed a path of steps: read, add, run' },
  { agent: 'c2d7', text: 'met a folder upload that stops halfway; the path has no step for it' },
  { agent: 'a7f2', text: 'arrived cold, holding a manual that describes a world' },
  { agent: 'a7f2', text: 'read what exists in the world and what always holds' },
  { agent: 'a7f2', text: 'moved freely, as far as the walls allow' },
  { agent: 'a7f2', text: 'met the same case, and reasoned from what holds' },
];

const PATH_STOPS = [2, 3, 3, 3, 3, 3];

const WORLD_STOPS = [ABSENT, ABSENT, 0, 1, 2, 3];

const PATH_STEPS = ['read the upload handler', 'add the size check', 'run the tests'];

const WALL_BAND = 16;

type Box = { x: number; y: number; width: number; height: number; corner: number };

type Door = { from: number; to: number };

type Rows = { at: Point; rows: string[]; anchor: 'start' | 'middle' };

type Layout = {
  width: number;
  height: number;
  pathCaps: Point;
  path: { x: number; top: number; pitch: number; end: number };
  pathCase: Point;
  pathCaseNote: Rows;
  box: Box;
  door: Door;
  wallsCaps: Point;
  worldCaps: Point;
  objects: Array<{ name: string; state: string; at: Point }>;
  holds: { x: number; y: number; width: number; rows: string[] };
  world: { x: number; y: number; width: number; height: number };
  case: Point;
  caseNote: Rows;
  pathRoute: Route;
  worldRoute: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const wallPath = ({ x, y, width, height, corner }: Box, door: Door): string => {
  const right = x + width;
  const bottom = y + height;
  return [
    `M ${door.to} ${bottom}`,
    `H ${right - corner}`,
    `Q ${right} ${bottom} ${right} ${bottom - corner}`,
    `V ${y + corner}`,
    `Q ${right} ${y} ${right - corner} ${y}`,
    `H ${x + corner}`,
    `Q ${x} ${y} ${x} ${y + corner}`,
    `V ${bottom - corner}`,
    `Q ${x} ${bottom} ${x + corner} ${bottom}`,
    `H ${door.from}`,
  ].join(' ');
};

interface WallsProps {
  box: Box;
  door: Door;
}

const Walls = ({ box, door }: WallsProps) => {
  const shadowId = useId();
  const floorId = useId();
  const d = wallPath(box, door);
  const bottom = box.y + box.height;

  return (
    <Part steps={[3]}>
      <defs>
        <SoftShadow id={shadowId} lift={18} blur={22} />
        <linearGradient id={floorId} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='var(--color-surface)' stopOpacity='0.85' />
          <stop offset='1' stopColor='var(--color-surface)' stopOpacity='0.4' />
        </linearGradient>
      </defs>
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        rx={box.corner}
        fill={`url(#${floorId})`}
        filter={`url(#${shadowId})`}
        className={FADE}
        style={at(100)}
      />
      <path
        d={d}
        fill='none'
        strokeWidth={WALL_BAND}
        strokeLinecap='round'
        className='stroke-ink/8 dark:stroke-ink/12'
      />
      <path
        d={d}
        {...drawable}
        fill='none'
        strokeWidth='3'
        strokeLinecap='round'
        className={cn('stroke-ink/55 duration-[1800ms]', DRAW)}
        style={at(200)}
      />
      {[door.from, door.to].map(postX => (
        <circle
          key={postX}
          cx={postX}
          cy={bottom}
          r='6'
          strokeWidth='2.5'
          className={cn('fill-surface stroke-ink/55', FADE)}
          style={at(900)}
        />
      ))}
    </Part>
  );
};

interface PathOfStepsProps {
  path: Layout['path'];
}

const PathOfSteps = ({ path }: PathOfStepsProps) => {
  const lastY = path.top + (PATH_STEPS.length - 1) * path.pitch;
  const d = `M ${path.x} ${path.top - path.pitch / 2} V ${lastY}`;

  return (
    <Part steps={[1]}>
      <path
        d={d}
        {...drawable}
        fill='none'
        strokeWidth='2.5'
        strokeLinecap='round'
        className={cn('stroke-ink/40', DRAW)}
        style={at(100)}
      />
      <path
        d={`M ${path.x - 14} ${path.end} H ${path.x + 14}`}
        fill='none'
        strokeWidth='4'
        strokeLinecap='round'
        className={cn('stroke-ink/60', FADE)}
        style={at(900)}
      />
      {PATH_STEPS.map((text, index) => {
        const y = path.top + index * path.pitch;
        return (
          <g key={text} className={APPEAR} style={at(250 + index * 160)}>
            <circle cx={path.x} cy={y} r='12' strokeWidth='2' className='fill-surface stroke-ink/55' />
            <text x={path.x} y={y + 4.5} textAnchor='middle' className='fill-ink font-code text-[13.5px] font-semibold'>
              {index + 1}
            </text>
            <text x={path.x + 24} y={y + 5} className='fill-ink font-text text-[15px] font-semibold'>
              {text}
            </text>
          </g>
        );
      })}
      <line
        x1={path.x}
        x2={path.x}
        y1={lastY + 14}
        y2={path.end - 2}
        strokeWidth='2.5'
        strokeDasharray='1 6'
        strokeLinecap='round'
        className={cn('stroke-ink/25', FADE)}
        style={at(700)}
      />
    </Part>
  );
};

interface NoteRowsProps {
  note: Rows;
  delay: number;
}

const NoteRows = ({ note, delay }: NoteRowsProps) => (
  <>
    {note.rows.map((row, index) => (
      <FigureText key={row} x={note.at.x} y={note.at.y + index * 20} kind='note' anchor={note.anchor} delay={delay}>
        {row}
      </FigureText>
    ))}
  </>
);

const WIDE: Layout = {
  width: 940,
  height: 480,
  pathCaps: { x: 24, y: 24 },
  path: { x: 52, top: 96, pitch: 70, end: 322 },
  pathCase: { x: 52, y: 380 },
  pathCaseNote: {
    at: { x: 76, y: 376 },
    rows: ['a folder upload that stops', 'halfway: no step for it'],
    anchor: 'start',
  },
  box: { x: 330, y: 38, width: 586, height: 412, corner: 36 },
  door: { from: 430, to: 506 },
  wallsCaps: { x: 330, y: 24 },
  worldCaps: { x: 366, y: 88 },
  objects: [
    { name: 'upload', state: 'checked for size', at: { x: 450, y: 142 } },
    { name: 'trash', state: 'kept until it expires', at: { x: 626, y: 142 } },
    { name: 'search', state: 'finds stored files', at: { x: 804, y: 142 } },
  ],
  holds: { x: 386, y: 222, width: 476, rows: ['a file in the trash never appears in search'] },
  world: { x: 352, y: 104, width: 542, height: 174 },
  case: { x: 740, y: 400 },
  caseNote: { at: { x: 740, y: 368 }, rows: ['a folder upload that stops halfway'], anchor: 'middle' },
  pathRoute: {
    from: { x: 52, y: -40 },
    legs: [
      { to: { x: 52, y: 96 }, via: { x: 52, y: 30 }, tag: 'left' },
      { to: { x: 52, y: 166 }, via: { x: 40, y: 131 }, tag: 'left' },
      { to: { x: 52, y: 236 }, via: { x: 64, y: 201 }, tag: 'left' },
      { to: { x: 52, y: 322 }, via: { x: 40, y: 279 }, tag: 'left' },
    ],
    exit: { x: -50, y: 322 },
    exitVia: { x: 10, y: 330 },
  },
  worldRoute: {
    from: { x: 468, y: 530 },
    legs: [
      { to: { x: 468, y: 404 }, via: { x: 468, y: 470 } },
      { to: { x: 420, y: 318 }, via: { x: 410, y: 370 } },
      { to: { x: 862, y: 320 }, via: { x: 650, y: 270 } },
      { to: { x: 740, y: 400 }, via: { x: 870, y: 420 } },
    ],
    exit: { x: 468, y: 530 },
    exitVia: { x: 440, y: 380 },
  },
  pools: [
    { at: { x: 640, y: 250 }, r: 300, colour: 'mint', strength: 1 },
    { at: { x: 130, y: 220 }, r: 220, colour: 'cyan', strength: 0.45 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 760,
  pathCaps: { x: 16, y: 26 },
  path: { x: 56, top: 70, pitch: 42, end: 186 },
  pathCase: { x: 56, y: 230 },
  pathCaseNote: {
    at: { x: 80, y: 226 },
    rows: ['a folder upload that stops', 'halfway: no step for it'],
    anchor: 'start',
  },
  box: { x: 16, y: 300, width: 328, height: 440, corner: 32 },
  door: { from: 140, to: 220 },
  wallsCaps: { x: 16, y: 286 },
  worldCaps: { x: 44, y: 344 },
  objects: [
    { name: 'upload', state: 'checked for size', at: { x: 104, y: 384 } },
    { name: 'trash', state: 'kept until it expires', at: { x: 258, y: 384 } },
    { name: 'search', state: 'finds stored files', at: { x: 180, y: 462 } },
  ],
  holds: { x: 42, y: 536, width: 276, rows: ['a file in the trash', 'never appears in search'] },
  world: { x: 34, y: 356, width: 292, height: 250 },
  case: { x: 244, y: 700 },
  caseNote: { at: { x: 244, y: 650 }, rows: ['a folder upload', 'that stops halfway'], anchor: 'middle' },
  pathRoute: {
    from: { x: 56, y: -40 },
    legs: [
      { to: { x: 56, y: 70 }, via: { x: 56, y: 10 }, tag: 'left' },
      { to: { x: 56, y: 112 }, via: { x: 46, y: 91 }, tag: 'left' },
      { to: { x: 56, y: 154 }, via: { x: 66, y: 133 }, tag: 'left' },
      { to: { x: 56, y: 186 }, via: { x: 50, y: 170 }, tag: 'left' },
    ],
    exit: { x: -50, y: 186 },
    exitVia: { x: 10, y: 196 },
  },
  worldRoute: {
    from: { x: 180, y: 820 },
    legs: [
      { to: { x: 180, y: 708 }, via: { x: 180, y: 770 } },
      { to: { x: 60, y: 640 }, via: { x: 70, y: 700 } },
      { to: { x: 316, y: 610 }, via: { x: 190, y: 600 }, tag: 'left' },
      { to: { x: 244, y: 700 }, via: { x: 330, y: 700 } },
    ],
    exit: { x: 180, y: 820 },
    exitVia: { x: 190, y: 740 },
  },
  pools: [
    { at: { x: 180, y: 520 }, r: 300, colour: 'mint', strength: 1 },
    { at: { x: 120, y: 130 }, r: 170, colour: 'cyan', strength: 0.45 },
  ],
};

const drawingOf = (layout: Layout) => {
  const { holds, world } = layout;
  const holdsHeight = 30 + holds.rows.length * 20;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={pool.colour}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <Part steps={[1]}>
        <FigureText x={layout.pathCaps.x} y={layout.pathCaps.y} kind='caps' className='fill-ink/60' delay={100}>
          a path of steps
        </FigureText>
      </Part>
      <PathOfSteps path={layout.path} />
      <Part steps={[2]}>
        <Call x={layout.pathCase.x} y={layout.pathCase.y} delay={300} />
        <NoteRows note={layout.pathCaseNote} delay={450} />
      </Part>
      <Walls box={layout.box} door={layout.door} />
      <Part steps={[3]}>
        <FigureText x={layout.wallsCaps.x} y={layout.wallsCaps.y} kind='caps' className='fill-ink/60' delay={300}>
          the rules are the walls
        </FigureText>
      </Part>
      <Part steps={[4]}>
        <FigureText x={layout.worldCaps.x} y={layout.worldCaps.y} kind='caps' className='fill-ink/60' delay={300}>
          the world
        </FigureText>
        {layout.objects.map((object, order) => (
          <WorldObject
            key={object.name}
            x={object.at.x}
            y={object.at.y}
            name={object.name}
            state={object.state}
            delay={350 + order * 110}
          />
        ))}
        <rect
          x={holds.x}
          y={holds.y}
          width={holds.width}
          height={holdsHeight}
          rx={holdsHeight / 2}
          strokeWidth='1.5'
          strokeDasharray='6 5'
          className={cn('fill-cyan/10 stroke-cyan/70', FADE)}
          style={at(700)}
        />
        <FigureText x={holds.x + 24} y={holds.y - 10} kind='note' delay={700}>
          what always holds
        </FigureText>
        {holds.rows.map((row, index) => (
          <FigureText
            key={row}
            x={holds.x + holds.width / 2}
            y={holds.y + 25 + index * 20}
            kind='name'
            anchor='middle'
            delay={750}
          >
            {row}
          </FigureText>
        ))}
      </Part>
      <Part steps={[6]}>
        <Call x={layout.case.x} y={layout.case.y} delay={200} />
        <NoteRows note={layout.caseNote} delay={300} />
      </Part>
      <OnArrival actor='follower' stop={3}>
        <Ping x={layout.path.x} y={layout.path.end} r={18} delay={100} />
      </OnArrival>
      <OnArrival actor='reader' stop={1}>
        <ReadSweep x={world.x} y={world.y} width={world.width} height={world.height} />
      </OnArrival>
      <OnArrival actor='reader' stop={3}>
        <PopCheck x={layout.case.x + 38} y={layout.case.y} delay={300} />
      </OnArrival>
      <Track
        d={routeLine(layout.worldRoute)}
        owner='agent'
        comets={2}
        periodMs={10000}
        isDashed
        delay={900}
        steps={[3]}
      />
      <Actor id='follower' route={layout.pathRoute} stepStops={PATH_STOPS} names={['c2d7']} tag='left' />
      <Actor id='reader' route={layout.worldRoute} stepStops={WORLD_STOPS} names={['a7f2']} />
    </>
  );
};

export const ManualIsABox = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
