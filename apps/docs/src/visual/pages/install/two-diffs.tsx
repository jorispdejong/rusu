import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { CommandChip } from '@/figure/command-chip';
import { type DiffLine, DiffLines, diffHeight } from '@/figure/diff-lines';
import { ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FileCard } from '@/figure/file-card';
import { Flow, Track } from '@/figure/flow';
import { Bracket, Commit, HoldsRing } from '@/figure/history';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool, type PoolColour } from '@/figure/pool';
import type { Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { SHEET_HEAD } from '@/figure/sheet-layout';
import type { FigureStep } from '@/figure/step-rail';

const LABEL =
  'The two diffs. Both start at old, the source at the version the project records, 0.3.0. The source’s diff runs from old to new, the source at 0.4.0, along the commits of the source. It changes a line of the manual. The project’s diff runs from old to local, the engine files in the project now, along the project’s commits. It adds two lines of the project’s own. The point of the last upgrade splits the project’s commits in two: what the project already carried then, and what it edited since. rusu upgrade takes the two diffs, and the agent a7f2 reads both whole before its first edit.';

const SUMMARY = 'both diffs start at old/; the upgrade takes the two';

const STEPS: FigureStep[] = [
  { text: 'both diffs start at old/, the source at the recorded 0.3.0' },
  { text: 'the source’s diff runs from old/ to new/, with its commits' },
  { text: 'the project’s diff runs from old/ to local/, the engine files now' },
  { text: 'the point of the last upgrade splits the project’s commits' },
  { text: 'rusu upgrade takes the two diffs, and nothing else' },
  { agent: 'a7f2', text: 'read both diffs whole before its first edit' },
];

const STEP_STOPS = [-1, -1, -1, -1, -1, 1];

const COMMAND = 'rusu upgrade';

const PANEL_FOOT = 14;
const LINES_GAP = 6;

type Panel = { x: number; y: number; width: number; lines: DiffLine[] };

type Rail = { d: string; beads: Point[] };

type Arc = { from: Point; to: Point; via?: Point };

type Layout = {
  width: number;
  height: number;
  old: Point & { note?: string };
  new: Point & { note?: string };
  local: Point & { note?: string };
  sourceRail: Rail;
  projectRail: Rail & {
    point: Point;
    before: [Point, Point];
    since: [Point, Point];
    labelY: number;
    pointLabel: Point;
  };
  sourcePanel: Panel;
  projectPanel: Panel;
  chip: Point;
  takeSource: Arc;
  takeProject: Arc;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour; strength?: number }>;
};

const panelHeight = (panel: Panel): number => SHEET_HEAD + LINES_GAP + diffHeight(panel.lines.length) + PANEL_FOOT;

const WIDE_SOURCE_LINES: DiffLine[] = [
  { kind: 'keep', text: '## Who decides' },
  { kind: 'remove', text: 'Ask the user about each conflict.' },
  { kind: 'add', text: 'Ask one question for all conflicts.' },
];

const WIDE_PROJECT_LINES: DiffLine[] = [
  { kind: 'keep', text: '## Before you leave' },
  { kind: 'add', text: 'Commit on a task branch only.' },
  { kind: 'add', text: 'Name the branch after its plan.' },
];

const TALL_SOURCE_LINES: DiffLine[] = [
  { kind: 'keep', text: '## Who decides' },
  { kind: 'remove', text: 'Ask about each conflict.' },
  { kind: 'add', text: 'Ask once for all of them.' },
];

const TALL_PROJECT_LINES: DiffLine[] = [
  { kind: 'keep', text: '## Before you leave' },
  { kind: 'add', text: 'Commit on a task branch.' },
  { kind: 'add', text: 'Name it after its plan.' },
];

const WIDE: Layout = {
  width: 940,
  height: 500,
  old: { x: 40, y: 225, note: 'the source at 0.3.0' },
  new: { x: 772, y: 34, note: 'the source at 0.4.0' },
  local: { x: 772, y: 426, note: 'the engine files now' },
  sourceRail: {
    d: 'M 121 247 C 206 247 178 56 280 56 H 766',
    beads: [
      { x: 340, y: 56 },
      { x: 450, y: 56 },
      { x: 560, y: 56 },
      { x: 670, y: 56 },
    ],
  },
  projectRail: {
    d: 'M 121 247 C 206 247 178 448 280 448 H 766',
    beads: [
      { x: 320, y: 448 },
      { x: 395, y: 448 },
      { x: 560, y: 448 },
      { x: 640, y: 448 },
    ],
    point: { x: 478, y: 448 },
    before: [
      { x: 300, y: 474 },
      { x: 415, y: 474 },
    ],
    since: [
      { x: 540, y: 474 },
      { x: 660, y: 474 },
    ],
    labelY: 494,
    pointLabel: { x: 478, y: 494 },
  },
  sourcePanel: { x: 236, y: 88, width: 476, lines: WIDE_SOURCE_LINES },
  projectPanel: { x: 236, y: 258, width: 476, lines: WIDE_PROJECT_LINES },
  chip: { x: 742, y: 227 },
  takeSource: { from: { x: 714, y: 166 }, to: { x: 829, y: 222 }, via: { x: 829, y: 166 } },
  takeProject: { from: { x: 714, y: 330 }, to: { x: 829, y: 272 }, via: { x: 829, y: 330 } },
  route: {
    from: { x: 980, y: 150 },
    legs: [
      { to: { x: 744, y: 118 }, via: { x: 860, y: 120 } },
      { to: { x: 744, y: 384 }, via: { x: 700, y: 250 } },
    ],
    exit: { x: 980, y: 380 },
    exitVia: { x: 860, y: 360 },
  },
  pools: [
    { at: { x: 470, y: 250 }, r: 300, colour: 'mint' },
    { at: { x: 820, y: 250 }, r: 190, colour: 'cyan' },
    { at: { x: 470, y: 60 }, r: 220, colour: 'blue', strength: 0.5 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 620,
  old: { x: 8, y: 8 },
  new: { x: 271, y: 8 },
  local: { x: 271, y: 536 },
  sourceRail: {
    d: 'M 89 30 H 267',
    beads: [
      { x: 130, y: 30 },
      { x: 180, y: 30 },
      { x: 230, y: 30 },
    ],
  },
  projectRail: {
    d: 'M 30 52 V 528 Q 30 558 60 558 H 267',
    beads: [
      { x: 74, y: 558 },
      { x: 112, y: 558 },
      { x: 202, y: 558 },
      { x: 240, y: 558 },
    ],
    point: { x: 157, y: 558 },
    before: [
      { x: 64, y: 580 },
      { x: 122, y: 580 },
    ],
    since: [
      { x: 192, y: 580 },
      { x: 250, y: 580 },
    ],
    labelY: 606,
    pointLabel: { x: 157, y: 530 },
  },
  sourcePanel: { x: 50, y: 70, width: 302, lines: TALL_SOURCE_LINES },
  projectPanel: { x: 50, y: 330, width: 302, lines: TALL_PROJECT_LINES },
  chip: { x: 114, y: 260 },
  takeSource: { from: { x: 201, y: 214 }, to: { x: 201, y: 256 } },
  takeProject: { from: { x: 201, y: 328 }, to: { x: 201, y: 304 } },
  route: {
    from: { x: 400, y: 200 },
    legs: [
      { to: { x: 322, y: 96 }, via: { x: 370, y: 150 }, tag: 'left' },
      { to: { x: 322, y: 356 }, via: { x: 356, y: 226 }, tag: 'left' },
    ],
    exit: { x: 400, y: 470 },
    exitVia: { x: 360, y: 430 },
  },
  pools: [
    { at: { x: 180, y: 300 }, r: 280, colour: 'mint' },
    { at: { x: 200, y: 120 }, r: 170, colour: 'blue', strength: 0.5 },
    { at: { x: 200, y: 420 }, r: 170, colour: 'cyan' },
  ],
};

interface DiffPanelProps {
  panel: Panel;
  name: string;
  owner: 'engine' | 'project';
  note?: string;
  delay: number;
}

const DiffPanel = ({ panel, name, owner, note, delay }: DiffPanelProps) => (
  <Sheet
    x={panel.x}
    y={panel.y}
    width={panel.width}
    height={panelHeight(panel)}
    owner={owner}
    name={name}
    note={note}
    delay={delay}
  >
    <DiffLines
      x={panel.x + 14}
      y={panel.y + SHEET_HEAD + LINES_GAP}
      width={panel.width - 28}
      lines={panel.lines}
      delay={delay + 500}
      stagger={320}
    />
  </Sheet>
);

const drawingOf = (layout: Layout) => {
  const { sourceRail, projectRail, sourcePanel, projectPanel } = layout;
  const isWide = layout.width > 500;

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
        <FileCard {...layout.old} name='old/' owner='engine' note={layout.old.note} delay={100} />
      </Part>
      <Part steps={[2]}>
        <Track d={sourceRail.d} owner='engine' comets={2} periodMs={5200} delay={100} />
        {sourceRail.beads.map((bead, order) => (
          <Commit key={bead.x} {...bead} delay={500 + order * 140} />
        ))}
        <FileCard {...layout.new} name='new/' owner='engine' note={layout.new.note} delay={1000} />
        <DiffPanel
          panel={sourcePanel}
          name='source.diff'
          owner='engine'
          note={isWide ? 'the source’s diff' : undefined}
          delay={400}
        />
      </Part>
      <Part steps={[3]}>
        <Track d={projectRail.d} owner='project' comets={2} periodMs={5600} delay={100} />
        {projectRail.beads.map((bead, order) => (
          <Commit key={bead.x} {...bead} delay={500 + order * 140} />
        ))}
        <FileCard {...layout.local} name='local/' owner='project' note={layout.local.note} delay={1000} />
        <DiffPanel
          panel={projectPanel}
          name='project.diff'
          owner='project'
          note={isWide ? 'the project’s diff' : undefined}
          delay={400}
        />
      </Part>
      <Part steps={[4]}>
        <HoldsRing {...projectRail.point} delay={200} />
        <Commit {...projectRail.point} delay={100} />
        <Bracket
          from={projectRail.before[0]}
          to={projectRail.before[1]}
          label='carried before'
          labelAt={{ x: (projectRail.before[0].x + projectRail.before[1].x) / 2, y: projectRail.labelY }}
          delay={500}
        />
        <Bracket
          from={projectRail.since[0]}
          to={projectRail.since[1]}
          label='edited since'
          labelAt={{ x: (projectRail.since[0].x + projectRail.since[1].x) / 2, y: projectRail.labelY }}
          delay={700}
        />
        <text
          x={projectRail.pointLabel.x}
          y={projectRail.pointLabel.y}
          textAnchor='middle'
          className='fill-ink font-code text-[14px] font-semibold'
        >
          the point
        </text>
      </Part>
      <Part steps={[5]}>
        <Flow {...layout.takeSource} owner='engine' width={2.5} delay={200} />
        <Flow {...layout.takeProject} owner='project' width={2.5} phase={900} delay={350} />
        <CommandChip x={layout.chip.x} y={layout.chip.y} command={COMMAND} delay={500} />
      </Part>
      <OnArrival actor='agent' stop={0}>
        <ReadSweep
          x={sourcePanel.x}
          y={sourcePanel.y}
          width={sourcePanel.width}
          height={panelHeight(sourcePanel)}
          corner={20}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep
          x={projectPanel.x}
          y={projectPanel.y}
          width={projectPanel.width}
          height={panelHeight(projectPanel)}
          corner={20}
        />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={['a7f2']} />
    </>
  );
};

export const TwoDiffs = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
