import type { ReactNode } from 'react';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { Choice } from '@/figure/choice';
import { Flash, Ping, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FileCard, fileWidth } from '@/figure/file-card';
import { Flow } from '@/figure/flow';
import { FolderCard } from '@/figure/folder-card';
import { FolderRow, ROW_HEIGHT } from '@/figure/folder-row';
import { Gate } from '@/figure/gate';
import type { Owner } from '@/figure/owner';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route } from '@/figure/route';
import { Sheet } from '@/figure/sheet';
import { StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { User } from '@/figure/user';

import { OnArrivalOr } from './arrival-or';
import { TRIGGER_HEIGHT, TriggerRow } from './trigger-row';

const LABEL =
  "Three sources on the left: the template python-fastapi.md from the library, the developer's own style guide, and something the user said to remember. An agent carries each one through HOW_TO_WRITE_INSTRUCTIONS.md, drawn as a gate, and writes it into the _rusu folder, where each convention is one line in PROJECT.md and one file in the conventions folder. The template becomes python-fastapi.md with its line. The style guide rewrites python-best-practices.md, where its rule belongs. The words to remember strike ruby-best-practices.md with its line. When a new rule contradicts a convention and the agent cannot tell which one holds, it asks the user, yes or no.";

const SUMMARY = 'nothing is copied in; an agent writes every convention into the project';

const STEPS: FigureStep[] = [
  { text: 'a template, their own documents, or words to remember' },
  { agent: 'a7f2', text: 'took the template through HOW_TO_WRITE_INSTRUCTIONS.md' },
  { agent: 'a7f2', text: 'added python-fastapi.md, together with its line' },
  { agent: 'a7f2', text: 'rewrote python-best-practices.md, where the rule belongs' },
  { agent: 'a7f2', text: 'removed ruby-best-practices.md, together with its line' },
  { agent: 'a7f2', text: 'could not tell which rule wins, so asked the user' },
];

const STOP = {
  library: 0,
  gateFirst: 1,
  added: 2,
  documents: 3,
  gateSecond: 4,
  rewritten: 5,
  said: 6,
  gateThird: 7,
  removed: 8,
  user: 9,
};

const STEP_STOPS = [ABSENT, STOP.gateFirst, STOP.added, STOP.rewritten, STOP.removed, STOP.user];

const NAMES = ['a7f2', '3c9e', 'e41b', '9b05', 'c2d7', '51fa'];

const ADD_STEP = 3;
const REWRITE_STEP = 4;
const REMOVE_STEP = 5;
const ASK_STEP = 6;

const REWRITTEN = 0;
const REMOVED = 1;
const ADDED = 2;

const CONVENTIONS = [
  { trigger: 'when writing Python', file: 'python-best-practices.md' },
  { trigger: 'when writing Ruby', file: 'ruby-best-practices.md' },
  { trigger: 'when adding a FastAPI route', file: 'python-fastapi.md' },
];

const HOW_TO = 'HOW_TO_WRITE_INSTRUCTIONS.md';
const TEMPLATE = 'python-fastapi.md';
const DOCUMENTS = 'style guide, wiki';
const SAID = '“remember: no more Ruby”';
const SAID_HEIGHT = 48;
const RULE_BEFORE = '79 cols';
const RULE_AFTER = '100 cols';

type Layout = {
  width: number;
  height: number;
  library: { caps: Point; at: Point };
  documents: { caps: Point; at: Point };
  said: { caps: Point; at: Point; width: number };
  gate: { at: Point; r: number; label: Point };
  entries: Array<{ to: Point; via: Point }>;
  out: { from: Point; to: Point; via: Point };
  user: Point;
  choice: Point;
  folder: { x: number; y: number; width: number; height: number };
  rows: { x: number; width: number };
  lines: { caps: Point; ys: number[] };
  files: { caps: Point; ys: number[] };
  ruleAt: number;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue' }>;
};

const WIDE_GATE = { x: 378, y: 236 };

const WIDE_PASS = { x: 378, y: 194 };

const WIDE: Layout = {
  width: 940,
  height: 480,
  library: { caps: { x: 18, y: 34 }, at: { x: 18, y: 46 } },
  documents: { caps: { x: 18, y: 154 }, at: { x: 18, y: 166 } },
  said: { caps: { x: 18, y: 274 }, at: { x: 18, y: 286 }, width: 230 },
  gate: { at: WIDE_GATE, r: 76, label: { x: 378, y: 344 } },
  entries: [
    { to: { x: 318, y: 190 }, via: { x: 288, y: 80 } },
    { to: { x: 300, y: 236 }, via: { x: 258, y: 196 } },
    { to: { x: 318, y: 282 }, via: { x: 290, y: 312 } },
  ],
  out: { from: { x: 456, y: 236 }, to: { x: 520, y: 236 }, via: { x: 488, y: 224 } },
  user: { x: 390, y: 410 },
  choice: { x: 422, y: 394 },
  folder: { x: 528, y: 22, width: 398, height: 440 },
  rows: { x: 552, width: 352 },
  lines: { caps: { x: 558, y: 102 }, ys: [118, 164, 210] },
  files: { caps: { x: 558, y: 284 }, ys: [300, 346, 392] },
  ruleAt: 888,
  route: {
    from: { x: 120, y: 140 },
    legs: [
      { to: { x: 220, y: 68 }, via: { x: 200, y: 120 } },
      { to: WIDE_PASS, via: { x: 320, y: 90 } },
      { to: { x: 540, y: 230 }, via: { x: 470, y: 190 } },
      { to: { x: 220, y: 188 }, via: { x: 380, y: 120 } },
      { to: WIDE_PASS, via: { x: 290, y: 180 } },
      { to: { x: 540, y: 320 }, via: { x: 480, y: 250 } },
      { to: { x: 258, y: 310 }, via: { x: 420, y: 400 } },
      { to: WIDE_PASS, via: { x: 280, y: 250 } },
      { to: { x: 540, y: 184 }, via: { x: 470, y: 170 } },
      { to: { x: 530, y: 410 }, via: { x: 560, y: 300 } },
    ],
  },
  pools: [
    { at: { x: 200, y: 240 }, r: 280, colour: 'cyan' },
    { at: { x: 700, y: 240 }, r: 300, colour: 'mint' },
  ],
};

const TALL_GATE = { x: 180, y: 300 };

const TALL_PASS = { x: 180, y: 266 };

const TALL: Layout = {
  width: 360,
  height: 760,
  library: { caps: { x: 16, y: 24 }, at: { x: 16, y: 34 } },
  documents: { caps: { x: 16, y: 106 }, at: { x: 16, y: 116 } },
  said: { caps: { x: 16, y: 188 }, at: { x: 16, y: 198 }, width: 236 },
  gate: { at: TALL_GATE, r: 50, label: { x: 180, y: 374 } },
  entries: [
    { to: { x: 218, y: 264 }, via: { x: 330, y: 150 } },
    { to: { x: 226, y: 276 }, via: { x: 300, y: 210 } },
    { to: { x: 230, y: 290 }, via: { x: 262, y: 262 } },
  ],
  out: { from: { x: 232, y: 304 }, to: { x: 320, y: 396 }, via: { x: 316, y: 318 } },
  user: { x: 306, y: 48 },
  choice: { x: 260, y: 104 },
  folder: { x: 4, y: 390, width: 352, height: 362 },
  rows: { x: 16, width: 328 },
  lines: { caps: { x: 24, y: 446 }, ys: [458, 500, 542] },
  files: { caps: { x: 24, y: 608 }, ys: [620, 662, 704] },
  ruleAt: 340,
  route: {
    from: { x: 300, y: 180 },
    legs: [
      { to: { x: 218, y: 56 }, via: { x: 280, y: 90 } },
      { to: TALL_PASS, via: { x: 300, y: 220 } },
      { to: { x: 330, y: 562 }, via: { x: 320, y: 420 }, tag: 'left' },
      { to: { x: 218, y: 138 }, via: { x: 350, y: 300 } },
      { to: TALL_PASS, via: { x: 280, y: 200 } },
      { to: { x: 330, y: 640 }, via: { x: 350, y: 460 }, tag: 'left' },
      { to: { x: 262, y: 222 }, via: { x: 350, y: 420 } },
      { to: TALL_PASS, via: { x: 250, y: 260 } },
      { to: { x: 330, y: 520 }, via: { x: 300, y: 420 }, tag: 'left' },
      { to: { x: 306, y: 160 }, via: { x: 350, y: 330 } },
    ],
  },
  pools: [
    { at: { x: 160, y: 200 }, r: 240, colour: 'cyan' },
    { at: { x: 180, y: 600 }, r: 260, colour: 'mint' },
  ],
};

interface SourceProps {
  caps: Point;
  label: string;
  order: number;
  children: ReactNode;
}

const Source = ({ caps, label, order, children }: SourceProps) => (
  <Part steps={[1]}>
    <FigureText x={caps.x} y={caps.y} kind='caps' delay={120 + order * 140}>
      {label}
    </FigureText>
    {children}
  </Part>
);

const flowFrom = (at: Point, width: number, height: number): Point => ({ x: at.x + width + 4, y: at.y + height / 2 });

interface SourceFlowProps {
  from: Point;
  layout: Layout;
  order: number;
  owner: Owner;
}

const SourceFlow = ({ from, layout, order, owner }: SourceFlowProps) => {
  const entry = layout.entries[order];
  if (!entry) return null;
  return <Flow from={from} to={entry.to} via={entry.via} owner={owner} phase={order * 500} delay={600 + order * 250} />;
};

const Conventions = ({ layout }: { layout: Layout }) => {
  const { rows, lines, files } = layout;
  const lineOf = (index: number, extra: { isStruck?: boolean; isTyped?: boolean; steps?: number[] }) => {
    const convention = CONVENTIONS[index];
    if (!convention) return null;
    return (
      <TriggerRow
        x={rows.x}
        y={lines.ys[index] ?? 0}
        width={rows.width}
        text={convention.trigger}
        delay={extra.isTyped ? 200 : 300 + index * 80}
        {...extra}
      />
    );
  };
  const fileOf = (index: number, extra: { state?: 'struck'; steps?: number[] }) => {
    const convention = CONVENTIONS[index];
    if (!convention) return null;
    return (
      <FolderRow
        x={rows.x}
        y={files.ys[index] ?? 0}
        width={rows.width}
        name={convention.file}
        owner='project'
        delay={extra.steps ? 500 : 360 + index * 80}
        {...extra}
      />
    );
  };

  return (
    <>
      <FigureText x={lines.caps.x} y={lines.caps.y} kind='path' delay={300}>
        PROJECT.md
      </FigureText>
      <FigureText x={files.caps.x} y={files.caps.y} kind='path' delay={300}>
        conventions/
      </FigureText>
      {lineOf(REWRITTEN, {})}
      {fileOf(REWRITTEN, {})}
      <StepGate until={REMOVE_STEP}>
        {lineOf(REMOVED, {})}
        {fileOf(REMOVED, {})}
      </StepGate>
      <StepGate from={REMOVE_STEP}>
        {lineOf(REMOVED, { isStruck: true, steps: [REMOVE_STEP] })}
        {fileOf(REMOVED, { state: 'struck', steps: [REMOVE_STEP] })}
      </StepGate>
      {lineOf(ADDED, { isTyped: true, steps: [ADD_STEP] })}
      {fileOf(ADDED, { steps: [ADD_STEP] })}
    </>
  );
};

const RuleNote = ({ layout }: { layout: Layout }) => {
  const x = layout.ruleAt - 72;
  const y = (layout.files.ys[REWRITTEN] ?? 0) + 25;
  const look = 'font-code text-[13.5px] font-medium fill-ink/60';
  const rewritten = (
    <text x={x} y={y} className={look}>
      {RULE_AFTER}
    </text>
  );

  return (
    <>
      <StepGate until={REWRITE_STEP}>
        <text x={x} y={y} className={look}>
          {RULE_BEFORE}
        </text>
      </StepGate>
      <StepGate from={REWRITE_STEP}>
        <OnArrivalOr actor='agent' stop={STOP.rewritten} before={rewritten}>
          <Rewrite x={x} y={y} before={RULE_BEFORE} after={RULE_AFTER} size={13.5} className='fill-ink/60' />
        </OnArrivalOr>
      </StepGate>
    </>
  );
};

const Arrivals = ({ layout }: { layout: Layout }) => {
  const { gate, rows, lines, files, choice } = layout;
  const gateEffect = <Ping x={gate.at.x} y={gate.at.y} r={gate.r - 10} />;

  return (
    <>
      <OnArrival actor='agent' stop={STOP.library}>
        <ReadSweep {...layout.library.at} width={fileWidth(TEMPLATE)} height={44} corner={13} />
      </OnArrival>
      <OnArrival actor='agent' stop={STOP.documents}>
        <ReadSweep {...layout.documents.at} width={fileWidth(DOCUMENTS)} height={44} corner={13} />
      </OnArrival>
      <OnArrival actor='agent' stop={STOP.said}>
        <ReadSweep {...layout.said.at} width={layout.said.width} height={SAID_HEIGHT} corner={18} />
      </OnArrival>
      {[STOP.gateFirst, STOP.gateSecond, STOP.gateThird].map(stop => (
        <OnArrival key={stop} actor='agent' stop={stop}>
          {gateEffect}
        </OnArrival>
      ))}
      <OnArrival actor='agent' stop={STOP.added}>
        <Ping x={rows.x + 8} y={(lines.ys[ADDED] ?? 0) + TRIGGER_HEIGHT / 2} r={16} colour='holds' />
        <Ping x={rows.x + 15} y={(files.ys[ADDED] ?? 0) + ROW_HEIGHT / 2} r={16} colour='holds' delay={250} />
      </OnArrival>
      <OnArrival actor='agent' stop={STOP.removed}>
        <Flash x={rows.x} y={lines.ys[REMOVED] ?? 0} width={rows.width} height={TRIGGER_HEIGHT} />
        <Flash x={rows.x} y={files.ys[REMOVED] ?? 0} width={rows.width} height={ROW_HEIGHT} />
      </OnArrival>
      <OnArrival actor='agent' stop={STOP.user}>
        <Ping x={choice.x + 23} y={choice.y + 16} r={20} colour='holds' />
      </OnArrival>
    </>
  );
};

const drawingOf = (layout: Layout) => {
  const { library, documents, said, gate } = layout;
  const libraryWidth = fileWidth(TEMPLATE);
  const documentsWidth = fileWidth(DOCUMENTS);

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      <Source caps={library.caps} label='from the library' order={0}>
        <FileCard x={library.at.x} y={library.at.y} name={TEMPLATE} owner='engine' delay={120} />
        <SourceFlow from={flowFrom(library.at, libraryWidth, 44)} layout={layout} order={0} owner='engine' />
      </Source>
      <Source caps={documents.caps} label='from their documents' order={1}>
        <FileCard x={documents.at.x} y={documents.at.y} name={DOCUMENTS} owner='outside' delay={260} />
        <SourceFlow from={flowFrom(documents.at, documentsWidth, 44)} layout={layout} order={1} owner='outside' />
      </Source>
      <Source caps={said.caps} label='said to remember' order={2}>
        <Sheet x={said.at.x} y={said.at.y} width={said.width} height={SAID_HEIGHT} owner='user' delay={400}>
          <text x={said.at.x + 30} y={said.at.y + 30} className='fill-ink font-text text-[15px] font-medium italic'>
            {SAID}
          </text>
        </Sheet>
        <SourceFlow from={flowFrom(said.at, said.width, SAID_HEIGHT)} layout={layout} order={2} owner='user' />
      </Source>
      <Part steps={[2]}>
        <Gate x={gate.at.x} y={gate.at.y} r={gate.r} lines={['written in,', 'never copied']} delay={100} />
        <FigureText x={gate.label.x} y={gate.label.y} kind='path' anchor='middle' delay={250}>
          {HOW_TO}
        </FigureText>
        <Flow {...layout.out} owner='agent' delay={700} />
      </Part>
      <Part steps={[ASK_STEP]}>
        <User x={layout.user.x} y={layout.user.y} label='the user' delay={100} />
        <Choice x={layout.choice.x} y={layout.choice.y} delay={300} />
      </Part>
      <FolderCard {...layout.folder} name='_rusu/' delay={200} steps={[1]}>
        <Conventions layout={layout} />
        <RuleNote layout={layout} />
      </FolderCard>
      <Arrivals layout={layout} />
      <Actor id='agent' route={layout.route} stepStops={STEP_STOPS} names={NAMES} />
    </>
  );
};

export const WhereItComesFrom = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
  />
);
