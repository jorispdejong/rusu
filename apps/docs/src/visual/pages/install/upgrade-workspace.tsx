import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip } from '@/figure/command-chip';
import { PopCheck, ReadSweep, WriteMark } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import { RestCycle } from '@/figure/rest-loop';
import type { Route } from '@/figure/route';
import { StepDim } from '@/figure/step-dim';
import { OnStep, StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';

import { CarriedRow } from './carried-row';

const LABEL =
  'The workspace of an upgrade. rusu upgrade opens _rusu/.upgrade, which git ignores. It holds UPGRADE.md, the report the agent works from, the three versions old, new and local whole, the source’s diff and the project’s diff, and merged, which starts as a copy of new. The agent a7f2 reads the report and both diffs, and builds the merged engine in merged. When the session ends mid-merge, the workspace stays in place, and the next session goes on from merged. The live engine in _rusu/docs stays whole all the while. rusu upgrade --finish swaps merged in, writes the new version into rusu.toml and removes the workspace. rusu upgrade --abort removes the workspace instead and leaves the engine as it was.';

const SUMMARY = 'the merge is built aside; the live engine stays whole until the swap';

const STEPS: FigureStep[] = [
  { text: 'rusu upgrade opened _rusu/.upgrade/, which git ignores' },
  { agent: 'a7f2', text: 'read UPGRADE.md, the report it works from' },
  { agent: 'a7f2', text: 'read both diffs whole, beside old/, new/ and local/' },
  { agent: 'a7f2', text: 'began merged/ as a copy of new/, and merged into it' },
  { text: 'the session ended mid-merge; the workspace stayed in place' },
  { agent: 'a7f2', text: 'went on from merged/ in the next session, and finished it' },
  { agent: 'a7f2', text: 'ran rusu upgrade --finish: merged/ swapped in, then the record' },
  { text: 'or rusu upgrade --abort removes it and leaves the engine as it was' },
];

const STEP_STOPS = [-1, 0, 1, 2, 3, 4, 5, 5];

type Box = { x: number; y: number; width: number; height: number };

type Row = { x: number; y: number; width: number };

type Layout = {
  width: number;
  height: number;
  chip: Point;
  opens: { from: Point; to: Point; via?: Point };
  workspace: Box;
  report: Row;
  versions: Array<Row & { name: string; owner: Owner }>;
  diffs: Array<Row & { name: string; owner: Owner }>;
  merged: Row;
  live: Box;
  docs: Row;
  record: Row;
  endingChip: Point;
  removed: Point;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const WIDE: Layout = {
  width: 940,
  height: 430,
  chip: { x: 300, y: 18 },
  opens: { from: { x: 387, y: 58 }, to: { x: 387, y: 124 } },
  workspace: { x: 16, y: 96, width: 460, height: 290 },
  report: { x: 36, y: 164, width: 420 },
  versions: [
    { name: 'old/', owner: 'engine', x: 36, y: 218, width: 132 },
    { name: 'new/', owner: 'engine', x: 180, y: 218, width: 132 },
    { name: 'local/', owner: 'project', x: 324, y: 218, width: 132 },
  ],
  diffs: [
    { name: 'source.diff', owner: 'engine', x: 36, y: 272, width: 204 },
    { name: 'project.diff', owner: 'project', x: 252, y: 272, width: 204 },
  ],
  merged: { x: 36, y: 326, width: 420 },
  live: { x: 640, y: 150, width: 284, height: 190 },
  docs: { x: 658, y: 218, width: 248 },
  record: { x: 658, y: 268, width: 248 },
  endingChip: { x: 656, y: 70 },
  removed: { x: 246, y: 414 },
  route: {
    from: { x: 980, y: 420 },
    legs: [
      { to: { x: 520, y: 184 }, via: { x: 620, y: 420 } },
      { to: { x: 520, y: 266 }, via: { x: 540, y: 225 } },
      { to: { x: 520, y: 346 }, via: { x: 540, y: 306 } },
      { to: { x: 600, y: 500 }, via: { x: 540, y: 430 } },
      { to: { x: 520, y: 346 }, via: { x: 620, y: 400 } },
      { to: { x: 604, y: 288 }, via: { x: 580, y: 330 }, tag: 'left' },
    ],
    exit: { x: 980, y: 420 },
    exitVia: { x: 760, y: 420 },
  },
  pools: [
    { at: { x: 250, y: 240 }, r: 300, colour: 'mint' },
    { at: { x: 780, y: 240 }, r: 200, colour: 'blue', strength: 0.5 },
    { at: { x: 560, y: 380 }, r: 160, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 740,
  chip: { x: 63, y: 6 },
  opens: { from: { x: 150, y: 46 }, to: { x: 150, y: 96 } },
  workspace: { x: 6, y: 70, width: 304, height: 336 },
  report: { x: 20, y: 138, width: 282 },
  versions: [
    { name: 'old/', owner: 'engine', x: 20, y: 190, width: 90 },
    { name: 'new/', owner: 'engine', x: 116, y: 190, width: 90 },
    { name: 'local/', owner: 'project', x: 212, y: 190, width: 90 },
  ],
  diffs: [
    { name: 'source.diff', owner: 'engine', x: 20, y: 242, width: 282 },
    { name: 'project.diff', owner: 'project', x: 20, y: 294, width: 282 },
  ],
  merged: { x: 20, y: 346, width: 282 },
  live: { x: 20, y: 456, width: 280, height: 190 },
  docs: { x: 36, y: 524, width: 248 },
  record: { x: 36, y: 574, width: 248 },
  endingChip: { x: 30, y: 690 },
  removed: { x: 161, y: 432 },
  route: {
    from: { x: 400, y: 120 },
    legs: [
      { to: { x: 334, y: 158 }, via: { x: 360, y: 130 } },
      { to: { x: 334, y: 268 }, via: { x: 340, y: 210 } },
      { to: { x: 334, y: 366 }, via: { x: 340, y: 320 } },
      { to: { x: 420, y: 440 }, via: { x: 360, y: 420 } },
      { to: { x: 334, y: 366 }, via: { x: 370, y: 400 } },
      { to: { x: 334, y: 600 }, via: { x: 340, y: 480 }, tag: 'below' },
    ],
    exit: { x: 400, y: 700 },
    exitVia: { x: 350, y: 680 },
  },
  pools: [
    { at: { x: 160, y: 260 }, r: 260, colour: 'mint' },
    { at: { x: 160, y: 560 }, r: 170, colour: 'blue', strength: 0.5 },
  ],
};

const versionText = (record: Row, version: string, delay = 0) => (
  <FigureText
    x={record.x + record.width - 16}
    y={record.y + 26}
    kind='mono'
    anchor='end'
    className='fill-ink/70 font-semibold'
    delay={delay}
  >
    {version}
  </FigureText>
);

const mergedNote = (merged: Row, note: string) => (
  <FigureText x={merged.x + merged.width - 16} y={merged.y + 26} kind='note' anchor='end' delay={1300}>
    {note}
  </FigureText>
);

const finishOf = (layout: Layout) => {
  const { merged, docs, record } = layout;
  return (
    <g>
      <CommandChip x={layout.endingChip.x} y={layout.endingChip.y} command='rusu upgrade --finish' />
      <CarriedRow
        from={{ x: merged.x, y: merged.y }}
        to={{ x: docs.x, y: docs.y }}
        width={docs.width}
        name='docs/'
        owner='engine'
        state='holds'
        delay={300}
      />
      <g style={{ animation: 'figure-enter 500ms var(--ease-settle) 1700ms both' }}>
        <rect
          x={record.x + record.width - 74}
          y={record.y + 8}
          width='64'
          height='24'
          rx='8'
          className='fill-surface'
        />
        {versionText(record, '0.4.0')}
      </g>
      <PopCheck x={record.x + record.width - 96} y={record.y + ROW_HEIGHT / 2} delay={1900} />
    </g>
  );
};

const abortOf = (layout: Layout) => (
  <CommandChip x={layout.endingChip.x} y={layout.endingChip.y} command='rusu upgrade --abort' />
);

const removedNote = (layout: Layout) => (
  <FigureText {...layout.removed} kind='note' anchor='middle'>
    the workspace is removed
  </FigureText>
);

const drawingOf = (layout: Layout) => {
  const { report, merged, docs, record, versions, diffs } = layout;
  const band = { x: report.x, y: versions[0]?.y ?? 0, width: report.width };
  const bandBottom = (diffs.at(-1)?.y ?? 0) + ROW_HEIGHT;
  const newRow = versions[1];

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
      <FolderCard {...layout.live} name='_rusu/' note='whole until the swap' delay={100}>
        <FolderRow {...docs} name='docs/' owner='engine' delay={300} />
        <FolderRow {...record} name='rusu.toml' owner='engine' delay={400} />
        <StepGate at={[1, 2, 3, 4, 5, 6, 8]}>{versionText(record, '0.3.0', 500)}</StepGate>
      </FolderCard>
      <Part steps={[1]}>
        <CommandChip x={layout.chip.x} y={layout.chip.y} command='rusu upgrade' delay={100} />
        <Flow {...layout.opens} owner='engine' delay={300} />
      </Part>
      <StepDim at={[7, 8]}>
        <FolderCard {...layout.workspace} name='_rusu/.upgrade/' note='ignored by git' delay={400} steps={[1]}>
          <FolderRow {...report} name='UPGRADE.md' owner='engine' note='the report' delay={600} />
          {versions.map((version, order) => (
            <FolderRow key={version.name} {...version} delay={700 + order * 90} />
          ))}
          {diffs.map((diff, order) => (
            <FolderRow key={diff.name} {...diff} delay={980 + order * 90} />
          ))}
        </FolderCard>
        <Part steps={[4]}>
          {newRow && (
            <CarriedRow
              from={{ x: newRow.x, y: newRow.y }}
              to={{ x: merged.x, y: merged.y }}
              width={merged.width}
              name='merged/'
              owner='agent'
            />
          )}
          <StepGate from={6} otherwise={mergedNote(merged, 'half built')}>
            {mergedNote(merged, 'built')}
          </StepGate>
        </Part>
      </StepDim>
      <OnStep at={[7]}>
        {finishOf(layout)}
        {removedNote(layout)}
      </OnStep>
      <OnStep at={[8]}>
        {abortOf(layout)}
        {removedNote(layout)}
      </OnStep>
      <RestCycle
        everyMs={5600}
        items={[<g key='finish'>{finishOf(layout)}</g>, <g key='abort'>{abortOf(layout)}</g>]}
      />
      <OnArrival actor='agent' stop={0}>
        <ReadSweep x={report.x} y={report.y} width={report.width} height={ROW_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep {...band} height={bandBottom - band.y} />
      </OnArrival>
      <OnArrival actor='agent' stop={4}>
        <WriteMark
          x={merged.x}
          y={merged.y}
          width={merged.width}
          height={ROW_HEIGHT}
          check={{ x: merged.x + merged.width - 104, y: merged.y + ROW_HEIGHT / 2 }}
        />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={['a7f2']} />
    </>
  );
};

export const UpgradeWorkspace = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
