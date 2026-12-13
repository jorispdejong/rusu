import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Flash, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import type { Route } from '@/figure/route';
import type { FigureStep } from '@/figure/step-rail';

import { MomentNote, type MomentText } from './moment-note';
import { TRIGGER_HEIGHT, TriggerRow, linkEnd } from './trigger-row';

const LABEL =
  'An agent enters through AGENTS.md at the root, which sends it to PROJECT.md in the _rusu folder, as every session does. Beside the rules every agent must know, PROJECT.md holds one line per convention: a trigger and a link to one file in the flat conventions folder. When the agent is about to write Python, the line for Python fires and the agent follows its link to python-best-practices.md. When it is about to add a FastAPI route, that line fires and it opens python-fastapi.md. The other files stay unread.';

const SUMMARY = 'one line per convention; a trigger fires and the agent opens that one file';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'entered through AGENTS.md' },
  { agent: 'a7f2', text: 'read PROJECT.md, as every session does' },
  { agent: 'a7f2', text: 'was about to write Python, and its line fired' },
  { agent: 'a7f2', text: 'followed the link to python-best-practices.md, and only that' },
  { agent: 'a7f2', text: 'was about to add a FastAPI route, and its line fired' },
  { agent: 'a7f2', text: 'followed the link to python-fastapi.md' },
];

const STEP_STOPS = [0, 1, 2, 3, 4, 5];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa'];

const CONVENTIONS = [
  { trigger: 'when writing Python', file: 'python-best-practices.md', fires: 3 },
  { trigger: 'when testing Python', file: 'python-unit-tests.md' },
  { trigger: 'when adding a FastAPI route', file: 'python-fastapi.md', fires: 5 },
  { trigger: 'when designing a screen', file: 'paper.md' },
  { trigger: 'when tracking work', file: 'linear.md' },
] as const;

const FIRST = 0;
const SECOND = 2;

const PYTHON = 'write Python';
const FASTAPI = 'add a FastAPI route';

const MOMENTS: MomentText[] = [
  { kind: 'none' },
  { kind: 'none' },
  { kind: 'type', text: PYTHON },
  { kind: 'stand', text: PYTHON },
  { kind: 'rewrite', before: PYTHON, text: FASTAPI },
  { kind: 'stand', text: FASTAPI },
];

type Link = { side: 'left' | 'right'; via: Point };

type Layout = {
  width: number;
  height: number;
  agents: Point;
  moment: { x: number; y: number; width: number };
  manualFlow: { from: Point; to: Point; via: Point };
  folder: { x: number; y: number; width: number; height: number };
  manual: { caps: Point; note: Point };
  files: { caps: Point; note: Point };
  rows: { x: number; width: number };
  rules: number;
  triggers: { top: number; gap: number };
  fileRows: { x: number; width: number; top: number; gap: number };
  links: Array<Link | null>;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue' }>;
};

const WIDE: Layout = {
  width: 940,
  height: 480,
  agents: { x: 30, y: 52 },
  moment: { x: 22, y: 240, width: 214 },
  manualFlow: { from: { x: 158, y: 74 }, to: { x: 288, y: 87 }, via: { x: 232, y: 52 } },
  folder: { x: 262, y: 14, width: 664, height: 452 },
  manual: { caps: { x: 296, y: 92 }, note: { x: 296, y: 114 } },
  files: { caps: { x: 652, y: 92 }, note: { x: 652, y: 114 } },
  rows: { x: 290, width: 300 },
  rules: 128,
  triggers: { top: 196, gap: 52 },
  fileRows: { x: 648, width: 258, top: 196, gap: 52 },
  links: [
    { side: 'right', via: { x: 610, y: 216 } },
    { side: 'right', via: { x: 610, y: 268 } },
    { side: 'right', via: { x: 610, y: 320 } },
    { side: 'right', via: { x: 610, y: 372 } },
    { side: 'right', via: { x: 610, y: 424 } },
  ],
  route: {
    from: { x: 92, y: 150 },
    legs: [
      { to: { x: 160, y: 74 }, via: { x: 150, y: 130 } },
      { to: { x: 610, y: 148 }, via: { x: 430, y: 60 } },
      { to: { x: 574, y: 216 }, via: { x: 620, y: 186 }, tag: 'above' },
      { to: { x: 640, y: 216 }, via: { x: 607, y: 196 }, tag: 'above' },
      { to: { x: 574, y: 320 }, via: { x: 640, y: 270 }, tag: 'above' },
      { to: { x: 640, y: 320 }, via: { x: 607, y: 300 }, tag: 'above' },
    ],
  },
  pools: [
    { at: { x: 150, y: 330 }, r: 240, colour: 'mint' },
    { at: { x: 760, y: 300 }, r: 280, colour: 'cyan' },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 752,
  agents: { x: 16, y: 20 },
  moment: { x: 158, y: 12, width: 192 },
  manualFlow: { from: { x: 26, y: 68 }, to: { x: 26, y: 156 }, via: { x: 12, y: 112 } },
  folder: { x: 6, y: 104, width: 348, height: 640 },
  manual: { caps: { x: 44, y: 168 }, note: { x: 150, y: 168 } },
  files: { caps: { x: 44, y: 494 }, note: { x: 160, y: 494 } },
  rows: { x: 44, width: 272 },
  rules: 182,
  triggers: { top: 234, gap: 46 },
  fileRows: { x: 44, width: 272, top: 508, gap: 46 },
  links: [{ side: 'left', via: { x: 4, y: 391 } }, null, { side: 'right', via: { x: 362, y: 483 } }, null, null],
  route: {
    from: { x: 78, y: 140 },
    legs: [
      { to: { x: 146, y: 42 }, via: { x: 150, y: 110 } },
      { to: { x: 330, y: 202 }, via: { x: 300, y: 110 } },
      { to: { x: 34, y: 254 }, via: { x: 190, y: 160 }, tag: 'below' },
      { to: { x: 34, y: 528 }, via: { x: 14, y: 391 }, tag: 'below' },
      { to: { x: 300, y: 346 }, via: { x: 120, y: 420 }, tag: 'below' },
      { to: { x: 330, y: 620 }, via: { x: 352, y: 483 }, tag: 'below' },
    ],
  },
  pools: [
    { at: { x: 180, y: 330 }, r: 260, colour: 'mint' },
    { at: { x: 180, y: 640 }, r: 240, colour: 'cyan' },
  ],
};

const rowY = (top: number, gap: number, index: number) => top + index * gap;

const LinkFlow = ({ layout, order, steps }: { layout: Layout; order: number; steps: number[] }) => {
  const link = layout.links[order];
  if (!link) return null;
  const { rows, triggers, fileRows } = layout;
  const lineY = rowY(triggers.top, triggers.gap, order);
  const fileY = rowY(fileRows.top, fileRows.gap, order) + ROW_HEIGHT / 2;
  const from = link.side === 'left' ? { x: rows.x, y: lineY + TRIGGER_HEIGHT / 2 } : linkEnd(rows.x, rows.width, lineY);
  const to =
    link.side === 'left'
      ? { x: fileRows.x - 4, y: fileY }
      : layout.fileRows.x > rows.x + rows.width
        ? { x: fileRows.x - 6, y: fileY }
        : { x: fileRows.x + fileRows.width + 4, y: fileY };

  return <Flow from={from} to={to} via={link.via} owner='project' phase={order * 420} delay={300} steps={steps} />;
};

const drawingOf = (layout: Layout) => {
  const { manual, files, rows, triggers, fileRows } = layout;
  const manualBottom = rowY(triggers.top, triggers.gap, CONVENTIONS.length - 1) + TRIGGER_HEIGHT;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <FileCard
        x={layout.agents.x}
        y={layout.agents.y}
        name='AGENTS.md'
        owner='engine'
        note='at the root'
        delay={150}
        steps={[1]}
      />
      <Flow {...layout.manualFlow} owner='engine' delay={500} steps={[1, 2]} />
      <MomentNote {...layout.moment} actor='agent' byStop={MOMENTS} still={FASTAPI} steps={[3, 4, 5, 6]} />
      <FolderCard {...layout.folder} name='_rusu/' delay={100}>
        <Part steps={[2]}>
          <FigureText x={manual.caps.x} y={manual.caps.y} kind='path' delay={200}>
            PROJECT.md
          </FigureText>
          <FigureText x={manual.note.x} y={manual.note.y} kind='note' delay={260}>
            read in every session
          </FigureText>
          <TriggerRow
            x={rows.x}
            y={layout.rules}
            width={rows.width}
            text='checks, git and commands, in full'
            isFull
            delay={320}
          />
        </Part>
        {CONVENTIONS.map((convention, order) => {
          const fires = 'fires' in convention ? convention.fires : undefined;
          return (
            <TriggerRow
              key={convention.trigger}
              x={rows.x}
              y={rowY(triggers.top, triggers.gap, order)}
              width={rows.width}
              text={convention.trigger}
              delay={400 + order * 90}
              steps={fires ? [2, fires] : [2]}
            />
          );
        })}
        <Part steps={[3]}>
          <FigureText x={files.caps.x} y={files.caps.y} kind='path' delay={100}>
            conventions/
          </FigureText>
          <FigureText x={files.note.x} y={files.note.y} kind='note' delay={160}>
            read when its line fires
          </FigureText>
        </Part>
        {CONVENTIONS.map((convention, order) => {
          const fires = 'fires' in convention ? convention.fires : undefined;
          return (
            <g key={convention.file}>
              <LinkFlow layout={layout} order={order} steps={fires ? [fires, fires + 1] : [3]} />
              <FolderRow
                x={fileRows.x}
                y={rowY(fileRows.top, fileRows.gap, order)}
                width={fileRows.width}
                name={convention.file}
                owner='project'
                delay={200 + order * 80}
                steps={fires ? [3, fires + 1] : [3]}
              />
            </g>
          );
        })}
      </FolderCard>
      <OnArrival actor='agent' stop={0}>
        <ReadSweep x={layout.agents.x} y={layout.agents.y} width={fileWidth('AGENTS.md')} height={44} corner={13} />
      </OnArrival>
      <OnArrival actor='agent' stop={1}>
        <ReadSweep x={rows.x} y={layout.rules} width={rows.width} height={manualBottom - layout.rules} />
      </OnArrival>
      <OnArrival actor='agent' stop={2}>
        <Flash x={rows.x} y={rowY(triggers.top, triggers.gap, FIRST)} width={rows.width} height={TRIGGER_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={3}>
        <ReadSweep
          x={fileRows.x}
          y={rowY(fileRows.top, fileRows.gap, FIRST)}
          width={fileRows.width}
          height={ROW_HEIGHT}
        />
      </OnArrival>
      <OnArrival actor='agent' stop={4}>
        <Flash x={rows.x} y={rowY(triggers.top, triggers.gap, SECOND)} width={rows.width} height={TRIGGER_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={5}>
        <ReadSweep
          x={fileRows.x}
          y={rowY(fileRows.top, fileRows.gap, SECOND)}
          width={fileRows.width}
          height={ROW_HEIGHT}
        />
      </OnArrival>
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const FindingAConvention = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
