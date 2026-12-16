import { Actor } from '@/figure/agent/actor';
import { FolderRow } from '@/figure/drawings/folder-row';
import { Place } from '@/figure/drawings/place';
import { type PoolSpot, Pools } from '@/figure/drawings/pool';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { StepGate } from '@/figure/player/step-gate';
import {
  type Box,
  routeInto,
  rowBelow,
  rowIn,
  stopsFrom,
} from '@/visual/pages/thoughts-in-progress/orchestration/parts';

import { SavingsBoard } from './savings-board';

const LABEL =
  'Everything at a glance. The dashboard shows two projects, each with a short status: the shop has its products in, and for move-abroad the visa is in. Under each status stands what happened last, the newest day on top. Beside them stands a board the user asked for, with the savings for the move growing month by month. Then an agent adds a new day to the shop. The entry comes on top, the oldest one leaves the view, and the status now says that the shop opens in May.';

const SUMMARY = 'a short status for each project, what happened last, and any board you ask for';

const WRITER = 'd07b';

const STEPS: FigureStep[] = [
  { text: 'every project has a short status' },
  { text: 'under it stands what happened last' },
  { text: 'a board shows anything else you ask for' },
  { text: 'adds a new day, and the status follows', agent: WRITER },
];

const STATUS_STEP = 1;
const ENTRIES_STEP = 2;
const BOARD_STEP = 3;
const NEW_DAY_STEP = 4;

const STATUS_DROP = 62;
const ENTRIES_DROP = 84;

type Entry = { day: string; text: string };

type Stand = { status: string; entries: Entry[] };

type Project = { name: string; stand: Stand; next?: Stand };

const SHOP_DAYS: Entry[] = [
  { day: 'Thu', text: 'prices set' },
  { day: 'Wed', text: 'new checkout' },
];

const PROJECTS: Project[] = [
  {
    name: 'shop/',
    stand: { status: 'products are in', entries: [...SHOP_DAYS, { day: 'Tue', text: 'photos added' }] },
    next: { status: 'opens in May', entries: [{ day: 'Fri', text: 'export fixed' }, ...SHOP_DAYS] },
  },
  {
    name: 'move-abroad/',
    stand: {
      status: 'visa is in',
      entries: [
        { day: 'Thu', text: 'visa arrived' },
        { day: 'Mon', text: 'areas compared' },
        { day: 'Sun', text: 'papers sent' },
      ],
    },
  },
];

type Layout = {
  width: number;
  height: number;
  dashboard: Box;
  projects: Box[];
  board: Box;
  pools: PoolSpot[];
};

const PANEL_HEIGHT = 238;

const WIDE: Layout = {
  width: 940,
  height: 342,
  dashboard: { x: 8, y: 16, width: 924, height: 310 },
  projects: [28, 324].map(x => ({ x, y: 68, width: 280, height: PANEL_HEIGHT })),
  board: { x: 620, y: 68, width: 292, height: PANEL_HEIGHT },
  pools: [
    { at: { x: 300, y: 150 }, r: 280, colour: 'mint' },
    { at: { x: 760, y: 230 }, r: 240, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 846,
  dashboard: { x: 6, y: 16, width: 348, height: 814 },
  projects: [66, 320].map(y => ({ x: 20, y, width: 320, height: PANEL_HEIGHT })),
  board: { x: 20, y: 574, width: 320, height: PANEL_HEIGHT },
  pools: [
    { at: { x: 180, y: 220 }, r: 250, colour: 'mint' },
    { at: { x: 180, y: 700 }, r: 250, colour: 'cyan' },
  ],
};

interface StandDrawingProps {
  project: Project;
  box: Box;
  order: number;
}

const StandDrawing = ({ project, box, order }: StandDrawingProps) => {
  const { stand, next } = project;
  const statusOf = ({ status }: Stand) => (
    <FigureText x={box.x + 24} y={box.y + STATUS_DROP} kind='name' delay={300 + order * 160}>
      {status}
    </FigureText>
  );
  const entriesOf = ({ entries }: Stand) =>
    entries.map(({ day, text }, index) => (
      <FolderRow
        key={day}
        {...rowBelow(rowIn(box, ENTRIES_DROP), index)}
        name={text}
        note={day}
        owner='project'
        nameKind='thing'
        delay={order * 160 + index * 130}
        steps={[ENTRIES_STEP, NEW_DAY_STEP]}
      />
    ));

  return (
    <>
      <Place {...box} name={project.name} delay={order * 160} steps={[STATUS_STEP]} />
      {next ? (
        <StepGate
          from={NEW_DAY_STEP}
          otherwise={
            <>
              {statusOf(stand)}
              {entriesOf(stand)}
            </>
          }
        >
          {statusOf(next)}
          {entriesOf(next)}
        </StepGate>
      ) : (
        <>
          {statusOf(stand)}
          {entriesOf(stand)}
        </>
      )}
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const placed = PROJECTS.flatMap((project, order) => {
    const box = layout.projects[order];
    return box ? [{ project, box, order }] : [];
  });
  const [shop] = layout.projects;

  return (
    <>
      <Pools pools={layout.pools} />
      <Place {...layout.dashboard} name='dashboard' steps={[STATUS_STEP]} />
      {placed.map(({ project, box, order }) => (
        <StandDrawing key={project.name} project={project} box={box} order={order} />
      ))}
      <SavingsBoard box={layout.board} steps={[BOARD_STEP]} />
      {shop && (
        <Actor
          id={WRITER}
          route={routeInto(shop)}
          stepStops={stopsFrom(STEPS.length, NEW_DAY_STEP)}
          rest='stay'
          restStop={0}
          names={[WRITER]}
          delay={0}
        />
      )}
    </>
  );
};

export const AtAGlance = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
