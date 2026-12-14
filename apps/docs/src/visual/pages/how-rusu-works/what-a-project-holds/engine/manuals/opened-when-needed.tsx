import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { ABSENT, type Leg, type Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';
import { Added } from '@/visual/pages/how-rusu-works/added';
import { Block } from '@/visual/pages/how-rusu-works/block';
import { type Row, blockBox, cardBox } from '@/visual/pages/how-rusu-works/parts';

type Bend = { from: Point; to: Point; via: Point };

type Linked = { row: Row; link: Bend; moment: Point };

type Scene = {
  width: number;
  height: number;
  door: Point;
  planning: { row: Row; link: Bend; children: Linked[] };
  upkeep: { row: Row; link: Bend; children: Linked[] };
  reader: { from: Point; door: Leg; planning: Leg; closeOut: Leg; exit: Point };
};

type Manual = { name: string; moment: string };

const LABEL =
  'A manual is opened when it is needed. The front door, AGENTS.md, leads to two manuals, the manual of the plan folders and the manual of self-maintenance. Each of those leads on to more manuals, and each link names the moment that opens it. From the manual of the plan folders: placing a request, when no plan holds the request. Binding a plan to code, before work on a plan that describes code. Closing out, before the first commit of a session. Merging, before a branch is merged. From the manual of self-maintenance: writing an instruction, before a statement is written. Writing PROJECT.md, before PROJECT.md is edited. Agent a7f2 reads the front door and the manual of the plan folders. Before its first commit it opens closing out. Every other manual stays closed.';

const SUMMARY =
  'each manual of the engine names the moment that opens the next, so an agent reads only what its work needs';

const STEPS: FigureStep[] = [
  { text: 'the front door leads to two manuals, read at the start' },
  { text: 'the manual of the plan folders leads on, and each link names the moment that opens it' },
  { text: 'the manual of self-maintenance does the same' },
  { agent: 'a7f2', text: 'arrives and reads the front door' },
  { agent: 'a7f2', text: 'reads the manual of the plan folders' },
  { agent: 'a7f2', text: 'is about to commit, so it opens closing out, and every other manual stays closed' },
];

const DOOR_STEP = 1;
const PLANNING_STEP = 2;
const UPKEEP_STEP = 3;

const READER = 'reader';
const READER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];
const AT_DOOR = 0;
const AT_PLANNING = 1;
const AT_CLOSE_OUT = 2;
const READER_STOPS = [ABSENT, ABSENT, ABSENT, AT_DOOR, AT_PLANNING, AT_CLOSE_OUT];

const DOOR_NAME = 'AGENTS.md';
const PLANNING_NAME = 'the plan folders';
const UPKEEP_NAME = 'self-maintenance';
const CLOSE_OUT = 2;

const PLANNING_MANUALS: Manual[] = [
  { name: 'placing a request', moment: 'when no plan holds the request' },
  { name: 'binding a plan to code', moment: 'before work on a plan of code' },
  { name: 'closing out', moment: 'before the first commit' },
  { name: 'merging', moment: 'before a branch is merged' },
];

const UPKEEP_MANUALS: Manual[] = [
  { name: 'writing an instruction', moment: 'before a statement is written' },
  { name: 'writing PROJECT.md', moment: 'before PROJECT.md is edited' },
];

const CARD_CORNER = 13;
const BLOCK_CORNER = 10;

const wideChild = (y: number, parent: Point): Linked => ({
  row: { x: 500, y, width: 196 },
  link: { from: parent, to: { x: 500, y: y + 18 }, via: { x: 450, y: y + 18 } },
  moment: { x: 710, y: y + 23 },
});

const WIDE_PLANNING_EDGE = { x: 400, y: 100 };
const WIDE_UPKEEP_EDGE = { x: 400, y: 290 };

const WIDE: Scene = {
  width: 940,
  height: 360,
  door: { x: 30, y: 168 },
  planning: {
    row: { x: 220, y: 82, width: 180 },
    link: { from: { x: 160, y: 180 }, to: { x: 220, y: 100 }, via: { x: 190, y: 104 } },
    children: [34, 78, 122, 166].map(y => wideChild(y, WIDE_PLANNING_EDGE)),
  },
  upkeep: {
    row: { x: 220, y: 272, width: 180 },
    link: { from: { x: 160, y: 200 }, to: { x: 220, y: 290 }, via: { x: 190, y: 286 } },
    children: [250, 294].map(y => wideChild(y, WIDE_UPKEEP_EDGE)),
  },
  reader: {
    from: { x: -40, y: 250 },
    door: { to: { x: 96, y: 246 }, tag: 'right' },
    planning: { to: { x: 310, y: 46 }, tag: 'right' },
    closeOut: { to: { x: 476, y: 196 }, tag: 'left' },
    exit: { x: 990, y: 210 },
  },
};

const tallChild = (y: number, parent: Point): Linked => ({
  row: { x: 56, y, width: 240 },
  link: { from: parent, to: { x: 56, y: y + 18 }, via: { x: parent.x, y: y + 18 } },
  moment: { x: 70, y: y + 56 },
});

const TALL_PLANNING_EDGE = { x: 36, y: 172 };
const TALL_UPKEEP_EDGE = { x: 36, y: 500 };

const TALL: Scene = {
  width: 360,
  height: 650,
  door: { x: 20, y: 46 },
  planning: {
    row: { x: 20, y: 136, width: 220 },
    link: { from: { x: 60, y: 90 }, to: { x: 60, y: 136 }, via: { x: 60, y: 113 } },
    children: [190, 258, 326, 394].map(y => tallChild(y, TALL_PLANNING_EDGE)),
  },
  upkeep: {
    row: { x: 20, y: 464, width: 220 },
    link: { from: { x: 20, y: 72 }, to: { x: 20, y: 482 }, via: { x: -10, y: 277 } },
    children: [518, 586].map(y => tallChild(y, TALL_UPKEEP_EDGE)),
  },
  reader: {
    from: { x: 400, y: 30 },
    door: { to: { x: 190, y: 30 }, tag: 'right' },
    planning: { to: { x: 270, y: 154 }, tag: 'right' },
    closeOut: { to: { x: 318, y: 344 }, tag: 'below' },
    exit: { x: 400, y: 620 },
  },
};

const readerRoute = (scene: Scene): Route => ({
  from: scene.reader.from,
  legs: [scene.reader.door, scene.reader.planning, scene.reader.closeOut],
  exit: scene.reader.exit,
});

interface BranchProps {
  parent: { row: Row; link: Bend; children: Linked[] };
  name: string;
  manuals: Manual[];
  step: number;
}

const Branch = ({ parent, name, manuals, step }: BranchProps) => (
  <>
    <Flow {...parent.link} owner='engine' delay={300} steps={[DOOR_STEP]} />
    <Block {...parent.row} name={name} nameKind='thing' owner='engine' delay={500} steps={[DOOR_STEP]} />
    {manuals.map((manual, index) => {
      const child = parent.children[index]!;
      const delay = index * 220;
      return (
        <g key={manual.name}>
          <Flow {...child.link} owner='engine' delay={delay} steps={[step]} />
          <Added step={step} box={blockBox(child.row)} corner={BLOCK_CORNER}>
            <Block
              {...child.row}
              name={manual.name}
              nameKind='thing'
              owner='engine'
              delay={delay + 150}
              steps={[step]}
            />
          </Added>
          <Part steps={[step]}>
            <FigureText {...child.moment} kind='note' delay={delay + 400}>
              {manual.moment}
            </FigureText>
          </Part>
        </g>
      );
    })}
  </>
);

const drawingOf = (scene: Scene) => (
  <>
    <Pool cx={scene.width / 2} cy={scene.height / 2} r={scene.height / 1.5} colour='blue' />
    <FileCard {...scene.door} name={DOOR_NAME} owner='engine' steps={[DOOR_STEP]} />
    <Branch parent={scene.planning} name={PLANNING_NAME} manuals={PLANNING_MANUALS} step={PLANNING_STEP} />
    <Branch parent={scene.upkeep} name={UPKEEP_NAME} manuals={UPKEEP_MANUALS} step={UPKEEP_STEP} />
    <OnArrival actor={READER} stop={AT_DOOR}>
      <ReadSweep {...cardBox(scene.door, DOOR_NAME)} corner={CARD_CORNER} />
    </OnArrival>
    <OnArrival actor={READER} stop={AT_PLANNING}>
      <ReadSweep {...blockBox(scene.planning.row)} corner={BLOCK_CORNER} />
    </OnArrival>
    <OnArrival actor={READER} stop={AT_CLOSE_OUT}>
      <ReadSweep {...blockBox(scene.planning.children[CLOSE_OUT]!.row)} corner={BLOCK_CORNER} />
    </OnArrival>
    <Actor id={READER} route={readerRoute(scene)} stepStops={READER_STOPS} names={READER_NAMES} />
  </>
);

export const OpenedWhenNeeded = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
