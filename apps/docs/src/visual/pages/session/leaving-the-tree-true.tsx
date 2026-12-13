import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Ping, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FolderCard } from '@/figure/folder-card';
import { FADE, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import { type Plan, type PlanState, PlanTree } from '@/figure/plan-tree';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import type { Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { monoWidth } from '@/figure/text-width';
import { TypedLine } from '@/figure/typed-line';

const LABEL =
  'Leaving the tree true. The agent finishes its work on storage. In files/README.md it sets storage from [~] to [x], and the storage plan turns from started to done. An open thread is resolved, so it leaves its list and what it settled goes into the Approach. One fact the next agent would get wrong goes into files/MEMORY.md. Storage was the last open child of files, so files is done too. The agent walks up to plans/README.md, sets files to [x] and moves the cursor to docs. The status of plans itself is unaffected, because docs is still open, so the agent stops there.';

const SUMMARY = 'the plan folders are made true before the agent stops';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'finished its work on storage' },
  { agent: 'a7f2', text: 'set storage to [x] in files/README.md' },
  { agent: 'a7f2', text: 'moved what an open thread settled into the Approach' },
  { agent: 'a7f2', text: 'wrote the one fact the next agent needs to MEMORY.md' },
  { agent: 'a7f2', text: 'walked up: files was done, so set it to [x], cursor to docs' },
  { agent: 'a7f2', text: 'found the status of plans unaffected, and stopped' },
];

const STEP_STOPS = [0, 1, 2, 3, 4, 5];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa'];

const CAPSULE_HEIGHT = 30;

const RING_GAP = 7;

const LINE_INSET = 16;

const TEXT_INSET = 26;

type Look = 'mono' | 'text';

type SheetSpot = { x: number; y: number; width: number };

type Layout = {
  width: number;
  height: number;
  folder: { x: number; y: number; width: number; height: number };
  root: Point;
  level: number;
  levelOne: [number, number, number];
  levelTwo: [number, number];
  filesReadme: SheetSpot;
  filesMemory: SheetSpot;
  plansReadme: SheetSpot;
  lineTop: number;
  lineGap: number;
  lineHeight: number;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

type TreeState = { storage: PlanState; files: PlanState; cursor: 'storage' | 'docs' | null };

const treeOf = (layout: Layout, { storage, files, cursor }: TreeState): Plan[] => {
  const { root, level, levelOne, levelTwo } = layout;
  return [
    { id: 'plans', label: 'plans', x: root.x, y: root.y, state: 'started' },
    { id: 'cli', label: 'cli', x: levelOne[0], y: root.y + level, state: 'done', parent: 'plans' },
    { id: 'files', label: 'files', x: levelOne[1], y: root.y + level, state: files, parent: 'plans' },
    {
      id: 'docs',
      label: 'docs',
      x: levelOne[2],
      y: root.y + level,
      state: 'open',
      parent: 'plans',
      isCursor: cursor === 'docs',
    },
    { id: 'upload', label: 'upload', x: levelTwo[0], y: root.y + level * 2, state: 'done', parent: 'files' },
    {
      id: 'storage',
      label: 'storage',
      x: levelTwo[1],
      y: root.y + level * 2,
      state: storage,
      parent: 'files',
      isCursor: cursor === 'storage',
    },
  ];
};

const WIDE: Layout = {
  width: 940,
  height: 440,
  folder: { x: 16, y: 30, width: 384, height: 380 },
  root: { x: 208, y: 104 },
  level: 84,
  levelOne: [110, 208, 306],
  levelTwo: [160, 256],
  filesReadme: { x: 424, y: 30, width: 252 },
  filesMemory: { x: 424, y: 262, width: 252 },
  plansReadme: { x: 690, y: 30, width: 234 },
  lineTop: 60,
  lineGap: 48,
  lineHeight: 40,
  route: {
    from: { x: 318, y: 380 },
    legs: [
      { to: { x: 318, y: 287 }, via: { x: 330, y: 340 } },
      { to: { x: 664, y: 110 }, via: { x: 460, y: 300 }, tag: 'above' },
      { to: { x: 664, y: 206 }, via: { x: 684, y: 158 }, tag: 'above' },
      { to: { x: 664, y: 342 }, via: { x: 684, y: 274 }, tag: 'above' },
      { to: { x: 832, y: 110 }, via: { x: 760, y: 260 }, tag: 'above' },
      { to: { x: 266, y: 119 }, via: { x: 560, y: -20 } },
    ],
    exit: { x: 60, y: 470 },
    exitVia: { x: 40, y: 200 },
  },
  pools: [
    { at: { x: 208, y: 220 }, r: 240, colour: 'mint', strength: 1 },
    { at: { x: 660, y: 200 }, r: 260, colour: 'cyan', strength: 0.55 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 744,
  folder: { x: 8, y: 8, width: 344, height: 254 },
  root: { x: 180, y: 58 },
  level: 70,
  levelOne: [80, 180, 280],
  levelTwo: [130, 230],
  filesReadme: { x: 8, y: 276, width: 344 },
  filesMemory: { x: 8, y: 474, width: 344 },
  plansReadme: { x: 8, y: 588, width: 344 },
  lineTop: 56,
  lineGap: 42,
  lineHeight: 36,
  route: {
    from: { x: 292, y: 300 },
    legs: [
      { to: { x: 292, y: 213 }, via: { x: 300, y: 260 } },
      { to: { x: 338, y: 350 }, via: { x: 350, y: 270 }, tag: 'above' },
      { to: { x: 338, y: 434 }, via: { x: 352, y: 392 }, tag: 'above' },
      { to: { x: 338, y: 548 }, via: { x: 352, y: 490 }, tag: 'above' },
      { to: { x: 338, y: 662 }, via: { x: 352, y: 600 }, tag: 'above' },
      { to: { x: 240, y: 73 }, via: { x: 380, y: 300 } },
    ],
    exit: { x: -40, y: 40 },
    exitVia: { x: 80, y: 10 },
  },
  pools: [
    { at: { x: 180, y: 140 }, r: 200, colour: 'mint', strength: 1 },
    { at: { x: 180, y: 500 }, r: 230, colour: 'cyan', strength: 0.55 },
  ],
};

const sheetHeightOf = (layout: Layout, lines: number): number =>
  layout.lineTop + lines * layout.lineGap + (layout.lineGap - layout.lineHeight);

const lineY = (layout: Layout, sheet: SheetSpot, order: number): number =>
  sheet.y + layout.lineTop + order * layout.lineGap;

interface BandProps {
  layout: Layout;
  sheet: SheetSpot;
  order: number;
  isStruck?: boolean;
  delay?: number;
}

const Band = ({ layout, sheet, order, isStruck = false, delay = 0 }: BandProps) => {
  const y = lineY(layout, sheet, order);
  return (
    <g className={FADE} style={at(delay)} opacity={isStruck ? 0.45 : 1}>
      <rect
        x={sheet.x + LINE_INSET}
        y={y}
        width={sheet.width - LINE_INSET * 2}
        height={layout.lineHeight}
        rx='11'
        className='fill-ink/[0.035] dark:fill-ink/[0.06]'
      />
      <circle cx={sheet.x + LINE_INSET + 13} cy={y + layout.lineHeight / 2} r='3' className='fill-cyan' />
    </g>
  );
};

const LOOKS: Record<Look, string> = {
  mono: 'font-code text-[14px] font-medium fill-ink',
  text: 'font-text text-[14px] font-medium fill-ink/85',
};

interface LineTextProps {
  layout: Layout;
  sheet: SheetSpot;
  order: number;
  text: string;
  look: Look;
  isStruck?: boolean;
}

const LineText = ({ layout, sheet, order, text, look, isStruck = false }: LineTextProps) => (
  <text
    x={sheet.x + LINE_INSET + TEXT_INSET}
    y={lineY(layout, sheet, order) + layout.lineHeight / 2 + 5}
    className={LOOKS[look]}
    opacity={isStruck ? 0.45 : 1}
    textDecoration={isStruck ? 'line-through' : undefined}
  >
    {text}
  </text>
);

interface ChangingLineProps {
  layout: Layout;
  sheet: SheetSpot;
  order: number;
  before: string;
  after: string;
  look: Look;
  step: number;
  shownFrom: number;
}

const ChangingLine = ({ layout, sheet, order, before, after, look, step, shownFrom }: ChangingLineProps) => (
  <>
    <Part steps={[shownFrom]}>
      <Band layout={layout} sheet={sheet} order={order} delay={300} />
    </Part>
    <Part steps={[shownFrom]} until={step}>
      <LineText layout={layout} sheet={sheet} order={order} text={before} look={look} />
    </Part>
    <Part steps={[step]}>
      <Rewrite
        x={sheet.x + LINE_INSET + TEXT_INSET}
        y={lineY(layout, sheet, order) + layout.lineHeight / 2 + 5}
        before={before}
        after={after}
        look={look}
        delay={500}
      />
    </Part>
  </>
);

const ringAround = (plan: Plan) => {
  const width = Math.round(monoWidth(plan.label, 14) + 30) + RING_GAP * 2;
  const height = CAPSULE_HEIGHT + RING_GAP * 2;
  return (
    <rect
      x={plan.x - width / 2}
      y={plan.y - RING_GAP}
      width={width}
      height={height}
      rx={height / 2}
      fill='none'
      strokeWidth='2.5'
      className={`stroke-[color-mix(in_oklab,var(--color-mint)_70%,var(--color-cyan))] ${FADE}`}
      style={at(500)}
    />
  );
};

const drawingOf = (layout: Layout) => {
  const { filesReadme, filesMemory, plansReadme } = layout;
  const before = treeOf(layout, { storage: 'started', files: 'started', cursor: 'storage' });
  const storageDone = treeOf(layout, { storage: 'done', files: 'started', cursor: null });
  const after = treeOf(layout, { storage: 'done', files: 'done', cursor: 'docs' });
  const plans = after[0];
  const storage = after[5];
  const check = (sheet: SheetSpot, order: number) => ({
    x: sheet.x + sheet.width - LINE_INSET - 20,
    y: lineY(layout, sheet, order) + layout.lineHeight / 2,
  });
  const band = (sheet: SheetSpot, order: number) => ({
    x: sheet.x + LINE_INSET,
    y: lineY(layout, sheet, order),
    width: sheet.width - LINE_INSET * 2,
    height: layout.lineHeight,
  });

  return (
    <>
      {layout.pools.map(pool => (
        <Pool
          key={`${pool.colour}-${pool.at.x}-${pool.at.y}`}
          cx={pool.at.x}
          cy={pool.at.y}
          r={pool.r}
          colour={pool.colour}
          strength={pool.strength}
        />
      ))}
      <FolderCard {...layout.folder} name='_rusu/plans/' delay={100}>
        <Part steps={[1]}>
          <StepGate
            from={5}
            otherwise={
              <StepGate from={2} otherwise={<PlanTree plans={before} delay={300} />}>
                <PlanTree plans={storageDone} />
              </StepGate>
            }
          >
            <PlanTree plans={after} />
          </StepGate>
        </Part>
        <Part steps={[6]}>{plans && ringAround(plans)}</Part>
      </FolderCard>
      <Sheet
        {...filesReadme}
        height={sheetHeightOf(layout, 3)}
        owner='project'
        name='files/README.md'
        delay={200}
        steps={[2]}
      >
        <ChangingLine
          layout={layout}
          sheet={filesReadme}
          order={0}
          before='[~] storage'
          after='[x] storage'
          look='mono'
          step={2}
          shownFrom={2}
        />
        <Part steps={[2]}>
          <Band layout={layout} sheet={filesReadme} order={1} delay={400} />
        </Part>
        <Part steps={[2]} until={3}>
          <LineText layout={layout} sheet={filesReadme} order={1} text='open thread: retry limit' look='text' />
        </Part>
        <Part steps={[3]}>
          <LineText
            layout={layout}
            sheet={filesReadme}
            order={1}
            text='open thread: retry limit'
            look='text'
            isStruck
          />
          <Band layout={layout} sheet={filesReadme} order={2} delay={600} />
          <TypedLine
            x={filesReadme.x + LINE_INSET + TEXT_INSET}
            y={lineY(layout, filesReadme, 2) + layout.lineHeight / 2 + 5}
            text='Approach: 3 retries'
            look='text'
            delay={900}
          />
        </Part>
      </Sheet>
      <Sheet
        {...filesMemory}
        height={sheetHeightOf(layout, 1)}
        owner='project'
        name='files/MEMORY.md'
        delay={200}
        steps={[4]}
      >
        <Band layout={layout} sheet={filesMemory} order={0} delay={400} />
        <TypedLine
          x={filesMemory.x + LINE_INSET + TEXT_INSET}
          y={lineY(layout, filesMemory, 0) + layout.lineHeight / 2 + 5}
          text='big files need chunks'
          look='text'
          delay={700}
        />
      </Sheet>
      <Sheet
        {...plansReadme}
        height={sheetHeightOf(layout, 2)}
        owner='project'
        name='plans/README.md'
        delay={200}
        steps={[5]}
      >
        <ChangingLine
          layout={layout}
          sheet={plansReadme}
          order={0}
          before='[~] files'
          after='[x] files'
          look='mono'
          step={5}
          shownFrom={5}
        />
        <ChangingLine
          layout={layout}
          sheet={plansReadme}
          order={1}
          before='cursor: files'
          after='cursor: docs'
          look='mono'
          step={5}
          shownFrom={5}
        />
      </Sheet>
      <OnArrival actor='agent' stop={0}>
        {storage && <Ping x={storage.x} y={storage.y + CAPSULE_HEIGHT / 2} r={34} />}
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <WriteMark {...band(filesReadme, 0)} check={check(filesReadme, 0)} />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <WriteMark {...band(filesReadme, 2)} check={check(filesReadme, 2)} />
      </OnArrival>
      <OnArrival actor='agent' stop={3}>
        <WriteMark {...band(filesMemory, 0)} check={check(filesMemory, 0)} />
      </OnArrival>
      <OnArrival actor='agent' stop={4}>
        <WriteMark
          {...band(plansReadme, 0)}
          height={layout.lineGap + layout.lineHeight}
          check={check(plansReadme, 1)}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={5}>
        {plans && <Ping x={plans.x} y={plans.y + CAPSULE_HEIGHT / 2} r={34} colour='holds' />}
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const LeavingTheTreeTrue = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
