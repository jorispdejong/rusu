import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow, Track } from '@/figure/flow';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { APPEAR, FADE, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { type Route, routeLine } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { SHEET_HEAD } from '@/figure/sheet-layout';
import type { FigureStep } from '@/figure/step-rail';
import { TypedLine, typingMs } from '@/figure/typed-line';

import { Chip, type ChipSpec, type PlacedChip, packChips, packedHeight } from './chip';

const LABEL =
  'The project manual, PROJECT.md, read top to bottom by an agent. It opens with one sentence that says what the project is, and a link to the root plan, plans/README.md. Then come sections the project chooses for itself, such as Working a plan, Git and The stack. Two sections are named by the engine: Checks, with the check of each area, and Conventions, with one line per convention. Each line names a moment and a file in _rusu/conventions/: when writing Rust, read rust-best-practices.md; when writing TypeScript, read typescript-best-practices.md; when changing the workspace, read workspace.md; when writing React, read typescript-react.md. The agent is writing TypeScript, so it follows that one line to its file.';

const SUMMARY = 'one opening line, sections the project chooses, and two the engine names';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'read what the project is, and the link to its root plan' },
  { agent: 'a7f2', text: 'read the sections the project chose for itself' },
  { agent: 'a7f2', text: 'read Checks, the check of each area' },
  { agent: 'a7f2', text: 'read Conventions, one line for each moment' },
  { agent: 'a7f2', text: 'its moment came: it is writing TypeScript' },
  { agent: 'a7f2', text: 'followed that line to typescript-best-practices.md' },
];

const STEP_STOPS = [0, 1, 2, 3, 4, 5];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa', '0e8c', 'd36a'];

const OWN_SECTIONS: ChipSpec[] = [
  { name: 'Working a plan', kind: 'heading' },
  { name: 'Git', kind: 'heading' },
  { name: 'The stack', kind: 'heading' },
];

const CONVENTIONS = [
  { when: 'when writing Rust', file: 'rust-best-practices.md' },
  { when: 'when writing TypeScript', file: 'typescript-best-practices.md' },
  { when: 'when changing the workspace', file: 'workspace.md' },
  { when: 'when writing React', file: 'typescript-react.md' },
];

const FIRING = 1;

const ROOT_PLAN = 'plans/README.md';

const SECTION_INSET = 18;
const LANE_INSET = 24;
const LANE_ROOM = 44;
const LINE_INDENT = 16;
const LABEL_DROP = 30;
const LABEL_LIFT = 13;
const ROW_GAP = 8;
const FILE_HEIGHT = 44;
const FILE_GAP = 8;
const SHEET_FOOT = 16;

type Box = { x: number; y: number; width: number; height: number };

type ConventionLine = Box & { when: string; file: string; fileAt?: Point };

type Layout = {
  width: number;
  height: number;
  manual: Box;
  manualNote?: string;
  conventionsNote: string;
  lane: number;
  rowX: number;
  rowWidth: number;
  opening: number;
  ownLabel: number;
  own: PlacedChip[];
  ownBox: Box;
  fixedLabel: number;
  checks: number;
  conventions: number;
  lines: ConventionLine[];
  hasFileColumn: boolean;
  folderLabel?: Point;
  rootPlan: Point;
  toRootPlan: { from: Point; to: Point; via: Point };
  opened: Point;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength?: number }>;
};

type Frame = {
  manual: { x: number; y: number; width: number };
  lineHeight: number;
  lineGap: number;
};

const frameOf = ({ manual, lineHeight, lineGap }: Frame) => {
  const lane = manual.x + manual.width - LANE_INSET;
  const rowX = manual.x + SECTION_INSET;
  const rowWidth = manual.width - SECTION_INSET - LANE_ROOM;
  const opening = manual.y + SHEET_HEAD + 10;
  const ownLabel = opening + ROW_HEIGHT + LABEL_DROP;
  const ownOrigin = { x: rowX, y: ownLabel + LABEL_LIFT };
  const own = packChips(OWN_SECTIONS, ownOrigin, rowWidth);
  const ownHeight = packedHeight(own, ownOrigin);
  const fixedLabel = ownOrigin.y + ownHeight + LABEL_DROP;
  const checks = fixedLabel + LABEL_LIFT;
  const conventions = checks + ROW_HEIGHT + ROW_GAP;
  const firstLine = conventions + ROW_HEIGHT + 8;
  const lines = CONVENTIONS.map((convention, order) => ({
    ...convention,
    x: rowX + LINE_INDENT,
    y: firstLine + order * (lineHeight + lineGap),
    width: rowWidth - LINE_INDENT,
    height: lineHeight,
  }));
  const last = lines.at(-1) ?? { y: firstLine, height: 0 };
  const height = last.y + last.height + SHEET_FOOT - manual.y;
  return {
    manual: { ...manual, height },
    lane,
    rowX,
    rowWidth,
    opening,
    ownLabel,
    own,
    ownBox: { x: rowX - 4, y: ownOrigin.y - 4, width: rowWidth + 8, height: ownHeight + 8 },
    fixedLabel,
    checks,
    conventions,
    lines,
  };
};

const middle = (box: Box): number => box.y + box.height / 2;

const stopsOf = (frame: ReturnType<typeof frameOf>): Point[] => [
  { x: frame.lane, y: frame.opening + ROW_HEIGHT / 2 },
  { x: frame.lane, y: frame.ownBox.y + frame.ownBox.height / 2 },
  { x: frame.lane, y: frame.checks + ROW_HEIGHT / 2 },
  { x: frame.lane, y: frame.conventions + ROW_HEIGHT / 2 },
  { x: frame.lane, y: middle(frame.lines[FIRING]!) },
];

const laneLegs = (stops: Point[]) =>
  stops.map((to, order) => ({ to, via: { x: to.x + (order % 2 === 0 ? 10 : -10), y: to.y - 30 } }));

const wideLayout = (): Layout => {
  const frame = frameOf({ manual: { x: 56, y: 14, width: 470 }, lineHeight: 26, lineGap: 5 });
  const fileX = 604;
  const filesTop = frame.checks + 14;
  const lines = frame.lines.map((line, order) => ({
    ...line,
    fileAt: { x: fileX, y: filesTop + order * (FILE_HEIGHT + FILE_GAP) },
  }));
  const firingFile = lines[FIRING]!.fileAt;
  const stops = stopsOf(frame);
  const rootPlan = { x: fileX, y: frame.opening - 2 };
  return {
    ...frame,
    width: 940,
    height: 480,
    manualNote: 'every session',
    conventionsNote: 'one line per moment',
    lines,
    hasFileColumn: true,
    folderLabel: { x: fileX + 4, y: filesTop - 14 },
    rootPlan,
    toRootPlan: {
      from: { x: frame.rowX + frame.rowWidth, y: frame.opening + ROW_HEIGHT / 2 },
      to: { x: fileX, y: rootPlan.y + FILE_HEIGHT / 2 },
      via: { x: 560, y: frame.opening + ROW_HEIGHT / 2 },
    },
    opened: firingFile,
    route: {
      from: { x: frame.lane, y: -40 },
      legs: [
        ...laneLegs(stops),
        {
          to: { x: firingFile.x - 20, y: firingFile.y + FILE_HEIGHT / 2 },
          via: { x: 556, y: firingFile.y + 40 },
          tag: 'above',
        },
      ],
      exit: { x: 1000, y: 470 },
      exitVia: { x: 760, y: 470 },
    },
    pools: [
      { at: { x: 300, y: 250 }, r: 300, colour: 'mint' },
      { at: { x: 760, y: 320 }, r: 240, colour: 'cyan', strength: 0.8 },
      { at: { x: 300, y: 400 }, r: 180, colour: 'blue', strength: 0.4 },
    ],
  };
};

const tallLayout = (): Layout => {
  const rootPlan = { x: 348 - fileWidth(ROOT_PLAN), y: 12 };
  const frame = frameOf({ manual: { x: 12, y: 76, width: 336 }, lineHeight: 47, lineGap: 4 });
  const stops = stopsOf(frame);
  const manualBottom = frame.manual.y + frame.manual.height;
  const opened = { x: 24, y: manualBottom + 26 };
  const openedEnd = { x: opened.x + fileWidth(CONVENTIONS[FIRING]!.file), y: opened.y };
  return {
    ...frame,
    width: 360,
    height: opened.y + FILE_HEIGHT + 24,
    hasFileColumn: false,
    rootPlan,
    toRootPlan: {
      from: { x: frame.rowX + frame.rowWidth, y: frame.opening + ROW_HEIGHT / 2 },
      to: { x: rootPlan.x + fileWidth(ROOT_PLAN), y: rootPlan.y + FILE_HEIGHT / 2 },
      via: { x: 380, y: 70 },
    },
    opened,
    conventionsNote: 'a line each',
    route: {
      from: { x: 400, y: frame.opening - 20 },
      legs: [
        ...laneLegs(stops),
        { to: { x: openedEnd.x - 26, y: opened.y }, via: { x: frame.lane + 6, y: manualBottom + 6 }, tag: 'left' },
      ],
      exit: { x: -40, y: opened.y + 120 },
      exitVia: { x: 60, y: opened.y + 90 },
    },
    pools: [
      { at: { x: 180, y: 240 }, r: 240, colour: 'mint' },
      { at: { x: 180, y: 520 }, r: 220, colour: 'cyan', strength: 0.8 },
      { at: { x: 180, y: 380 }, r: 160, colour: 'blue', strength: 0.4 },
    ],
  };
};

const WIDE = wideLayout();

const TALL = tallLayout();

interface GroupLabelProps {
  layout: Layout;
  y: number;
  caps: string;
  note: string;
  isEngine?: boolean;
  delay: number;
}

const GroupLabel = ({ layout, y, caps, note, isEngine = false, delay }: GroupLabelProps) => (
  <>
    <FigureText x={layout.rowX + 4} y={y} kind='caps' delay={delay}>
      {caps}
    </FigureText>
    <FigureText
      x={layout.rowX + layout.rowWidth - 4}
      y={y}
      kind='note'
      anchor='end'
      className={isEngine ? 'fill-blue' : undefined}
      delay={delay}
    >
      {note}
    </FigureText>
  </>
);

interface LineProps {
  line: ConventionLine;
  withFile: boolean;
  delay: number;
}

const Line = ({ line, withFile, delay }: LineProps) => (
  <g className={FADE} style={at(delay)}>
    <rect
      x={line.x}
      y={line.y}
      width={line.width}
      height={line.height}
      rx='9'
      className='fill-cyan/[0.07] dark:fill-cyan/[0.1]'
    />
    <rect x={line.x + 9} y={line.y + 8} width='3' height={line.height - 16} rx='1.5' className='fill-cyan' />
    <TypedLine x={line.x + 22} y={line.y + 18} text={line.when} look='text' delay={delay + 150} />
    {withFile && (
      <FigureText x={line.x + 22} y={line.y + 40} kind='path' delay={delay + 150 + typingMs(line.when)}>
        {line.file}
      </FigureText>
    )}
  </g>
);

const Firing = ({ line }: { line: ConventionLine }) => (
  <rect
    x={line.x - 3}
    y={line.y - 3}
    width={line.width + 6}
    height={line.height + 6}
    rx='11'
    strokeWidth='1.6'
    className='fill-coral/[0.06] stroke-coral'
  />
);

const drawingOf = (layout: Layout) => {
  const { manual, lines } = layout;
  const firing = lines[FIRING]!;
  const lineFrom = (line: ConventionLine): Point => ({ x: line.x + line.width, y: middle(line) });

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
      <Track d={routeLine(layout.route)} owner='agent' comets={2} periodMs={9000} isDashed delay={600} />
      <Sheet hasGlow {...manual} name='PROJECT.md' owner='project' note={layout.manualNote} delay={100}>
        <FolderRow
          x={layout.rowX}
          y={layout.opening}
          width={layout.rowWidth}
          name='Rusu'
          note='what it is, in one sentence'
          owner='project'
          nameKind='heading'
          delay={300}
          steps={[1]}
        />
        <Part steps={[2]}>
          <GroupLabel layout={layout} y={layout.ownLabel} caps="the project's own" note='it chooses' delay={200} />
          {layout.own.map((chip, order) => (
            <Chip key={chip.name} chip={chip} owner='project' delay={300 + order * 120} />
          ))}
        </Part>
        <Part steps={[3, 4]}>
          <GroupLabel
            layout={layout}
            y={layout.fixedLabel}
            caps='fixed'
            note='named by the engine'
            isEngine
            delay={200}
          />
        </Part>
        <FolderRow
          x={layout.rowX}
          y={layout.checks}
          width={layout.rowWidth}
          name='Checks'
          note='the check of each area'
          owner='project'
          nameKind='heading'
          delay={350}
          steps={[3]}
        />
        <FolderRow
          x={layout.rowX}
          y={layout.conventions}
          width={layout.rowWidth}
          name='Conventions'
          note={layout.conventionsNote}
          owner='project'
          nameKind='heading'
          delay={350}
          steps={[4, 5, 6]}
        />
        <Part steps={[4, 5, 6]}>
          {lines.map((line, order) => (
            <Line key={line.file} line={line} withFile={!layout.hasFileColumn} delay={600 + order * 650} />
          ))}
        </Part>
      </Sheet>
      <Part steps={[1]}>
        <Flow {...layout.toRootPlan} owner='project' delay={500} />
        <FileCard
          x={layout.rootPlan.x}
          y={layout.rootPlan.y}
          name={ROOT_PLAN}
          owner='project'
          note={layout.hasFileColumn ? 'the root plan' : undefined}
          delay={300}
        />
      </Part>
      {layout.hasFileColumn && (
        <Part steps={[4, 5, 6]}>
          {layout.folderLabel && (
            <FigureText x={layout.folderLabel.x} y={layout.folderLabel.y} kind='path' delay={400}>
              _rusu/conventions/
            </FigureText>
          )}
          {lines.map((line, order) => (
            <g key={line.file}>
              <g opacity={order === FIRING ? 1 : 0.55}>
                <Flow
                  from={lineFrom(line)}
                  to={{ x: line.fileAt!.x, y: line.fileAt!.y + FILE_HEIGHT / 2 }}
                  via={{ x: (line.x + line.width + line.fileAt!.x) / 2 + 10, y: middle(line) }}
                  owner='project'
                  width={1.6}
                  phase={order * 600}
                  delay={900 + order * 650}
                />
              </g>
              <FileCard
                x={line.fileAt!.x}
                y={line.fileAt!.y}
                name={line.file}
                owner='project'
                delay={700 + order * 650}
              />
            </g>
          ))}
        </Part>
      )}
      <Part steps={[5, 6]}>
        <g className={APPEAR} style={at(0)}>
          <Firing line={firing} />
        </g>
      </Part>
      {!layout.hasFileColumn && (
        <Part steps={[6]}>
          <Flow
            from={{ x: layout.lane, y: middle(firing) }}
            to={{ x: layout.opened.x + 40, y: layout.opened.y }}
            via={{ x: layout.lane, y: layout.opened.y - 10 }}
            owner='project'
            delay={200}
          />
          <FileCard x={layout.opened.x} y={layout.opened.y} name={firing.file} owner='project' delay={300} />
        </Part>
      )}
      <OnArrival actor='agent' stop={0}>
        <ReadSweep x={layout.rowX} y={layout.opening} width={layout.rowWidth} height={ROW_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep {...layout.ownBox} />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <ReadSweep x={layout.rowX} y={layout.checks} width={layout.rowWidth} height={ROW_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={3}>
        <ReadSweep
          x={layout.rowX}
          y={layout.conventions}
          width={layout.rowWidth}
          height={(lines.at(-1)?.y ?? 0) + (lines.at(-1)?.height ?? 0) - layout.conventions}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={4}>
        <Ping x={layout.lane} y={middle(firing)} r={16} />
      </OnArrival>
      <OnArrival actor='agent' stop={5}>
        <ReadSweep
          x={layout.opened.x}
          y={layout.opened.y}
          width={fileWidth(firing.file)}
          height={FILE_HEIGHT}
          corner={13}
        />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const WhatProjectMdHolds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
