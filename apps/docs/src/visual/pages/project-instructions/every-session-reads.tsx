import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow, Track } from '@/figure/flow';
import { APPEAR, at } from '@/figure/motion';
import { OWNER_COLOUR } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { type Route, routeLine } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { SHEET_HEAD } from '@/figure/sheet-layout';
import type { FigureStep } from '@/figure/step-rail';

import { Chip, type ChipSpec, type PlacedChip, packChips, packedHeight } from './chip';

const LABEL =
  'AGENTS.md at the root of the repository tells every session to read two manuals at its start, in this order. First _rusu/PROJECT.md, the manual of this one project: what the project is and how to work in it. Then _rusu/docs/plans/INSTRUCTIONS.md, the manual of the plans, the same in every project: the plan tree, plans bound to code, drift, the git rules, and how a session starts and ends. At rest, each next session reads both again.';

const SUMMARY = 'every session reads PROJECT.md first, then the manual of the plans';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'began a session, and read AGENTS.md at the root' },
  { agent: 'a7f2', text: 'read PROJECT.md first, the manual of this project' },
  { agent: 'a7f2', text: 'read INSTRUCTIONS.md next, the same in every project' },
];

const STEP_STOPS = [0, 1, 2];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa', '0e8c', 'd36a'];

const ENTRIES = [
  { label: 'The project:', path: '_rusu/PROJECT.md' },
  { label: 'How to work in it:', path: '_rusu/docs/plans/INSTRUCTIONS.md' },
];

const PROJECT_CHIPS: ChipSpec[] = [
  { name: 'what it is' },
  { name: 'its own sections' },
  { name: 'Checks', kind: 'heading' },
  { name: 'Conventions', kind: 'heading' },
];

const ENGINE_CHIPS: ChipSpec[] = [
  { name: 'the plan tree' },
  { name: 'the git rules' },
  { name: 'plans bound to code' },
  { name: 'drift' },
  { name: 'how a session starts and ends' },
];

const ENTRY_HEIGHT = 54;
const ENTRY_GAP = 8;
const ENTRY_INSET = 14;
const ENTRY_TEXT = 26;
const ENTRIES_TOP = 40;
const AGENTS_FOOT = 16;
const CHIPS_TOP = 12;
const CHIPS_INSET = 18;
const MANUAL_FOOT = 18;

type Box = { x: number; y: number; width: number; height: number };

type Manual = Box & { chips: PlacedChip[] };

type Join = { from: Point; to: Point; via: Point };

type Layout = {
  width: number;
  height: number;
  agents: Box;
  project: Manual;
  engine: Manual;
  joins: [Join, Join];
  route: Route;
  stopTags: ['left' | 'right' | 'above' | 'below', 'left' | 'right' | 'above' | 'below'];
  notes: [string | undefined, string | undefined];
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength?: number }>;
};

const AGENTS_HEIGHT = ENTRIES_TOP + SHEET_HEAD + ENTRY_HEIGHT * 2 + ENTRY_GAP + AGENTS_FOOT;

const entryBox = (agents: Box, order: number): Box => ({
  x: agents.x + ENTRY_INSET,
  y: agents.y + SHEET_HEAD + ENTRIES_TOP + order * (ENTRY_HEIGHT + ENTRY_GAP),
  width: agents.width - ENTRY_INSET * 2,
  height: ENTRY_HEIGHT,
});

const manualAt = (x: number, y: number, width: number, chips: ChipSpec[]): Manual => {
  const origin = { x: x + CHIPS_INSET, y: y + SHEET_HEAD + CHIPS_TOP };
  const placed = packChips(chips, origin, width - CHIPS_INSET * 2);
  return {
    x,
    y,
    width,
    height: SHEET_HEAD + CHIPS_TOP + packedHeight(placed, origin) + MANUAL_FOOT,
    chips: placed,
  };
};

const chipsBox = (manual: Manual): Box => {
  const top = manual.y + SHEET_HEAD + CHIPS_TOP;
  return {
    x: manual.x + CHIPS_INSET - 4,
    y: top - 4,
    width: manual.width - CHIPS_INSET * 2 + 8,
    height: manual.y + manual.height - MANUAL_FOOT - top + 8,
  };
};

const wideLayout = (): Layout => {
  const agents = { x: 40, y: 124, width: 330, height: AGENTS_HEIGHT };
  const project = manualAt(430, 34, 480, PROJECT_CHIPS);
  const engine = manualAt(430, project.y + project.height + 34, 480, ENGINE_CHIPS);
  const first = entryBox(agents, 0);
  const second = entryBox(agents, 1);
  const projectDoor = { x: project.x, y: project.y + 25 };
  const engineDoor = { x: engine.x, y: engine.y + 25 };
  return {
    width: 940,
    height: 480,
    agents,
    project,
    engine,
    joins: [
      {
        from: { x: first.x + first.width, y: first.y + first.height / 2 },
        to: projectDoor,
        via: { x: 396, y: projectDoor.y + 4 },
      },
      {
        from: { x: second.x + second.width, y: second.y + second.height / 2 },
        to: engineDoor,
        via: { x: 400, y: engineDoor.y + 6 },
      },
    ],
    route: {
      from: { x: 205, y: -40 },
      legs: [
        { to: { x: 205, y: agents.y - 20 }, via: { x: 196, y: 40 } },
        { to: projectDoor, via: { x: 320, y: 40 } },
        { to: engineDoor, via: { x: 388, y: (projectDoor.y + engineDoor.y) / 2 } },
      ],
      exit: { x: 990, y: 520 },
      exitVia: { x: 420, y: 520 },
    },
    stopTags: ['left', 'left'],
    notes: ['this project', 'every project'],
    pools: [
      { at: { x: 400, y: 260 }, r: 300, colour: 'mint' },
      { at: { x: 680, y: 110 }, r: 230, colour: 'cyan', strength: 0.75 },
      { at: { x: 680, y: 340 }, r: 230, colour: 'blue', strength: 0.5 },
    ],
  };
};

const tallLayout = (): Layout => {
  const agents = { x: 16, y: 46, width: 328, height: AGENTS_HEIGHT };
  const project = manualAt(24, agents.y + agents.height + 42, 312, PROJECT_CHIPS);
  const engine = manualAt(24, project.y + project.height + 40, 312, ENGINE_CHIPS);
  const first = entryBox(agents, 0);
  const second = entryBox(agents, 1);
  const projectDoor = { x: project.x + project.width - 34, y: project.y };
  const engineDoor = { x: engine.x + 34, y: engine.y };
  return {
    width: 360,
    height: engine.y + engine.height + 30,
    agents,
    project,
    engine,
    joins: [
      {
        from: { x: first.x + first.width, y: first.y + first.height / 2 },
        to: projectDoor,
        via: { x: 372, y: (first.y + projectDoor.y) / 2 + 20 },
      },
      {
        from: { x: second.x, y: second.y + second.height / 2 },
        to: engineDoor,
        via: { x: -14, y: (second.y + engineDoor.y) / 2 + 30 },
      },
    ],
    route: {
      from: { x: 180, y: -40 },
      legs: [
        { to: { x: 180, y: agents.y - 20 }, via: { x: 176, y: 0 } },
        { to: projectDoor, via: { x: 372, y: agents.y + agents.height / 2 } },
        { to: engineDoor, via: { x: 200, y: (project.y + project.height + engineDoor.y) / 2 + 6 } },
      ],
      exit: { x: 180, y: engine.y + engine.height + 90 },
      exitVia: { x: -10, y: engine.y + engine.height / 2 },
    },
    stopTags: ['right', 'above'],
    notes: [undefined, undefined],
    pools: [
      { at: { x: 180, y: 160 }, r: 220, colour: 'mint' },
      { at: { x: 180, y: project.y + 70 }, r: 190, colour: 'cyan', strength: 0.75 },
      { at: { x: 180, y: engine.y + 90 }, r: 200, colour: 'blue', strength: 0.5 },
    ],
  };
};

const WIDE = wideLayout();

const TALL = tallLayout();

interface EntryProps {
  box: Box;
  label: string;
  path: string;
  delay: number;
}

const Entry = ({ box, label, path, delay }: EntryProps) => {
  const markY = box.y + 17;
  return (
    <g className={APPEAR} style={at(delay)}>
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        rx='12'
        className='fill-ink/[0.035] dark:fill-ink/[0.06]'
      />
      <path
        d={`M ${box.x + 9} ${markY} h 9 m -3.5 -3.5 l 3.5 3.5 l -3.5 3.5`}
        fill='none'
        stroke={OWNER_COLOUR.engine}
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <FigureText x={box.x + ENTRY_TEXT} y={box.y + 22} kind='note'>
        {label}
      </FigureText>
      <FigureText x={box.x + ENTRY_TEXT} y={box.y + 43} kind='path' className='fill-ink'>
        {path}
      </FigureText>
    </g>
  );
};

interface ManualChipsProps {
  manual: Manual;
  owner: 'project' | 'engine';
  delay: number;
}

const ManualChips = ({ manual, owner, delay }: ManualChipsProps) => (
  <>
    {manual.chips.map((chip, order) => (
      <Chip key={chip.name} chip={chip} owner={owner} delay={delay + order * 110} />
    ))}
  </>
);

const drawingOf = (layout: Layout) => {
  const { agents, project, engine, joins } = layout;
  const route: Route = {
    ...layout.route,
    legs: layout.route.legs.map((leg, stop) => (stop === 0 ? leg : { ...leg, tag: layout.stopTags[stop - 1] })),
  };
  const entries = ENTRIES.map((_, order) => entryBox(agents, order));
  const entriesBox = {
    x: entries[0]!.x - 4,
    y: entries[0]!.y - 4,
    width: entries[0]!.width + 8,
    height: ENTRY_HEIGHT * 2 + ENTRY_GAP + 8,
  };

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
      <Track d={routeLine(route)} owner='agent' comets={2} periodMs={8000} isDashed delay={500} />
      <Sheet hasGlow {...agents} name='AGENTS.md' owner='engine' note='at the root' delay={100} steps={[1]}>
        <FigureText x={agents.x + ENTRY_INSET + 4} y={agents.y + SHEET_HEAD + 26} kind='note' delay={250}>
          read these at the start of every session
        </FigureText>
        {ENTRIES.map((entry, order) => (
          <Entry key={entry.path} box={entries[order]!} {...entry} delay={350 + order * 140} />
        ))}
      </Sheet>
      <Part steps={[2]}>
        <Flow {...joins[0]} owner='project' delay={200} />
        <Sheet hasGlow {...project} name='PROJECT.md' owner='project' note={layout.notes[0]} delay={500}>
          <ManualChips manual={project} owner='project' delay={700} />
        </Sheet>
      </Part>
      <Part steps={[3]}>
        <Flow {...joins[1]} owner='engine' phase={700} delay={200} />
        <Sheet hasGlow {...engine} name='INSTRUCTIONS.md' owner='engine' note={layout.notes[1]} delay={500}>
          <ManualChips manual={engine} owner='engine' delay={700} />
        </Sheet>
      </Part>
      <OnArrival actor='agent' stop={0}>
        <ReadSweep {...entriesBox} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <Ping x={entries[0]!.x + 13} y={entries[0]!.y + 17} r={14} />
        <ReadSweep {...chipsBox(project)} />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <Ping x={entries[1]!.x + 13} y={entries[1]!.y + 17} r={14} />
        <ReadSweep {...chipsBox(engine)} />
      </OnArrival>
      <Actor id='agent' route={route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const EverySessionReads = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
