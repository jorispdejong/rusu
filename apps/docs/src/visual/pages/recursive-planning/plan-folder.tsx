import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'One plan folder, orders. Its README.md states the problem under What and why and the solution under Approach. Its Plans section lists the children, cart.md done and refunds in progress, each with a marker. Its cursor points at refunds, what is next, and its open threads hold the unknowns. Beside it, MEMORY.md holds the landmines and QUESTIONS.md the decisions that wait for the user. The child folder refunds has the same shape, one level down. An agent reads them in turn.';

const SUMMARY = 'every plan folder has the same shape, at every level of the tree';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'read README.md: the problem, and its solution' },
  { agent: 'a7f2', text: 'read MEMORY.md, the landmines of this folder' },
  { agent: 'a7f2', text: 'saw QUESTIONS.md, the decisions that wait for the user' },
  { agent: 'a7f2', text: 'read the plans, each child with its marker' },
  { agent: 'a7f2', text: 'followed the cursor to refunds/, what is next' },
  { agent: 'a7f2', text: 'found the same shape in refunds/, one level down' },
];

const STEP_STOPS = [0, 1, 2, 3, 4, 5];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7'];

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  folder: Box;
  sheet: Box;
  sections: Sections;
  memory: { x: number; y: number; width: number };
  questions: { x: number; y: number; width: number };
  childCaps: Point;
  cart: Point;
  child: Box;
  childRowDrop: number;
  childRows: Array<{ x: number; width: number }>;
  hasRowNotes: boolean;
  flows: Array<{ from: Point; to: Point; via?: Point; owner: 'project' | 'agent'; steps: number[] }>;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const SECTION_INSET = 28;
const ENTRY_INSET = 46;

type Sections = {
  whatWhy: number;
  approach: number;
  intentRule: number;
  plans: number;
  cart: number;
  refunds: number;
  plansRule: number;
  cursor: number;
  cursorRule: number;
  threads: number;
};

const WIDE_SECTIONS: Sections = {
  whatWhy: 82,
  approach: 114,
  intentRule: 134,
  plans: 166,
  cart: 198,
  refunds: 226,
  plansRule: 248,
  cursor: 280,
  cursorRule: 300,
  threads: 332,
};

const TALL_SECTIONS: Sections = {
  whatWhy: 76,
  approach: 100,
  intentRule: 118,
  plans: 142,
  cart: 166,
  refunds: 188,
  plansRule: 206,
  cursor: 230,
  cursorRule: 248,
  threads: 272,
};

const sectionsOf = (sheet: Box, sections: Sections) => {
  const top = sheet.y;
  const below = Object.fromEntries(
    Object.entries(sections).map(([section, drop]) => [section, top + drop]),
  ) as Sections;
  return {
    ...below,
    left: sheet.x + SECTION_INSET,
    right: sheet.x + sheet.width - SECTION_INSET,
    entryLeft: sheet.x + ENTRY_INSET,
  };
};

const WIDE_SHEET: Box = { x: 44, y: 70, width: 400, height: 372 };

const WIDE_CHILD: Box = { x: 530, y: 316, width: 366, height: 150 };

const CHANNEL = 487;

const WIDE: Layout = {
  width: 940,
  height: 500,
  folder: { x: 16, y: 12, width: 908, height: 476 },
  sheet: WIDE_SHEET,
  sections: WIDE_SECTIONS,
  memory: { x: 530, y: 110, width: 366 },
  questions: { x: 530, y: 160, width: 366 },
  childCaps: { x: 534, y: 238 },
  cart: { x: 530, y: 252 },
  child: WIDE_CHILD,
  childRowDrop: 56,
  childRows: [
    { x: 550, width: 160 },
    { x: 720, width: 156 },
  ],
  hasRowNotes: true,
  flows: [
    { from: { x: 444, y: 264 }, to: { x: 528, y: 274 }, via: { x: 500, y: 262 }, owner: 'project', steps: [4] },
    { from: { x: 444, y: 292 }, to: { x: 548, y: 336 }, via: { x: 520, y: 296 }, owner: 'project', steps: [4] },
    { from: { x: 444, y: 346 }, to: { x: 530, y: 400 }, via: { x: 500, y: 390 }, owner: 'agent', steps: [5] },
  ],
  route: {
    from: { x: CHANNEL, y: -50 },
    legs: [
      { to: { x: CHANNEL, y: 96 }, via: { x: CHANNEL, y: 20 } },
      { to: { x: CHANNEL, y: 130 }, via: { x: CHANNEL - 12, y: 113 } },
      { to: { x: CHANNEL, y: 180 }, via: { x: CHANNEL - 12, y: 155 } },
      { to: { x: CHANNEL, y: 250 }, via: { x: CHANNEL - 14, y: 215 } },
      { to: { x: CHANNEL, y: 346 }, via: { x: CHANNEL - 16, y: 300 } },
      { to: { x: 572, y: 440 }, via: { x: 500, y: 440 } },
    ],
    exit: { x: 980, y: 540 },
    exitVia: { x: 760, y: 520 },
  },
  pools: [
    { at: { x: 244, y: 260 }, r: 320, colour: 'mint' },
    { at: { x: 712, y: 380 }, r: 240, colour: 'cyan' },
  ],
};

const TALL_SHEET: Box = { x: 22, y: 64, width: 300, height: 302 };

const TALL_CHILD: Box = { x: 22, y: 538, width: 300, height: 134 };

const TALL_EDGE = 328;

const TALL: Layout = {
  width: 360,
  height: 690,
  folder: { x: 6, y: 8, width: 348, height: 674 },
  sheet: TALL_SHEET,
  sections: TALL_SECTIONS,
  memory: { x: 22, y: 380, width: 300 },
  questions: { x: 22, y: 426, width: 300 },
  childCaps: { x: 26, y: 506 },
  cart: { x: 180, y: 478 },
  child: TALL_CHILD,
  childRowDrop: 52,
  childRows: [
    { x: 36, width: 132 },
    { x: 176, width: 132 },
  ],
  hasRowNotes: false,
  flows: [],
  route: {
    from: { x: 420, y: 40 },
    legs: [
      { to: { x: TALL_EDGE, y: 140 }, via: { x: 370, y: 80 } },
      { to: { x: TALL_EDGE, y: 400 }, via: { x: 356, y: 270 } },
      { to: { x: TALL_EDGE, y: 446 }, via: { x: 350, y: 423 } },
      { to: { x: TALL_EDGE, y: 244 }, via: { x: 360, y: 340 } },
      { to: { x: TALL_EDGE, y: 288 }, via: { x: 350, y: 266 } },
      { to: { x: 186, y: 552 }, via: { x: 350, y: 520 } },
    ],
    exit: { x: -40, y: 720 },
    exitVia: { x: 0, y: 680 },
  },
  pools: [
    { at: { x: 180, y: 220 }, r: 250, colour: 'mint' },
    { at: { x: 180, y: 590 }, r: 200, colour: 'cyan' },
  ],
};

interface ReadmeProps {
  sheet: Box;
  sections: Sections;
}

const Readme = ({ sheet, sections }: ReadmeProps) => {
  const rows = sectionsOf(sheet, sections);
  const rule = (y: number) => (
    <line
      x1={rows.left}
      x2={rows.right}
      y1={y}
      y2={y}
      strokeDasharray='2 5'
      strokeLinecap='round'
      className='stroke-ink/15'
    />
  );

  return (
    <Sheet {...sheet} name='README.md' owner='project' delay={200}>
      <Part steps={[1]}>
        <FigureText x={rows.left} y={rows.whatWhy} delay={400}>
          What &amp; why
        </FigureText>
        <FigureText x={rows.right} y={rows.whatWhy} kind='note' anchor='end' delay={400}>
          the problem
        </FigureText>
        <FigureText x={rows.left} y={rows.approach} delay={460}>
          Approach
        </FigureText>
        <FigureText x={rows.right} y={rows.approach} kind='note' anchor='end' delay={460}>
          the solution
        </FigureText>
      </Part>
      {rule(rows.intentRule)}
      <Part steps={[4]}>
        <FigureText x={rows.left} y={rows.plans} delay={520}>
          Plans
        </FigureText>
        <FigureText x={rows.right} y={rows.plans} kind='note' anchor='end' delay={520}>
          a marker per child
        </FigureText>
        <FigureText x={rows.entryLeft} y={rows.cart} kind='mono' delay={580}>
          <tspan className='fill-ink/50'>[x]</tspan> cart.md
        </FigureText>
        <FigureText x={rows.entryLeft} y={rows.refunds} kind='mono' delay={640}>
          <tspan className='fill-ink/50'>[~]</tspan> refunds/
        </FigureText>
      </Part>
      {rule(rows.plansRule)}
      <Part steps={[5]}>
        <FigureText x={rows.left} y={rows.cursor} delay={700}>
          Cursor
        </FigureText>
        <FigureText
          x={rows.right}
          y={rows.cursor}
          kind='mono'
          anchor='end'
          className='fill-coral font-semibold'
          delay={700}
        >
          refunds/
        </FigureText>
      </Part>
      {rule(rows.cursorRule)}
      <Part steps={[1]}>
        <FigureText x={rows.left} y={rows.threads} delay={760}>
          Open threads
        </FigureText>
        <FigureText x={rows.right} y={rows.threads} kind='note' anchor='end' delay={760}>
          the unknowns
        </FigureText>
      </Part>
    </Sheet>
  );
};

const drawingOf = (layout: Layout) => {
  const { sheet, child } = layout;
  const rows = sectionsOf(sheet, layout.sections);
  const childRowY = child.y + layout.childRowDrop;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <FolderCard {...layout.folder} name='orders/' note='a plan folder' delay={100}>
        <Readme sheet={sheet} sections={layout.sections} />
        <FolderRow
          {...layout.memory}
          name='MEMORY.md'
          owner='project'
          note={layout.hasRowNotes ? 'the landmines' : undefined}
          delay={500}
          steps={[2]}
        />
        <FolderRow
          {...layout.questions}
          name='QUESTIONS.md'
          owner='project'
          note={layout.hasRowNotes ? 'the user decides' : undefined}
          delay={580}
          steps={[3]}
        />
        <Part steps={[4, 6]}>
          <FigureText x={layout.childCaps.x} y={layout.childCaps.y} kind='caps' className='fill-ink/50' delay={640}>
            child plans
          </FigureText>
        </Part>
        <FileCard
          x={layout.cart.x}
          y={layout.cart.y}
          name='cart.md'
          owner='project'
          state='holds'
          delay={700}
          steps={[4]}
        />
        <FolderCard {...child} name='refunds/' delay={800} steps={[5, 6]}>
          <FolderRow
            x={layout.childRows[0]?.x ?? child.x}
            y={childRowY}
            width={layout.childRows[0]?.width ?? 0}
            name='README.md'
            owner='project'
            delay={950}
          />
          <FolderRow
            x={layout.childRows[1]?.x ?? child.x}
            y={childRowY}
            width={layout.childRows[1]?.width ?? 0}
            name='MEMORY.md'
            owner='project'
            delay={1030}
          />
          <FigureText
            x={child.x + child.width / 2 + 20}
            y={child.y + child.height - 22}
            kind='note'
            anchor='middle'
            delay={1100}
          >
            the same shape, one level down
          </FigureText>
        </FolderCard>
      </FolderCard>
      {layout.flows.map((flow, order) => (
        <Flow key={order} {...flow} delay={900 + order * 200} phase={order * 600} />
      ))}
      <OnArrival actor='agent' stop={0}>
        <ReadSweep x={sheet.x + 14} y={sheet.y + 52} width={sheet.width - 28} height={rows.intentRule - sheet.y - 52} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep {...layout.memory} height={ROW_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <ReadSweep {...layout.questions} height={ROW_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={3}>
        <ReadSweep
          x={sheet.x + 14}
          y={rows.intentRule + 4}
          width={sheet.width - 28}
          height={rows.plansRule - rows.intentRule - 8}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={4}>
        <ReadSweep
          x={sheet.x + 14}
          y={rows.plansRule + 4}
          width={sheet.width - 28}
          height={rows.cursorRule - rows.plansRule - 8}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={5}>
        <ReadSweep x={child.x + 14} y={childRowY} width={child.width - 28} height={ROW_HEIGHT} />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const PlanFolder = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
