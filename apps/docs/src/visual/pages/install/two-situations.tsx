import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip } from '@/figure/command-chip';
import { WriteMark } from '@/figure/effects';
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
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'Two situations. rusu upgrade forks on one thing: whether the project edited its copy of the engine. When the copy is untouched, the command swaps the new version in alone, and no agent is needed. When any file was edited, even one, the command opens a workspace, _rusu/.upgrade, and an agent builds the merged engine there. Both ways end in the same step: a whole engine is swapped into _rusu, then the record is written. The agent commits the two together.';

const SUMMARY = 'untouched, the command swaps alone; edited, an agent merges first';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'ran rusu upgrade on the project’s copy of the engine' },
  { text: 'untouched: rusu swaps the new version in alone' },
  { text: 'edited, even one file: rusu opens a workspace instead' },
  { agent: 'a7f2', text: 'built the merged engine in the workspace' },
  { text: 'either way, a whole engine is swapped in, then the record' },
  { agent: 'a7f2', text: 'committed the swap and the record together' },
];

const STEP_STOPS = [0, 0, 0, 1, 2, 2];

const NAMES = ['a7f2'];

type Box = { x: number; y: number; width: number; height: number };

type Arc = { from: Point; to: Point; via?: Point };

type Layout = {
  width: number;
  height: number;
  chip: Point;
  version: { x: number; y: number; width: number };
  workspace: Box;
  merged: { x: number; y: number; width: number; hasNote: boolean };
  folder: Box;
  rows: { x: number; y: number; width: number; gap: number };
  caps: { untouched: Point; edited: Point };
  ending: Point;
  toVersion: Arc;
  versionToFolder: Arc;
  toWorkspace: Arc;
  workspaceToFolder: Arc;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const WIDE_ORBIT = { x: 450, y: 352 };

const WIDE: Layout = {
  width: 940,
  height: 470,
  chip: { x: 16, y: 214 },
  version: { x: 344, y: 66, width: 172 },
  workspace: { x: 300, y: 268, width: 300, height: 156 },
  merged: { x: 322, y: 332, width: 256, hasNote: true },
  folder: { x: 690, y: 128, width: 240, height: 226 },
  rows: { x: 708, y: 196, width: 204, gap: 54 },
  caps: { untouched: { x: 222, y: 70 }, edited: { x: 222, y: 418 } },
  ending: { x: 810, y: 386 },
  toVersion: { from: { x: 104, y: 212 }, to: { x: 338, y: 88 }, via: { x: 120, y: 88 } },
  versionToFolder: { from: { x: 516, y: 88 }, to: { x: 700, y: 214 }, via: { x: 660, y: 88 } },
  toWorkspace: { from: { x: 104, y: 256 }, to: { x: 294, y: 352 }, via: { x: 120, y: 352 } },
  workspaceToFolder: { from: { x: 604, y: 352 }, to: { x: 700, y: 270 }, via: { x: 660, y: 352 } },
  route: {
    from: { x: -40, y: 300 },
    legs: [
      { to: { x: 104, y: 290 }, via: { x: 30, y: 310 } },
      { to: { x: 450, y: 412 }, via: { x: 240, y: 430 }, orbit: WIDE_ORBIT },
      { to: { x: 690, y: 330 }, via: { x: 640, y: 420 } },
    ],
    exit: { x: 980, y: 440 },
    exitVia: { x: 820, y: 440 },
  },
  pools: [
    { at: { x: 810, y: 240 }, r: 260, colour: 'mint' },
    { at: { x: 450, y: 350 }, r: 230, colour: 'cyan' },
    { at: { x: 430, y: 90 }, r: 160, colour: 'blue', strength: 0.35 },
  ],
};

const TALL_ORBIT = { x: 250, y: 214 };

const TALL: Layout = {
  width: 360,
  height: 640,
  chip: { x: 93, y: 10 },
  version: { x: 10, y: 166, width: 120 },
  workspace: { x: 146, y: 104, width: 208, height: 190 },
  merged: { x: 160, y: 194, width: 180, hasNote: false },
  folder: { x: 40, y: 368, width: 280, height: 210 },
  rows: { x: 56, y: 434, width: 248, gap: 54 },
  caps: { untouched: { x: 12, y: 150 }, edited: { x: 164, y: 316 } },
  ending: { x: 180, y: 612 },
  toVersion: { from: { x: 120, y: 50 }, to: { x: 70, y: 160 }, via: { x: 70, y: 70 } },
  versionToFolder: { from: { x: 70, y: 210 }, to: { x: 120, y: 362 }, via: { x: 70, y: 340 } },
  toWorkspace: { from: { x: 240, y: 50 }, to: { x: 250, y: 98 }, via: { x: 250, y: 60 } },
  workspaceToFolder: { from: { x: 250, y: 298 }, to: { x: 240, y: 362 }, via: { x: 250, y: 340 } },
  route: {
    from: { x: 400, y: 20 },
    legs: [
      { to: { x: 288, y: 30 }, via: { x: 340, y: 10 } },
      { to: { x: 250, y: 274 }, via: { x: 340, y: 160 }, orbit: TALL_ORBIT },
      { to: { x: 312, y: 342 }, via: { x: 340, y: 320 } },
    ],
    exit: { x: 420, y: 620 },
    exitVia: { x: 360, y: 560 },
  },
  pools: [
    { at: { x: 180, y: 470 }, r: 240, colour: 'mint' },
    { at: { x: 250, y: 200 }, r: 180, colour: 'cyan' },
    { at: { x: 70, y: 190 }, r: 120, colour: 'blue', strength: 0.35 },
  ],
};

const drawingOf = (layout: Layout) => {
  const { rows } = layout;
  const recordY = rows.y + rows.gap;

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
        <CommandChip x={layout.chip.x} y={layout.chip.y} command='rusu upgrade' delay={100} />
      </Part>
      <Part steps={[2]}>
        <FigureText {...layout.caps.untouched} kind='caps' className='fill-blue' delay={300}>
          untouched
        </FigureText>
        <Flow {...layout.toVersion} owner='engine' width={2.5} delay={400} />
        <FileCard {...layout.version} name='v0.4.0' owner='outside' note='the new version' delay={500} />
        <Flow {...layout.versionToFolder} owner='engine' width={2.5} phase={800} delay={700} />
      </Part>
      <Part steps={[3, 4]}>
        <FigureText
          {...layout.caps.edited}
          kind='caps'
          className='fill-[color-mix(in_oklab,var(--color-coral)_86%,var(--color-ink))]'
          delay={400}
        >
          edited
        </FigureText>
        <Flow {...layout.toWorkspace} owner='agent' width={2.5} phase={400} delay={500} />
        <FolderCard {...layout.workspace} name='_rusu/.upgrade/' delay={600}>
          <FolderRow
            {...layout.merged}
            name='merged/'
            owner='agent'
            note={layout.merged.hasNote ? 'the merged engine' : undefined}
            delay={800}
          />
        </FolderCard>
        <Flow {...layout.workspaceToFolder} owner='agent' width={2.5} phase={1400} delay={900} />
      </Part>
      <Part steps={[5, 6]}>
        <FolderCard {...layout.folder} name='_rusu/' delay={300}>
          <FolderRow x={rows.x} y={rows.y} width={rows.width} name='docs/' owner='engine' note='whole' delay={500} />
          <FolderRow
            x={rows.x}
            y={recordY}
            width={rows.width}
            name='rusu.toml'
            owner='engine'
            state='holds'
            delay={600}
          />
        </FolderCard>
        <FigureText {...layout.ending} kind='note' anchor='middle' delay={900}>
          swapped in, then the record
        </FigureText>
      </Part>
      <OnArrival actor='agent' stop={2}>
        <WriteMark
          x={rows.x}
          y={rows.y}
          width={rows.width}
          height={rows.gap + ROW_HEIGHT}
          check={{ x: rows.x + rows.width - 20, y: recordY + ROW_HEIGHT / 2 }}
        />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const TwoSituations = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
