import { Actor } from '@/figure/agent/actor';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { User } from '@/figure/drawings/user';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import {
  ASSISTANT,
  type Box,
  type Row,
  USER_LABEL,
  agentSpot,
  childRow,
  routeThrough,
  rowBelow,
  rowIn,
  workSpot,
} from './parts';

const LABEL =
  'Every thought finds its place. Shop and move-abroad stand beside orchestration, which holds one-offs. The user throws in three thoughts: switch databases, renew my passport, and an idea for a booking app. Orchestration takes them one by one. The question about databases belongs to shop and becomes a plan there. The passport belongs to no project and becomes a one-off that is decided. The booking app is only an idea, so it becomes a one-off that is undecided.';

const SUMMARY = 'the user says what comes to mind, and orchestration finds the place for it';

const STEPS: FigureStep[] = [
  { text: 'two projects, and orchestration with its one-offs' },
  { text: 'the user throws in three thoughts' },
  { text: 'one belongs to a project, so it becomes a plan in that project', agent: ASSISTANT },
  { text: 'one belongs to no project, so it becomes a one-off', agent: ASSISTANT },
  { text: 'one is only an idea, so it becomes a one-off that is undecided', agent: ASSISTANT },
];

const PLACES_STEP = 1;
const THOUGHTS_STEP = 2;
const FIRST_SORTED_STEP = 3;

const THOUGHTS = ['switch databases?', 'renew my passport', 'an idea for a booking app'];

const FIRST_ROW = 54;

type Layout = {
  width: number;
  height: number;
  user: Point;
  thoughts: Box;
  shop: Box;
  move: Box;
  folder: Box;
  oneOffs: Row;
  pools: PoolSpot[];
};

const WIDE: Layout = {
  width: 940,
  height: 438,
  user: { x: 162, y: 48 },
  thoughts: { x: 8, y: 128, width: 308, height: 206 },
  shop: { x: 408, y: 16, width: 254, height: 158 },
  move: { x: 678, y: 16, width: 254, height: 158 },
  folder: { x: 408, y: 212, width: 524, height: 210 },
  oneOffs: { x: 430, y: 264, width: 480 },
  pools: [
    { at: { x: 670, y: 320 }, r: 270, colour: 'mint' },
    { at: { x: 160, y: 220 }, r: 220, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 882,
  user: { x: 180, y: 34 },
  thoughts: { x: 6, y: 106, width: 348, height: 206 },
  shop: { x: 6, y: 346, width: 348, height: 158 },
  move: { x: 6, y: 522, width: 348, height: 112 },
  folder: { x: 6, y: 660, width: 348, height: 206 },
  oneOffs: { x: 22, y: 712, width: 316 },
  pools: [
    { at: { x: 180, y: 740 }, r: 240, colour: 'mint' },
    { at: { x: 180, y: 180 }, r: 220, colour: 'cyan' },
  ],
};

const drawingOf = (layout: Layout) => {
  const { shop, move, folder, oneOffs, thoughts } = layout;
  const thoughtRow = (index: number): Row => rowBelow(rowIn(thoughts, FIRST_ROW), index);
  const sorted = [agentSpot(shop), workSpot(oneOffs), workSpot(oneOffs)];
  const homes = [
    { row: rowBelow(rowIn(shop, FIRST_ROW), 1), name: 'switch-databases.md' },
    { row: childRow(oneOffs, 1), name: 'renew-passport.md', note: 'decided' },
    { row: childRow(oneOffs, 2), name: 'booking-app.md', note: 'undecided' },
  ];
  const spots = sorted.flatMap((spot, index) => [workSpot(thoughtRow(index)), spot]);
  const start = { x: folder.x + folder.width - 32, y: folder.y + 56 };

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...shop} name='shop/' steps={[PLACES_STEP]} />
      <Place {...move} name='move-abroad/' delay={150} steps={[PLACES_STEP]} />
      {[shop, move].map((box, index) => (
        <FolderRow
          key={index}
          {...rowIn(box, FIRST_ROW)}
          name='_rusu/'
          owner='engine'
          delay={300 + index * 150}
          steps={[PLACES_STEP]}
        />
      ))}
      <FolderCard {...folder} name='orchestration/' delay={300} steps={[PLACES_STEP]} />
      <FolderRow {...oneOffs} name='one-offs/' owner='project' delay={500} steps={[PLACES_STEP]} />
      <Place {...thoughts} name='what comes to mind' steps={[THOUGHTS_STEP]} />
      <User {...layout.user} label={USER_LABEL} steps={[THOUGHTS_STEP]} />
      {THOUGHTS.map((thought, index) => (
        <Part key={thought} steps={[THOUGHTS_STEP]}>
          <StepGate
            from={FIRST_SORTED_STEP + index}
            otherwise={
              <FolderRow
                {...thoughtRow(index)}
                name={thought}
                owner='user'
                nameKind='thing'
                delay={300 + index * 350}
              />
            }
          >
            <FolderRow {...thoughtRow(index)} name={thought} owner='user' nameKind='thing' state='holds' />
          </StepGate>
        </Part>
      ))}
      {homes.map(({ row, name, note }, index) => (
        <FolderRow key={name} {...row} name={name} owner='project' note={note} steps={[FIRST_SORTED_STEP + index]} />
      ))}
      <Actor
        id={ASSISTANT}
        route={routeThrough({ x: start.x + 20, y: start.y - 40 }, [start, ...spots])}
        stepStops={[0, 0, 2, 4, 6]}
        rest='walk'
        restStop={6}
        names={[ASSISTANT]}
        delay={0}
      />
    </>
  );
};

export const EveryThoughtAPlace = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
