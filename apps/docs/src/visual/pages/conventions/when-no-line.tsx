import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Choice } from '@/figure/choice';
import { CommandChip, chipWidth } from '@/figure/command-chip';
import { Flash, Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Mark } from '@/figure/flip';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Part } from '@/figure/part';
import { Place } from '@/figure/place';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { RestCycle } from '@/figure/rest-loop';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { User } from '@/figure/user';

import { MomentNote, type MomentText } from './moment-note';
import { TRIGGER_HEIGHT, TriggerRow } from './trigger-row';

const LABEL =
  'Two agents, each about to write code that no line of PROJECT.md names. The fixed line of the Conventions section sends each to the library, which it lists with rusu library list. For FastAPI a template fits: the agent asks the user, yes or no, and on a yes reads the template with rusu library show and writes it into the _rusu folder. For Go no template fits: the agent asks whether to research one, and on a yes follows CREATE_NEW_CONVENTIONS.md, researches the Go docs online and writes the convention itself. On a no nothing is written. Both paths end in one line in PROJECT.md and one file in the conventions folder.';

const SUMMARY = 'a missing line is the signal; a template or research, and always a yes first';

const STEPS: FigureStep[] = [
  { agent: 'a7f2', text: 'was about to write FastAPI code, and no line names it' },
  { agent: 'a7f2', text: 'the fixed line sent it to rusu library list; a template fits' },
  { agent: 'a7f2', text: 'asked the user whether to take it; the answer was yes' },
  { agent: 'a7f2', text: 'read it with rusu library show and wrote it in' },
  { agent: '3c9e', text: 'was about to write Go code, and no line names it' },
  { agent: '3c9e', text: 'listed the library; no template fits' },
  { agent: '3c9e', text: 'asked whether to research one; the answer was yes' },
  { agent: '3c9e', text: 'followed CREATE_NEW_CONVENTIONS.md, researched online, wrote it in' },
];

const TEMPLATE_STOP = { moment: 0, fixed: 1, library: 2, user: 3, show: 4, folder: 5 };
const RESEARCH_STOP = { moment: 0, fixed: 1, library: 2, user: 3, create: 4, docs: 5, folder: 6 };

const TEMPLATE_STOPS = [1, 2, 3, 5, ABSENT, ABSENT, ABSENT, ABSENT];
const RESEARCH_STOPS = [ABSENT, ABSENT, ABSENT, ABSENT, 1, 2, 3, 6];

const TEMPLATE_NAMES = ['a7f2', 'e41b', 'c2d7'];
const RESEARCH_NAMES = ['3c9e', '9b05', '51fa'];

const LIST = 'rusu library list';
const SHOW = 'rusu library show';
const CREATE = 'CREATE_NEW_CONVENTIONS.md';
const DOCS = 'Go docs';

const STACKED_TURN_MS = 5200;

const FASTAPI = 'write FastAPI code';
const GO = 'write Go code';

const momentsOf = (text: string): MomentText[] => [
  { kind: 'type', text },
  ...Array.from({ length: 6 }, () => ({ kind: 'stand' as const, text })),
];

const LIBRARY = ['python-fastapi.md', 'supabase.md', 'playwright.md', 'langsmith.md'];

const OUTCOMES = [
  { trigger: 'when using FastAPI', file: 'python-fastapi.md', step: 4 },
  { trigger: 'when writing Go', file: 'go.md', step: 8 },
];

type Box = { x: number; y: number; width: number; height: number };

type Layout = {
  width: number;
  height: number;
  moments: [Point, Point];
  momentWidth: number;
  manual: Box & { rows: number[]; rowX: number; rowWidth: number };
  list: Point;
  library: Box & { rows: number[]; rowX: number; rowWidth: number; none: Point };
  user: Point;
  choice: Point;
  noNote: Point & { anchor: 'middle' | 'end'; lines: string[] };
  show: Point;
  create: Point;
  docs: Point;
  folder: Box;
  outcome: { x: number; width: number; lineCaps?: Point; fileCaps?: Point; lines: number[]; files: number[] };
  flows: {
    fixed: { from: Point; to: Point; via: Point };
    template: Array<{ from: Point; to: Point; via: Point }>;
    research: Array<{ from: Point; to: Point; via: Point }>;
  };
  templateRoute: Route;
  researchRoute: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue' }>;
};

const SHEET_WIDE = { x: 18, y: 112, width: 232, height: 206 };

const WIDE: Layout = {
  width: 940,
  height: 480,
  moments: [
    { x: 18, y: 22 },
    { x: 18, y: 340 },
  ],
  momentWidth: 232,
  manual: { ...SHEET_WIDE, rows: [166, 212, 258], rowX: 34, rowWidth: 200 },
  list: { x: 282, y: 40 },
  library: {
    x: 282,
    y: 100,
    width: 234,
    height: 290,
    rows: [158, 204, 250, 296],
    rowX: 294,
    rowWidth: 210,
    none: { x: 300, y: 368 },
  },
  user: { x: 598, y: 236 },
  choice: { x: 552, y: 290 },
  noNote: { x: 598, y: 346, anchor: 'middle', lines: ['no: nothing is written'] },
  show: { x: 548, y: 40 },
  create: { x: 470, y: 420 },
  docs: { x: 760, y: 420 },
  folder: { x: 720, y: 108, width: 206, height: 292 },
  outcome: {
    x: 732,
    width: 182,
    lineCaps: { x: 738, y: 166 },
    fileCaps: { x: 738, y: 290 },
    lines: [180, 226],
    files: [302, 348],
  },
  flows: {
    fixed: { from: { x: 250, y: 278 }, to: { x: 290, y: 84 }, via: { x: 262, y: 120 } },
    template: [
      { from: { x: 612, y: 216 }, to: { x: 640, y: 86 }, via: { x: 642, y: 150 } },
      { from: { x: 700, y: 84 }, to: { x: 714, y: 200 }, via: { x: 706, y: 146 } },
    ],
    research: [
      { from: { x: 602, y: 360 }, to: { x: 640, y: 416 }, via: { x: 616, y: 400 } },
      { from: { x: 737, y: 442 }, to: { x: 756, y: 442 }, via: { x: 746, y: 436 } },
      { from: { x: 830, y: 418 }, to: { x: 830, y: 396 }, via: { x: 836, y: 408 } },
    ],
  },
  templateRoute: {
    from: { x: 150, y: 110 },
    legs: [
      { to: { x: 258, y: 58 }, via: { x: 230, y: 100 } },
      { to: { x: 244, y: 278 }, via: { x: 290, y: 160 } },
      { to: { x: 522, y: 178 }, via: { x: 390, y: 200 } },
      { to: { x: 562, y: 216 }, via: { x: 540, y: 190 } },
      { to: { x: 772, y: 60 }, via: { x: 660, y: 120 }, tag: 'below' },
      { to: { x: 714, y: 200 }, via: { x: 780, y: 130 }, tag: 'left' },
    ],
  },
  researchRoute: {
    from: { x: 150, y: 430 },
    legs: [
      { to: { x: 258, y: 376 }, via: { x: 230, y: 420 } },
      { to: { x: 244, y: 278 }, via: { x: 280, y: 330 } },
      { to: { x: 522, y: 340 }, via: { x: 390, y: 260 } },
      { to: { x: 562, y: 256 }, via: { x: 540, y: 310 } },
      { to: { x: 742, y: 442 }, via: { x: 640, y: 380 }, tag: 'above' },
      { to: { x: 830, y: 412 }, via: { x: 790, y: 400 }, tag: 'left' },
      { to: { x: 714, y: 322 }, via: { x: 760, y: 380 }, tag: 'left' },
    ],
  },
  pools: [
    { at: { x: 150, y: 240 }, r: 260, colour: 'cyan' },
    { at: { x: 760, y: 260 }, r: 280, colour: 'mint' },
  ],
};

const SHEET_TALL = { x: 16, y: 96, width: 328, height: 152 };

const TALL: Layout = {
  width: 360,
  height: 760,
  moments: [
    { x: 6, y: 8 },
    { x: 182, y: 8 },
  ],
  momentWidth: 172,
  manual: { ...SHEET_TALL, rows: [148, 194], rowX: 32, rowWidth: 296 },
  list: { x: 16, y: 264 },
  library: {
    x: 16,
    y: 318,
    width: 236,
    height: 178,
    rows: [374, 420],
    rowX: 26,
    rowWidth: 216,
    none: { x: 30, y: 484 },
  },
  user: { x: 306, y: 336 },
  choice: { x: 262, y: 396 },
  noNote: { x: 306, y: 456, anchor: 'middle', lines: ['no: nothing', 'is written'] },
  show: { x: 16, y: 506 },
  create: { x: 16, y: 558 },
  docs: { x: 244, y: 506 },
  folder: { x: 4, y: 612, width: 352, height: 142 },
  outcome: { x: 16, width: 328, lines: [652], files: [698] },
  flows: {
    fixed: { from: { x: 312, y: 214 }, to: { x: 238, y: 284 }, via: { x: 304, y: 270 } },
    template: [{ from: { x: 286, y: 344 }, to: { x: 226, y: 502 }, via: { x: 262, y: 440 } }],
    research: [{ from: { x: 286, y: 604 }, to: { x: 300, y: 662 }, via: { x: 300, y: 636 } }],
  },
  templateRoute: {
    from: { x: 100, y: 92 },
    legs: [
      { to: { x: 150, y: 70 }, via: { x: 130, y: 90 } },
      { to: { x: 330, y: 214 }, via: { x: 250, y: 120 }, tag: 'left' },
      { to: { x: 252, y: 394 }, via: { x: 330, y: 320 }, tag: 'left' },
      { to: { x: 266, y: 316 }, via: { x: 250, y: 350 } },
      { to: { x: 240, y: 526 }, via: { x: 236, y: 440 }, tag: 'right' },
      { to: { x: 330, y: 672 }, via: { x: 250, y: 640 }, tag: 'left' },
    ],
  },
  researchRoute: {
    from: { x: 270, y: 92 },
    legs: [
      { to: { x: 330, y: 70 }, via: { x: 310, y: 90 } },
      { to: { x: 330, y: 214 }, via: { x: 350, y: 140 }, tag: 'left' },
      { to: { x: 252, y: 440 }, via: { x: 330, y: 330 }, tag: 'left' },
      { to: { x: 266, y: 316 }, via: { x: 246, y: 380 } },
      { to: { x: 290, y: 580 }, via: { x: 236, y: 480 }, tag: 'right' },
      { to: { x: 298, y: 498 }, via: { x: 330, y: 540 }, tag: 'right' },
      { to: { x: 330, y: 718 }, via: { x: 352, y: 600 }, tag: 'left' },
    ],
  },
  pools: [
    { at: { x: 160, y: 280 }, r: 260, colour: 'cyan' },
    { at: { x: 180, y: 620 }, r: 240, colour: 'mint' },
  ],
};

const Manual = ({ layout }: { layout: Layout }) => {
  const { manual } = layout;
  const rows = [
    { text: 'when writing Python', isFixed: false },
    { text: 'when designing a screen', isFixed: false },
  ].slice(0, manual.rows.length - 1);

  return (
    <Part steps={[1, 5]}>
      <Sheet {...manual} owner='project' name='PROJECT.md' delay={100} />
      {rows.map((row, order) => (
        <TriggerRow
          key={row.text}
          x={manual.rowX}
          y={manual.rows[order] ?? 0}
          width={manual.rowWidth}
          text={row.text}
          delay={250 + order * 80}
        />
      ))}
      <TriggerRow
        x={manual.rowX}
        y={manual.rows.at(-1) ?? 0}
        width={manual.rowWidth}
        text='no line names it'
        isFixed
        delay={420}
      />
    </Part>
  );
};

const Library = ({ layout }: { layout: Layout }) => {
  const { library } = layout;

  return (
    <Part steps={[2, 6]}>
      <CommandChip {...layout.list} command={LIST} delay={100} />
      <Place {...library} name='the library' delay={200} />
      {library.rows.map((y, order) => {
        const name = LIBRARY[order] ?? '';
        const row = (state: 'standing' | 'holds') => (
          <FolderRow
            x={library.rowX}
            y={y}
            width={library.rowWidth}
            name={name}
            owner='engine'
            state={state}
            delay={300 + order * 80}
          />
        );
        return order === 0 ? (
          <StepGate key={name} from={2} otherwise={row('standing')}>
            {row('holds')}
          </StepGate>
        ) : (
          <g key={name}>{row('standing')}</g>
        );
      })}
      <Part steps={[6]}>
        <Mark x={library.none.x + 8} y={library.none.y - 5} kind='open' />
        <FigureText x={library.none.x + 26} y={library.none.y} kind='note'>
          no template for Go
        </FigureText>
      </Part>
    </Part>
  );
};

const Outcomes = ({ layout }: { layout: Layout }) => {
  const { outcome } = layout;
  const isStacked = outcome.lines.length === 1;

  return (
    <>
      {outcome.lineCaps && (
        <FigureText x={outcome.lineCaps.x} y={outcome.lineCaps.y} kind='path' delay={200}>
          PROJECT.md
        </FigureText>
      )}
      {outcome.fileCaps && (
        <FigureText x={outcome.fileCaps.x} y={outcome.fileCaps.y} kind='path' delay={200}>
          conventions/
        </FigureText>
      )}
      {isStacked ? (
        <>
          {OUTCOMES.map((written, order) => (
            <StepGate key={written.file} at={order === 0 ? [4, 5, 6, 7] : [8]}>
              <OutcomeRows layout={layout} written={written} index={0} />
            </StepGate>
          ))}
          <RestCycle
            everyMs={STACKED_TURN_MS}
            items={OUTCOMES.map(written => (
              <OutcomeRows key={written.file} layout={layout} written={written} index={0} />
            ))}
          />
        </>
      ) : (
        OUTCOMES.map((written, order) => (
          <OutcomeRows key={written.file} layout={layout} written={written} index={order} />
        ))
      )}
    </>
  );
};

interface OutcomeRowsProps {
  layout: Layout;
  written: (typeof OUTCOMES)[number];
  index: number;
}

const OutcomeRows = ({ layout, written, index }: OutcomeRowsProps) => {
  const { outcome } = layout;

  return (
    <>
      <TriggerRow
        x={outcome.x}
        y={outcome.lines[index] ?? 0}
        width={outcome.width}
        text={written.trigger}
        isTyped
        delay={150}
        steps={[written.step]}
      />
      <FolderRow
        x={outcome.x}
        y={outcome.files[index] ?? 0}
        width={outcome.width}
        name={written.file}
        owner='project'
        delay={500}
        steps={[written.step]}
      />
    </>
  );
};

interface PathArrivalsProps {
  layout: Layout;
  actor: string;
  stops: { fixed: number; library: number; user: number; folder: number };
  outcome: number;
  isMatch: boolean;
}

const PathArrivals = ({ layout, actor, stops, outcome, isMatch }: PathArrivalsProps) => {
  const { manual, library, choice } = layout;
  const index = layout.outcome.lines.length === 1 ? 0 : outcome;
  const firstRow = library.rows[0] ?? 0;
  const lastRow = library.rows.at(-1) ?? 0;

  return (
    <>
      <OnArrival actor={actor} stop={stops.fixed}>
        <Flash x={manual.rowX} y={manual.rows.at(-1) ?? 0} width={manual.rowWidth} height={TRIGGER_HEIGHT} />
      </OnArrival>
      <OnArrival actor={actor} stop={stops.library}>
        <ReadSweep
          x={library.rowX}
          y={firstRow}
          width={library.rowWidth}
          height={(isMatch ? firstRow : lastRow) + ROW_HEIGHT - firstRow}
        />
      </OnArrival>
      <OnArrival actor={actor} stop={stops.user}>
        <Ping x={choice.x + 23} y={choice.y + 16} r={20} colour='holds' />
      </OnArrival>
      <OnArrival actor={actor} stop={stops.folder}>
        <Ping
          x={layout.outcome.x + 8}
          y={(layout.outcome.lines[index] ?? 0) + TRIGGER_HEIGHT / 2}
          r={16}
          colour='holds'
        />
        <Ping
          x={layout.outcome.x + 15}
          y={(layout.outcome.files[index] ?? 0) + ROW_HEIGHT / 2}
          r={16}
          colour='holds'
          delay={250}
        />
      </OnArrival>
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { flows } = layout;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <MomentNote
        {...layout.moments[0]}
        width={layout.momentWidth}
        actor='template'
        byStop={momentsOf(FASTAPI)}
        still={FASTAPI}
        steps={[1, 2, 3, 4]}
      />
      <MomentNote
        {...layout.moments[1]}
        width={layout.momentWidth}
        actor='research'
        byStop={momentsOf(GO)}
        still={GO}
        steps={[5, 6, 7, 8]}
      />
      <Manual layout={layout} />
      <Flow {...flows.fixed} owner='engine' delay={300} steps={[2, 6]} />
      <Library layout={layout} />
      <Part steps={[3, 7]}>
        <User x={layout.user.x} y={layout.user.y} label='the user' delay={100} />
        <Choice x={layout.choice.x} y={layout.choice.y} delay={250} />
        {layout.noNote.lines.map((line, order) => (
          <FigureText
            key={line}
            x={layout.noNote.x}
            y={layout.noNote.y + order * 20}
            kind='note'
            anchor={layout.noNote.anchor}
            delay={400}
          >
            {line}
          </FigureText>
        ))}
      </Part>
      <Part steps={[4]}>
        <CommandChip {...layout.show} command={SHOW} delay={100} />
        {flows.template.map((flow, order) => (
          <Flow key={order} {...flow} owner='agent' delay={300 + order * 300} />
        ))}
      </Part>
      <Part steps={[8]}>
        <FileCard {...layout.create} name={CREATE} owner='engine' delay={100} />
        <FileCard {...layout.docs} name={DOCS} owner='outside' delay={250} />
        {flows.research.map((flow, order) => (
          <Flow key={order} {...flow} owner='agent' delay={300 + order * 300} />
        ))}
      </Part>
      <FolderCard {...layout.folder} name='_rusu/' delay={200} steps={[4, 8]}>
        <Outcomes layout={layout} />
      </FolderCard>
      <PathArrivals layout={layout} actor='template' stops={TEMPLATE_STOP} outcome={0} isMatch />
      <PathArrivals layout={layout} actor='research' stops={RESEARCH_STOP} outcome={1} isMatch={false} />
      <OnArrival actor='template' stop={TEMPLATE_STOP.show}>
        <ReadSweep {...layout.show} width={chipWidth(SHOW)} height={40} corner={20} />
      </OnArrival>
      <OnArrival actor='research' stop={RESEARCH_STOP.create}>
        <ReadSweep {...layout.create} width={fileWidth(CREATE)} height={44} corner={13} />
      </OnArrival>
      <OnArrival actor='research' stop={RESEARCH_STOP.docs}>
        <ReadSweep {...layout.docs} width={fileWidth(DOCS)} height={44} corner={13} />
      </OnArrival>
      <Actor id='template' route={layout.templateRoute} stepStops={TEMPLATE_STOPS} names={TEMPLATE_NAMES} />
      <Actor id='research' route={layout.researchRoute} stepStops={RESEARCH_STOPS} names={RESEARCH_NAMES} />
    </>
  );
};

export const WhenNoLine = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
