import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip } from '@/figure/command-chip';
import { type DiffLine, DiffLines, diffHeight } from '@/figure/diff-lines';
import { Ping, ReadSweep, StillToast, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { FlipMark, Mark } from '@/figure/flip';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { FADE, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import type { Route } from '@/figure/route';
import { Sheet, type SheetLine } from '@/figure/sheet';
import { sheetHeight } from '@/figure/sheet-layout';
import { OnStep, StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { TypedLine } from '@/figure/typed-line';
import { User } from '@/figure/user';

const LABEL =
  'Drift comes first. A user asks for a trash, and the request waits. The _rusu/plans folder holds DRIFT.md, which says that src/storage.ts changed in two commits after storage.md was last stamped. The agent reads DRIFT.md before anything else, reads the code that changed, and rewrites storage.md to agree with it. It stamps coverage again, so coverage.json records a new commit and src/storage.ts holds true. The drift check finds nothing left and deletes DRIFT.md. Only then does the agent take up the request.';

const SUMMARY = 'drift is reconciled before any new work starts';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'found DRIFT.md before anything else, and the request waited' },
  { agent: 'a7f2', text: 'read the code that changed after the stamp' },
  { agent: 'a7f2', text: 'rewrote storage.md to agree with the code' },
  { agent: 'a7f2', text: 'committed it, and stamped src/storage.ts again' },
  { agent: 'a7f2', text: 'ran the drift check, and DRIFT.md was gone' },
  { agent: 'a7f2', text: 'took up the request that waited' },
];

const STEP_STOPS = [0, 1, 2, 3, 4, 5];

const REQUEST_STOP = 5;

const CODE_FILE = 'src/storage.ts';

const OLD_STAMP = 'a0ac911';

const NEW_STAMP = '7c2e4f1';

const CARD_HEIGHT = 44;

const CHECK_DROP = 54;

const TOAST_DROP = 124;

const DRIFT_LINES: SheetLine[] = [
  { text: 'storage.md', kind: 'name' },
  { text: `changed: ${CODE_FILE}`, kind: 'mono' },
  { text: '2 commits after its stamp', kind: 'note' },
];

const CLAIM_BEFORE = 'files are kept on disk';

const CLAIM_AFTER = 'files are kept in a bucket';

const STORAGE_HEIGHT = 116;

const CLAIM_TOP = 60;

const CLAIM_INSET = 16;

const CLAIM_HEIGHT = 40;

const CHANGES: DiffLine[] = [
  { kind: 'remove', text: 'writeFile(path, bytes)' },
  { kind: 'add', text: 'bucket.put(key, bytes)' },
];

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  request: Box;
  ask: Point;
  user: Point;
  folder: Box;
  rows: { x: number; width: number; drift: number; storage: number; coverage: number };
  code: Box;
  file: Point;
  diff: { x: number; y: number; width: number };
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const WIDE_USER = { x: 114, y: 250 };

const WIDE: Layout = {
  width: 940,
  height: 450,
  request: { x: 16, y: 56, width: 196, height: 280 },
  ask: { x: 40, y: 132 },
  user: WIDE_USER,
  folder: { x: 236, y: 30, width: 356, height: 400 },
  rows: { x: 256, width: 316, drift: 72, storage: 228, coverage: 360 },
  code: { x: 616, y: 70, width: 308, height: 250 },
  file: { x: 700, y: 122 },
  diff: { x: 640, y: 196, width: 268 },
  route: {
    from: { x: 560, y: -40 },
    legs: [
      { to: { x: 540, y: 102 }, via: { x: 590, y: 30 } },
      { to: { x: 676, y: 144 }, via: { x: 630, y: 60 }, tag: 'above' },
      { to: { x: 540, y: 258 }, via: { x: 620, y: 170 } },
      { to: { x: 606, y: 380 }, via: { x: 620, y: 320 }, tag: 'above' },
      { to: { x: 540, y: 102 }, via: { x: 612, y: 240 } },
      { to: { x: 166, y: 250 }, via: { x: 360, y: 470 }, orbit: WIDE_USER },
    ],
  },
  pools: [
    { at: { x: 414, y: 220 }, r: 280, colour: 'mint', strength: 1 },
    { at: { x: 114, y: 240 }, r: 180, colour: 'blue', strength: 0.35 },
    { at: { x: 770, y: 200 }, r: 200, colour: 'cyan', strength: 0.6 },
  ],
};

const TALL_USER = { x: 262, y: 690 };

const TALL: Layout = {
  width: 360,
  height: 760,
  request: { x: 8, y: 588, width: 344, height: 160 },
  ask: { x: 32, y: 664 },
  user: TALL_USER,
  folder: { x: 8, y: 8, width: 344, height: 386 },
  rows: { x: 24, width: 312, drift: 50, storage: 202, coverage: 330 },
  code: { x: 8, y: 408, width: 344, height: 166 },
  file: { x: 130, y: 424 },
  diff: { x: 24, y: 490, width: 312 },
  route: {
    from: { x: 420, y: 60 },
    legs: [
      { to: { x: 304, y: 80 }, via: { x: 360, y: 70 } },
      { to: { x: 106, y: 446 }, via: { x: 110, y: 380 }, tag: 'above' },
      { to: { x: 304, y: 232 }, via: { x: 350, y: 380 } },
      { to: { x: 300, y: 382 }, via: { x: 346, y: 320 }, tag: 'below' },
      { to: { x: 304, y: 80 }, via: { x: 356, y: 210 } },
      { to: { x: 310, y: 690 }, via: { x: 356, y: 420 }, orbit: TALL_USER },
    ],
  },
  pools: [
    { at: { x: 180, y: 180 }, r: 220, colour: 'mint', strength: 1 },
    { at: { x: 180, y: 490 }, r: 160, colour: 'cyan', strength: 0.6 },
    { at: { x: 200, y: 670 }, r: 180, colour: 'blue', strength: 0.35 },
  ],
};

const STAMP_SIZE = 14;

const drawingOf = (layout: Layout) => {
  const { rows } = layout;
  const driftSheet = { x: rows.x, y: rows.drift, width: rows.width };
  const driftHeight = sheetHeight(driftSheet, DRIFT_LINES);
  const storageHeight = STORAGE_HEIGHT;
  const claim = {
    x: rows.x + CLAIM_INSET,
    y: rows.storage + CLAIM_TOP,
    width: rows.width - CLAIM_INSET * 2,
    textX: rows.x + CLAIM_INSET + 26,
    baseline: rows.storage + CLAIM_TOP + 25,
  };
  const fileWidthNow = fileWidth(CODE_FILE, 'holds');
  const stampX = rows.x + rows.width - 44 - STAMP_SIZE * 0.6 * NEW_STAMP.length;
  const stampY = rows.coverage + 25;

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
      <Part steps={[1]}>
        <Place {...layout.request} name='the request' delay={100} />
        <TypedLine x={layout.ask.x} y={layout.ask.y} text='add a trash' look='text' size={16} delay={400} />
        <User x={layout.user.x} y={layout.user.y} delay={200} />
      </Part>
      <Part steps={[1, 2, 3, 4, 5]} until={6}>
        <FigureText x={layout.ask.x} y={layout.ask.y + 26} kind='note' delay={900}>
          waits for the tree
        </FigureText>
      </Part>
      <Part steps={[6]}>
        <FigureText
          x={layout.ask.x}
          y={layout.ask.y + 26}
          kind='note'
          className='fill-[color-mix(in_oklab,var(--color-coral)_80%,var(--color-ink))]'
          delay={300}
        >
          taken up now
        </FigureText>
      </Part>
      <FolderCard {...layout.folder} name='_rusu/plans/' delay={150}>
        <StepGate
          from={5}
          otherwise={
            <Sheet {...driftSheet} owner='agent' name='DRIFT.md' lines={DRIFT_LINES} hasGlow delay={300} steps={[1]} />
          }
        >
          <Part steps={[5]}>
            <FolderRow
              x={rows.x}
              y={rows.drift}
              width={rows.width}
              name='DRIFT.md'
              owner='agent'
              state='struck'
              note='deleted by the check'
              delay={300}
            />
            <CommandChip x={rows.x} y={rows.drift + CHECK_DROP} command='rusu drift check' delay={450} />
            <g className={FADE} style={at(700)}>
              <StillToast x={rows.x + 4} y={rows.drift + TOAST_DROP}>
                no drift left
              </StillToast>
            </g>
          </Part>
        </StepGate>
        <Sheet
          x={rows.x}
          y={rows.storage}
          width={rows.width}
          height={STORAGE_HEIGHT}
          owner='project'
          name='storage.md'
          delay={450}
          steps={[1]}
        >
          <rect
            x={claim.x}
            y={claim.y}
            width={claim.width}
            height={CLAIM_HEIGHT}
            rx='11'
            className='fill-ink/[0.035] dark:fill-ink/[0.06]'
          />
          <circle cx={claim.x + 13} cy={claim.y + CLAIM_HEIGHT / 2} r='3' className='fill-cyan' />
          <Part steps={[1, 2]} until={3}>
            <text x={claim.textX} y={claim.baseline} className='fill-ink/85 font-text text-[14px] font-medium'>
              {CLAIM_BEFORE}
            </text>
          </Part>
          <Part steps={[3]}>
            <Rewrite
              x={claim.textX}
              y={claim.baseline}
              before={CLAIM_BEFORE}
              after={CLAIM_AFTER}
              look='text'
              className='fill-ink/85'
              delay={500}
            />
          </Part>
        </Sheet>
        <Part steps={[4]}>
          <FolderRow
            x={rows.x}
            y={rows.coverage}
            width={rows.width}
            name='coverage.json'
            owner='project'
            state='holds'
            delay={300}
          />
          <Rewrite x={stampX} y={stampY} before={OLD_STAMP} after={NEW_STAMP} size={STAMP_SIZE} delay={700} />
        </Part>
      </FolderCard>
      <Part steps={[2]}>
        <Place {...layout.code} name='code' delay={200} />
        <StepGate
          from={4}
          otherwise={
            <FileCard
              x={layout.file.x}
              y={layout.file.y}
              name={CODE_FILE}
              owner='project'
              width={fileWidthNow}
              delay={350}
            />
          }
        >
          <FileCard x={layout.file.x} y={layout.file.y} name={CODE_FILE} owner='project' state='holds' delay={350} />
        </StepGate>
        <OnStep at={[4]}>
          <FlipMark
            x={layout.file.x + fileWidthNow - 20}
            y={layout.file.y + CARD_HEIGHT / 2}
            from='stale'
            to='holds'
            delay={600}
          />
        </OnStep>
        <StepGate
          from={4}
          otherwise={<Mark x={layout.file.x + fileWidthNow - 20} y={layout.file.y + CARD_HEIGHT / 2} kind='stale' />}
        >
          {null}
        </StepGate>
        <DiffLines x={layout.diff.x} y={layout.diff.y} width={layout.diff.width} lines={CHANGES} delay={600} />
        <StepGate
          from={4}
          otherwise={
            <FigureText
              x={layout.diff.x + 4}
              y={layout.diff.y + diffHeight(CHANGES.length) + 22}
              kind='note'
              delay={900}
            >
              2 commits after the stamp
            </FigureText>
          }
        >
          <FigureText x={layout.diff.x + 4} y={layout.diff.y + diffHeight(CHANGES.length) + 22} kind='note' delay={900}>
            stamped again at 7c2e4f1
          </FigureText>
        </StepGate>
      </Part>
      <OnArrival actor='agent' stop={0}>
        <ReadSweep {...driftSheet} height={driftHeight} corner={20} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep
          x={layout.diff.x}
          y={layout.file.y}
          width={layout.diff.width}
          height={layout.diff.y + diffHeight(CHANGES.length) - layout.file.y}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <WriteMark
          x={rows.x}
          y={rows.storage}
          width={rows.width}
          height={storageHeight}
          check={{ x: rows.x + rows.width - 34, y: rows.storage + 25 }}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={3}>
        <WriteMark
          x={rows.x}
          y={rows.coverage}
          width={rows.width}
          height={ROW_HEIGHT}
          check={{ x: rows.x + rows.width - 20, y: rows.coverage + ROW_HEIGHT / 2 }}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={4}>
        <Ping x={rows.x + 18} y={rows.drift + ROW_HEIGHT / 2} r={14} colour='holds' />
      </OnArrival>
      <OnArrival actor='agent' stop={REQUEST_STOP}>
        <Ping x={layout.user.x} y={layout.user.y} r={22} />
      </OnArrival>
      <Actor
        id='agent'
        route={layout.route}
        stepStops={STEP_STOPS}
        restStop={REQUEST_STOP}
        rest='stay'
        names={['a7f2']}
      />
    </>
  );
};

export const DriftComesFirst = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
