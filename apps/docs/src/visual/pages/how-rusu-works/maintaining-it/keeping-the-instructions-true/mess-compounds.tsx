import { FlipMark, Mark } from '@/figure/acts/flip';
import { Rewrite } from '@/figure/acts/rewrite';
import { Travel } from '@/figure/acts/travel';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { Ping, PopCheck } from '@/figure/drawings/effects';
import { Flow } from '@/figure/drawings/flow';
import { Pool, type PoolColour } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { sheetHeight } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';

import { AtRest } from './at-rest';

const LABEL =
  'Mess compounds. users.ts holds one careless line, user: any. An agent writes orders.ts and carts.ts next to it and copies its shape, the careless line too. Later files are written next to those copies and copy them, until seven files carry the careless line. If users.ts is kept true instead, it sets a careful precedent, and every file written after it copies the care.';

const SUMMARY = 'every file copies the files beside it, so care and mess both compound';

const STEPS: FigureStep[] = [
  { text: 'users.ts holds one careless line, user: any' },
  { agent: 'a7f2', text: 'wrote orders.ts and carts.ts next to it, and copied its shape' },
  { agent: 'a7f2', text: 'wrote four more files, each a copy of a copy' },
  { text: 'seven files carry the careless line, and the next file copies one of them' },
  { agent: 'a7f2', text: 'kept users.ts true, so the precedent is careful' },
  { agent: 'a7f2', text: 'wrote the same files next to it, and every copy took the care' },
];

const LAST_STEP = STEPS.length;

const fromStep = (first: number): number[] =>
  Array.from({ length: LAST_STEP - first + 1 }, (_, index) => first + index);

const CAREFUL_FROM = 5;

const WRITER_STOPS = [ABSENT, 1, 2, 2, 0, 2];

const WRITER_NAMES = ['a7f2', '3c9e', 'e41b', '9b05'];

type ProjectFile = { name: string; careless: string; careful: string; parent: number; generation: number };

const FILES: ProjectFile[] = [
  { name: 'users.ts', careless: 'user: any', careful: 'user: User', parent: -1, generation: 0 },
  { name: 'orders.ts', careless: 'order: any', careful: 'order: Order', parent: 0, generation: 1 },
  { name: 'carts.ts', careless: 'cart: any', careful: 'cart: Cart', parent: 0, generation: 1 },
  { name: 'items.ts', careless: 'item: any', careful: 'item: Item', parent: 1, generation: 2 },
  { name: 'taxes.ts', careless: 'tax: any', careful: 'tax: Tax', parent: 1, generation: 2 },
  { name: 'promos.ts', careless: 'promo: any', careful: 'promo: Promo', parent: 2, generation: 2 },
  { name: 'bills.ts', careless: 'bill: any', careful: 'bill: Bill', parent: 2, generation: 2 },
];

const SHEET_HEIGHT = sheetHeight({ x: 0, y: 0, width: 200 }, [{ text: 'user: any', kind: 'mono' }]);

const MARK_INSET = 24;

const MARK_DROP = 26;

const GENERATION_DELAY = 900;

const LINE_INSET = 30;

const LINE_BASELINE = 76;

const SEED_LINE = 'fill-ink font-code text-[14px] font-medium';

type CountPlace = Point & { anchor: 'start' | 'middle' };

type Layout = {
  width: number;
  height: number;
  sheetWidth: number;
  files: Point[];
  flows: Array<{ from: Point; to: Point; via?: Point }>;
  captions: Array<{ at: Point; text: string; step: number }>;
  count: CountPlace;
  writer: Route;
  pools: Array<{ at: Point; r: number; colour: PoolColour }>;
};

const WIDE_SHEET = 196;

const WIDE_FILES: Point[] = [
  { x: 40, y: 230 },
  { x: 372, y: 117 },
  { x: 372, y: 343 },
  { x: 704, y: 64 },
  { x: 704, y: 170 },
  { x: 704, y: 290 },
  { x: 704, y: 396 },
];

const sideways = (files: Point[], width: number) =>
  FILES.slice(1).map(file => {
    const parent = files[file.parent] ?? { x: 0, y: 0 };
    const child = files[FILES.indexOf(file)] ?? { x: 0, y: 0 };
    const from = { x: parent.x + width, y: parent.y + SHEET_HEIGHT / 2 };
    const to = { x: child.x, y: child.y + SHEET_HEIGHT / 2 };
    return { from, to, via: { x: from.x + (to.x - from.x) * 0.55, y: to.y } };
  });

const WIDE: Layout = {
  width: 940,
  height: 500,
  sheetWidth: WIDE_SHEET,
  files: WIDE_FILES,
  flows: sideways(WIDE_FILES, WIDE_SHEET),
  captions: [
    { at: { x: 40, y: 212 }, text: 'the precedent', step: 1 },
    { at: { x: 372, y: 99 }, text: 'copies', step: 2 },
    { at: { x: 704, y: 46 }, text: 'copies of copies', step: 3 },
  ],
  count: { x: 40, y: 92, anchor: 'start' },
  writer: {
    from: { x: 138, y: 540 },
    legs: [
      { to: { x: 138, y: 362 }, via: { x: 120, y: 450 } },
      { to: { x: 304, y: 278 }, via: { x: 250, y: 370 } },
      { to: { x: 636, y: 278 }, via: { x: 470, y: 300 } },
    ],
    exit: { x: 636, y: 560 },
    exitVia: { x: 650, y: 420 },
  },
  pools: [
    { at: { x: 138, y: 278 }, r: 240, colour: 'mint' },
    { at: { x: 560, y: 250 }, r: 300, colour: 'cyan' },
  ],
};

const TALL_SHEET = 156;

const TALL_FILES: Point[] = [
  { x: 102, y: 56 },
  { x: 20, y: 210 },
  { x: 184, y: 210 },
  { x: 20, y: 366 },
  { x: 20, y: 488 },
  { x: 184, y: 366 },
  { x: 184, y: 488 },
];

const below = (parent: Point, child: Point, shift: number) => ({
  from: { x: parent.x + TALL_SHEET / 2 + shift, y: parent.y + SHEET_HEIGHT },
  to: { x: child.x + TALL_SHEET / 2, y: child.y },
});

const around = (parent: Point, child: Point, edge: number) => {
  const side = edge < parent.x ? parent.x : parent.x + TALL_SHEET;
  return {
    from: { x: side, y: parent.y + SHEET_HEIGHT * 0.7 },
    to: { x: side, y: child.y + SHEET_HEIGHT / 2 },
    via: { x: edge, y: (parent.y + child.y + SHEET_HEIGHT) / 2 + 20 },
  };
};

const tallFile = (index: number): Point => TALL_FILES[index] ?? { x: 0, y: 0 };

const TALL: Layout = {
  width: 360,
  height: 690,
  sheetWidth: TALL_SHEET,
  files: TALL_FILES,
  flows: [
    below(tallFile(0), tallFile(1), -30),
    below(tallFile(0), tallFile(2), 30),
    below(tallFile(1), tallFile(3), 0),
    around(tallFile(1), tallFile(4), 6),
    below(tallFile(2), tallFile(5), 0),
    around(tallFile(2), tallFile(6), 354),
  ],
  captions: [],
  count: { x: 180, y: 632, anchor: 'middle' },
  writer: {
    from: { x: 60, y: 740 },
    legs: [
      { to: { x: 62, y: 104 }, via: { x: 12, y: 300 }, tag: 'above' },
      { to: { x: 180, y: 181 }, via: { x: 120, y: 190 } },
      { to: { x: 180, y: 336 }, via: { x: 200, y: 260 } },
    ],
    exit: { x: 420, y: 336 },
    exitVia: { x: 300, y: 330 },
  },
  pools: [
    { at: { x: 180, y: 104 }, r: 200, colour: 'mint' },
    { at: { x: 180, y: 430 }, r: 260, colour: 'cyan' },
  ],
};

interface FileSheetProps {
  at: Point;
  width: number;
  file: ProjectFile;
  isCareful: boolean;
}

const FileSheet = ({ at, width, file, isCareful }: FileSheetProps) => (
  <Sheet
    x={at.x}
    y={at.y}
    width={width}
    owner='project'
    name={file.name}
    lines={[{ text: isCareful ? file.careful : file.careless, kind: 'mono' }]}
  >
    <Mark x={at.x + width - MARK_INSET} y={at.y + MARK_DROP} kind={isCareful ? 'holds' : 'stale'} />
  </Sheet>
);

const markOf = (layout: Layout, index: number): Point => {
  const at = layout.files[index] ?? { x: 0, y: 0 };
  return { x: at.x + layout.sheetWidth - MARK_INSET, y: at.y + MARK_DROP };
};

interface GenerationProps {
  layout: Layout;
  generation: number;
  isCareful: boolean;
  delay: number;
}

const Generation = ({ layout, generation, isCareful, delay }: GenerationProps) => (
  <>
    {FILES.map((file, index) => {
      if (file.generation !== generation) return null;
      const at = layout.files[index];
      const parent = layout.files[file.parent];
      const flow = layout.flows[index - 1];
      if (!at || !parent || !flow) return null;
      return (
        <g key={file.name}>
          <Flow {...flow} owner='project' phase={index * 400} delay={delay + 200} />
          <Travel from={parent} to={at} delay={delay + (index % 2) * 160}>
            <FileSheet at={at} width={layout.sheetWidth} file={file} isCareful={isCareful} />
          </Travel>
        </g>
      );
    })}
  </>
);

const GhostCopies = ({ layout, generation }: { layout: Layout; generation: number }) => (
  <>
    {FILES.map((file, index) => {
      if (file.generation !== generation) return null;
      const at = layout.files[index];
      const parent = layout.files[file.parent];
      const mark = markOf(layout, index);
      if (!at || !parent) return null;
      return (
        <g key={file.name} aria-hidden='true'>
          <g style={{ animation: 'figure-flash 1700ms ease-out both' }}>
            <Travel from={parent} to={at} delay={(index % 2) * 160}>
              <rect
                x={at.x}
                y={at.y}
                width={layout.sheetWidth}
                height={SHEET_HEIGHT}
                rx='20'
                strokeWidth='2'
                className='fill-mint/12 stroke-mint'
              />
            </Travel>
          </g>
          <PopCheck x={mark.x} y={mark.y} delay={1100 + (index % 2) * 160} />
        </g>
      );
    })}
  </>
);

interface CountLineProps {
  at: CountPlace;
  count: string;
  note: string;
}

const CountLine = ({ at, count, note }: CountLineProps) => (
  <g>
    <text
      x={at.x}
      y={at.y}
      textAnchor={at.anchor}
      className='fill-ink font-display text-[26px] font-semibold tracking-[-0.02em]'
    >
      {count}
    </text>
    <FigureText x={at.x} y={at.y + 26} kind='note' anchor={at.anchor}>
      {note}
    </FigureText>
  </g>
);

const drawingOf = (layout: Layout) => {
  const seed = layout.files[0] ?? { x: 0, y: 0 };
  const seedFile = FILES[0];
  const seedMark = markOf(layout, 0);
  const seedLine = { x: seed.x + LINE_INSET, y: seed.y + LINE_BASELINE };
  if (!seedFile) return null;

  return (
    <>
      {layout.pools.map(pool => (
        <Pool key={pool.colour} cx={pool.at.x} cy={pool.at.y} r={pool.r} colour={pool.colour} />
      ))}
      {layout.captions.map(caption => (
        <Part key={caption.text} steps={fromStep(caption.step)}>
          <FigureText x={caption.at.x} y={caption.at.y} kind='caps'>
            {caption.text}
          </FigureText>
        </Part>
      ))}
      <StepGate at={[1]}>
        <CountLine at={layout.count} count='1' note='file carries the careless line' />
      </StepGate>
      <StepGate at={[2]}>
        <CountLine at={layout.count} count='1 → 3' note='files carry the careless line' />
      </StepGate>
      <StepGate at={[3, 4]}>
        <CountLine at={layout.count} count='1 → 3 → 7' note='files carry the careless line' />
      </StepGate>
      <StepGate from={6}>
        <CountLine at={layout.count} count='1 → 3 → 7' note='files carry the care' />
      </StepGate>
      <Part steps={[2, 3, 4]} until={CAREFUL_FROM}>
        <Generation layout={layout} generation={1} isCareful={false} delay={0} />
      </Part>
      <Part steps={[3, 4]} until={CAREFUL_FROM}>
        <Generation layout={layout} generation={2} isCareful={false} delay={0} />
      </Part>
      <Part steps={[6]}>
        <Generation layout={layout} generation={1} isCareful delay={0} />
        <Generation layout={layout} generation={2} isCareful delay={GENERATION_DELAY} />
        <AtRest>
          <OnArrival actor='writer' stop={1}>
            <GhostCopies layout={layout} generation={1} />
          </OnArrival>
          <OnArrival actor='writer' stop={2}>
            <GhostCopies layout={layout} generation={2} />
          </OnArrival>
        </AtRest>
      </Part>
      <Part steps={fromStep(1)}>
        <Sheet
          x={seed.x}
          y={seed.y}
          width={layout.sheetWidth}
          owner='project'
          name={seedFile.name}
          hasGlow
          height={SHEET_HEIGHT}
        >
          <StepGate
            from={CAREFUL_FROM}
            otherwise={
              <text x={seedLine.x} y={seedLine.y} className={SEED_LINE}>
                {seedFile.careless}
              </text>
            }
          >
            <Part steps={fromStep(CAREFUL_FROM)}>
              <Rewrite x={seedLine.x} y={seedLine.y} before={seedFile.careless} after={seedFile.careful} />
            </Part>
          </StepGate>
          <Part steps={[1, 2, 3, 4]} until={CAREFUL_FROM}>
            <Mark x={seedMark.x} y={seedMark.y} kind='stale' />
          </Part>
          <Part steps={fromStep(CAREFUL_FROM)}>
            <FlipMark x={seedMark.x} y={seedMark.y} from='stale' to='holds' delay={300} />
          </Part>
        </Sheet>
      </Part>
      <OnStep at={[4]}>
        {FILES.map((file, index) => {
          const mark = markOf(layout, index);
          return <Ping key={file.name} x={mark.x} y={mark.y} r={11} delay={(file.generation * 3 + index) * 70} />;
        })}
      </OnStep>
      <Actor id='writer' route={layout.writer} stepStops={WRITER_STOPS} names={WRITER_NAMES} />
    </>
  );
};

export const MessCompounds = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
