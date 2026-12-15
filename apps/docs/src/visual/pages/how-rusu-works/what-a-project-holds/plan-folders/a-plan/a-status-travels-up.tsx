import type { ReactNode } from 'react';

import { Flip } from '@/figure/acts/flip';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Flash, Ping } from '@/figure/drawings/effects';
import { FolderCard } from '@/figure/drawings/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/drawings/folder-row';
import { PlanTree } from '@/figure/drawings/plan-tree';
import { Sheet } from '@/figure/drawings/sheet';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';
import { Added } from '@/visual/pages/how-rusu-works/added';
import type { ExamplePlanId } from '@/visual/pages/how-rusu-works/example';
import type { Box } from '@/visual/pages/how-rusu-works/parts';

import { MARKED, type Scene, SceneBase, TREE_ORDER, capsuleOf, middleOf, sceneOf, treeOf } from './scene';

const LABEL =
  'A status travels up the tree. It starts from the plan folders, a tree of plans beside the project, each plan in the colour of its marker: refunds is in progress, and so are payments and the root. payments/ stands open beside the tree, its README listing refunds.md as in progress. An agent finishes refunds and marks it done in the README, and refunds fills in the tree. Payments has no open child left, so the agent marks it done too. The root stays in progress, because account is not done yet, and the walk up stops there. A second agent reads from the root and goes down only into what is still open: the website, then account. Agent after agent carries a marker up the same way.';

const SUMMARY = 'a marker travels up the tree, until it reaches a plan whose own status does not change';

const STEPS: FigureStep[] = [
  { text: 'refunds is in progress, so payments and the root are too' },
  { agent: 'a7f2', text: 'finished refunds, and marked it done in the README of payments' },
  { agent: 'a7f2', text: 'payments has no open child left, so it is done too' },
  { agent: 'a7f2', text: 'the root stays in progress, because account is not done yet' },
  { agent: '3c9e', text: 'reads from the root down only into what is still open' },
];

const REFUNDS_STEP = 2;
const PAYMENTS_STEP = 3;
const READ_STEP = 5;

const ALL_STEPS = STEPS.map((_, index) => index + 1);

const KEEPER = 'keeper';
const KEEPER_NAMES = ['a7f2', 'e41b', 'c2d7'];
const README_STOP = 0;
const PAYMENTS_STOP = 1;
const ROOT_STOP = 2;
const KEEPER_STOPS = [ABSENT, README_STOP, PAYMENTS_STOP, ROOT_STOP, ROOT_STOP];

const READER = 'reader';
const READER_NAMES = ['3c9e', '9b05', 'f6a1'];
const READ_PATH: ExamplePlanId[] = ['root', 'website', 'account'];
const READER_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, READ_PATH.length - 1];
const READER_DELAY = 1600;

const PLANS_DROP = 80;
const ENTRY_DROP = 106;
const SECTION_INSET = 26;
const ENTRY_INSET = 40;
const MARKER_SIZE = 14;
const MARKER_WIDTH = 26;
const OUTLINE_WITH_NOTE = 226;
const NOTE_INSET = 18;
const NOTE_DROP = 214;
const READ_NOTE = 'goes down only into what is open';

type Layout = {
  width: number;
  height: number;
  scene: Scene;
  folder: Box;
  sheet: Box;
  memory: Box;
  child: Box;
  keeper: Route;
  reader: Route;
};

const rowAt = (x: number, y: number, width: number): Box => ({ x, y, width, height: ROW_HEIGHT });

const WIDE_SCENE = sceneOf('wide', { x: 14, y: 40 }, { x: 640, y: 46 }, OUTLINE_WITH_NOTE);

const WIDE: Layout = {
  width: 940,
  height: 286,
  scene: WIDE_SCENE,
  folder: { x: 350, y: 14, width: 276, height: 234 },
  sheet: { x: 364, y: 60, width: 248, height: 122 },
  memory: rowAt(364, 192, 120),
  child: rowAt(492, 192, 120),
  keeper: {
    from: { x: 338, y: -40 },
    legs: [
      { to: { x: 338, y: 166 }, via: { x: 342, y: 60 }, tag: 'below' },
      { to: { x: 328, y: 137 }, via: { x: 346, y: 150 }, tag: 'above' },
      { to: { x: 226, y: 77 }, via: { x: 290, y: 90 }, tag: 'right' },
    ],
    exit: { x: 300, y: -40 },
    exitVia: { x: 250, y: 20 },
  },
  reader: {
    from: { x: 60, y: -40 },
    legs: [
      { to: { x: 118, y: 77 }, via: { x: 90, y: 30 }, tag: 'left' },
      { to: { x: 60, y: 137 }, via: { x: 80, y: 100 }, tag: 'left' },
      { to: { x: 170, y: 228 }, via: { x: 110, y: 232 }, tag: 'left' },
    ],
    exit: { x: 170, y: 320 },
  },
};

const TALL_SCENE = sceneOf('tall', { x: 6, y: 18 }, { x: 6, y: 520 }, OUTLINE_WITH_NOTE);

const TALL: Layout = {
  width: 360,
  height: 692,
  scene: TALL_SCENE,
  folder: { x: 6, y: 266, width: 348, height: 236 },
  sheet: { x: 22, y: 312, width: 316, height: 122 },
  memory: rowAt(22, 444, 154),
  child: rowAt(184, 444, 154),
  keeper: {
    from: { x: 400, y: 414 },
    legs: [
      { to: { x: 346, y: 418 }, via: { x: 380, y: 424 }, tag: 'above' },
      { to: { x: 326, y: 115 }, via: { x: 372, y: 250 }, tag: 'below' },
      { to: { x: 234, y: 55 }, via: { x: 300, y: 70 }, tag: 'right' },
    ],
    exit: { x: 400, y: -30 },
    exitVia: { x: 330, y: 10 },
  },
  reader: {
    from: { x: -40, y: 40 },
    legs: [
      { to: { x: 126, y: 55 }, via: { x: 60, y: 30 }, tag: 'left' },
      { to: { x: 52, y: 115 }, via: { x: 80, y: 80 }, tag: 'left' },
      { to: { x: 162, y: 205 }, via: { x: 100, y: 210 }, tag: 'left' },
    ],
    exit: { x: 162, y: 300 },
  },
};

interface EntryProps {
  sheet: Box;
}

const Entry = ({ sheet }: EntryProps) => {
  const left = sheet.x + ENTRY_INSET;
  const y = sheet.y + ENTRY_DROP;
  const marker = (text: string): ReactNode => (
    <g>
      <rect x={left - 2} y={y - 15} width={MARKER_WIDTH + 2} height='20' rx='4' className='fill-surface' />
      <text x={left} y={y} className='fill-ink font-code font-medium' style={{ fontSize: MARKER_SIZE }}>
        {text}
      </text>
    </g>
  );

  return (
    <>
      <FigureText x={sheet.x + SECTION_INSET} y={sheet.y + PLANS_DROP}>
        Plans
      </FigureText>
      <FigureText x={left + MARKER_WIDTH + 8} y={y} kind='mono'>
        refunds.md
      </FigureText>
      <StepGate until={REFUNDS_STEP}>{marker('[~]')}</StepGate>
      <StepGate from={REFUNDS_STEP}>
        <OnArrival actor={KEEPER} stop={README_STOP} still={marker('[x]')}>
          <Flip from={marker('[~]')} to={marker('[x]')} delay={300} />
        </OnArrival>
      </StepGate>
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { scene, sheet } = layout;
  const refunds = capsuleOf(scene, 'refunds');
  const payments = capsuleOf(scene, 'payments');
  const root = capsuleOf(scene, 'root');
  const ping = (box: Box) => {
    const middle = middleOf(box);
    return <Ping x={middle.x} y={middle.y} r={box.width / 2 + 6} />;
  };
  const entryBox = { x: sheet.x + ENTRY_INSET - 6, y: sheet.y + ENTRY_DROP - 19, width: 130, height: 28 };

  return (
    <>
      <SceneBase scene={scene} folder={layout.folder} steps={ALL_STEPS} />
      <PlanTree plans={treeOf(scene, TREE_ORDER, MARKED)} delay={300} steps={ALL_STEPS} />
      <Added step={REFUNDS_STEP} box={refunds} corner={15}>
        <PlanTree
          plans={treeOf(scene, ['refunds'], { refunds: 'done' })}
          steps={ALL_STEPS.filter(step => step >= REFUNDS_STEP)}
        />
      </Added>
      <Added step={PAYMENTS_STEP} box={payments} corner={15}>
        <PlanTree
          plans={treeOf(scene, ['payments'], { payments: 'done' })}
          steps={ALL_STEPS.filter(step => step >= PAYMENTS_STEP)}
        />
      </Added>
      <Part steps={[READ_STEP]}>
        <FigureText x={scene.outline.x + NOTE_INSET} y={scene.outline.y + NOTE_DROP} kind='note'>
          {READ_NOTE}
        </FigureText>
      </Part>
      <FolderCard {...layout.folder} name='payments/' delay={100} steps={ALL_STEPS}>
        <Sheet {...sheet} name='README.md' owner='project' delay={200}>
          <Entry sheet={sheet} />
        </Sheet>
        <FolderRow {...layout.memory} name='MEMORY.md' owner='project' delay={350} />
        <FolderRow {...layout.child} name='refunds.md' owner='project' delay={400} />
      </FolderCard>
      <OnArrival actor={KEEPER} stop={README_STOP}>
        <Flash {...entryBox} corner={8} />
      </OnArrival>
      <OnArrival actor={KEEPER} stop={PAYMENTS_STOP}>
        {ping(payments)}
      </OnArrival>
      <OnArrival actor={KEEPER} stop={ROOT_STOP}>
        {ping(root)}
      </OnArrival>
      {READ_PATH.map((id, stop) => (
        <OnArrival key={id} actor={READER} stop={stop}>
          {ping(capsuleOf(scene, id))}
        </OnArrival>
      ))}
      <Actor id={KEEPER} route={layout.keeper} stepStops={KEEPER_STOPS} names={KEEPER_NAMES} />
      <Actor id={READER} route={layout.reader} stepStops={READER_STOPS} names={READER_NAMES} delay={READER_DELAY} />
    </>
  );
};

export const AStatusTravelsUp = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
