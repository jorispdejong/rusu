import { cn } from '@rusu/ui/class-names';

import { DiffLines, diffHeight } from '@/figure/acts/diff-lines';
import { FlipMark, Mark } from '@/figure/acts/flip';
import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT, type Route } from '@/figure/agent/route';
import { PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Comet } from '@/figure/drawings/flow';
import { Commit, HoldsRing, Rail } from '@/figure/drawings/history';
import { Pool } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { type LineBox, SHEET_HEAD, type SheetSpot, lineBoxes } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import type { Point } from '@/figure/look/point';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';

const LABEL =
  'A manual, UPLOADS.md, and the code it describes, src/upload.ts, tied by a record of the commit at which the two last agreed, 4e1c. The sentence "files are checked for size" holds. The code moves on at commit 9a07 and checks the type of a file as well. The sentence still reads as right, but the record flags it as stale, and it is marked stale. An agent finds the flag, strikes the sentence and rewrites it as "files are checked for size and type", then records commit 9a07. The manual holds again.';

const SUMMARY = 'a wrong manual reads like a right one; a record turns drift into a flag';

const STEPS: FigureStep[] = [
  { text: 'UPLOADS.md and src/upload.ts agree at commit 4e1c' },
  { text: 'the code moved on at commit 9a07, and checks the type too' },
  { text: 'the record flagged the sentence as stale; it still reads as right' },
  { agent: 'a7f2', text: 'found the flag, and rewrote the sentence in the same session' },
  { agent: 'a7f2', text: 'recorded commit 9a07; the manual holds again' },
];

const AGENT_STOPS = [ABSENT, ABSENT, ABSENT, 0, 1];

const OLD = 'files are checked for size';

const NEW = 'files are checked for size and type';

const LINES: SheetLine[] = [{ text: '' }, { text: 'a file in the trash never appears in search' }];

const CODE = 'src/upload.ts';

const CODE_LINES = { kept: 'checkSize(file)', added: 'checkType(file)' };

const PILL_HEIGHT = 34;

const TEXT_INSET = 26;

const BASELINE = 21;

const MARK_DROP = 16;

const SENTENCE = 'fill-ink/85 font-text text-[14px] font-medium';

type Layout = {
  width: number;
  height: number;
  sheet: SheetSpot;
  code: SheetSpot;
  codeNote: Point;
  tie: { from: Point; to: Point };
  pill: Point;
  check: Point;
  recordCaps: { at: Point; anchor: 'start' | 'middle' };
  rail: { x: number; y: number; width: number; first: number; second: number };
  commitsCaps: Point;
  route: Route;
  pools: Array<{ at: Point; r: number; colour: 'mint' | 'cyan' | 'blue'; strength: number }>;
};

const CODE_HEIGHT = SHEET_HEAD + 10 + diffHeight(2) + 12;

const WIDE: Layout = {
  width: 940,
  height: 420,
  sheet: { x: 36, y: 60, width: 400 },
  code: { x: 680, y: 60, width: 240 },
  codeNote: { x: 800, y: 60 + CODE_HEIGHT + 26 },
  tie: { from: { x: 444, y: 140 }, to: { x: 672, y: 140 } },
  pill: { x: 550, y: 140 },
  check: { x: 648, y: 140 },
  recordCaps: { at: { x: 550, y: 104 }, anchor: 'middle' },
  rail: { x: 120, y: 330, width: 700, first: 170, second: 470 },
  commitsCaps: { x: 36, y: 335 },
  route: {
    from: { x: -60, y: 270 },
    legs: [
      { to: { x: 480, y: 212 }, via: { x: 300, y: 300 } },
      { to: { x: 550, y: 196 }, via: { x: 506, y: 222 } },
    ],
    exit: { x: 560, y: 480 },
    exitVia: { x: 640, y: 280 },
  },
  pools: [
    { at: { x: 236, y: 170 }, r: 280, colour: 'cyan', strength: 0.6 },
    { at: { x: 620, y: 180 }, r: 300, colour: 'mint', strength: 1 },
  ],
};

const TALL: Layout = {
  width: 360,
  height: 640,
  sheet: { x: 8, y: 26, width: 344 },
  code: { x: 70, y: 378, width: 220 },
  codeNote: { x: 180, y: 378 + CODE_HEIGHT + 24 },
  tie: { from: { x: 180, y: 192 }, to: { x: 180, y: 370 } },
  pill: { x: 180, y: 290 },
  check: { x: 280, y: 290 },
  recordCaps: { at: { x: 194, y: 250 }, anchor: 'start' },
  rail: { x: 40, y: 580, width: 280, first: 70, second: 210 },
  commitsCaps: { x: 16, y: 552 },
  route: {
    from: { x: -50, y: 330 },
    legs: [
      { to: { x: 50, y: 290 }, via: { x: 0, y: 330 } },
      { to: { x: 304, y: 330 }, via: { x: 180, y: 360 }, tag: 'left' },
    ],
    exit: { x: 410, y: 330 },
    exitVia: { x: 350, y: 300 },
  },
  pools: [
    { at: { x: 180, y: 140 }, r: 240, colour: 'cyan', strength: 0.6 },
    { at: { x: 180, y: 420 }, r: 240, colour: 'mint', strength: 1 },
  ],
};

interface RecordPillProps {
  at: Point;
  text: string;
  isStale?: boolean;
}

const pillWidth = (text: string): number => text.length * 8.1 + 36;

const RecordPill = ({ at: point, text, isStale = false }: RecordPillProps) => {
  const width = pillWidth(text);

  return (
    <g>
      <rect
        x={point.x - width / 2}
        y={point.y - PILL_HEIGHT / 2}
        width={width}
        height={PILL_HEIGHT}
        rx={PILL_HEIGHT / 2}
        strokeWidth='1.5'
        className={cn('fill-surface', isStale ? 'stroke-coral' : 'stroke-mint')}
      />
      <circle cx={point.x - width / 2 + 16} cy={point.y} r='4' className={isStale ? 'fill-coral' : 'fill-mint'} />
      <text
        x={point.x + 7}
        y={point.y + 5}
        textAnchor='middle'
        className='fill-ink font-code text-[13.5px] font-medium'
      >
        {text}
      </text>
    </g>
  );
};

interface SentenceProps {
  line: LineBox;
}

const Sentence = ({ line }: SentenceProps) => {
  const x = line.x + TEXT_INSET;
  const y = line.y + BASELINE;
  const mark = { x: line.x + line.width - 17, y: line.y + MARK_DROP };

  return (
    <g>
      <StepGate until={4}>
        <text x={x} y={y} className={SENTENCE}>
          {OLD}
        </text>
      </StepGate>
      <OnStep at={[4]}>
        <Rewrite x={x} y={y} before={OLD} after={NEW} look='text' delay={250} className='fill-ink/85' />
      </OnStep>
      <StepGate from={5}>
        <text x={x} y={y} className={SENTENCE}>
          {NEW}
        </text>
      </StepGate>
      <StepGate until={3}>
        <Mark {...mark} kind='holds' />
      </StepGate>
      <OnStep at={[3]}>
        <FlipMark {...mark} from='holds' to='stale' delay={500} />
      </OnStep>
      <OnStep at={[4]}>
        <Mark {...mark} kind='stale' />
      </OnStep>
      <OnStep at={[5]}>
        <FlipMark {...mark} from='stale' to='holds' delay={300} />
      </OnStep>
      <StepGate from={6}>
        <Mark {...mark} kind='holds' />
      </StepGate>
    </g>
  );
};

const drawingOf = (layout: Layout) => {
  const { sheet, code, tie, rail } = layout;
  const [line] = lineBoxes(sheet, LINES);
  if (!line) return null;
  const agreed = { x: rail.x + rail.first, y: rail.y };
  const moved = { x: rail.x + rail.second, y: rail.y };
  const tieD = `M ${tie.from.x} ${tie.from.y} L ${tie.to.x} ${tie.to.y}`;
  const diff = { x: code.x + 16, width: code.width - 32 };
  const diffTop = code.y + SHEET_HEAD + 10;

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
      <Sheet {...sheet} name='UPLOADS.md' owner='project' lines={LINES} delay={150}>
        <g className={FADE} style={at(240)}>
          <Sentence line={line} />
        </g>
      </Sheet>
      <Sheet {...code} height={CODE_HEIGHT} name={CODE} owner='project' delay={400}>
        <DiffLines
          x={diff.x}
          y={diffTop}
          width={diff.width}
          lines={[{ kind: 'keep', text: CODE_LINES.kept }]}
          delay={500}
        />
        <Part steps={[2]}>
          <DiffLines
            x={diff.x}
            y={diffTop + diffHeight(1)}
            width={diff.width}
            lines={[{ kind: 'add', text: CODE_LINES.added }]}
            delay={300}
          />
        </Part>
      </Sheet>
      <FigureText x={layout.codeNote.x} y={layout.codeNote.y} kind='note' anchor='middle' delay={600}>
        the code it describes
      </FigureText>
      <Part steps={[1, 3, 5]}>
        <path
          d={tieD}
          fill='none'
          strokeWidth='2'
          strokeDasharray='2 6'
          strokeLinecap='round'
          className={cn('stroke-ink/35', FADE)}
          style={at(700)}
        />
        <Comet d={tieD} colour='var(--color-mint)' width={1.5} delay={1500} periodMs={3600} />
        <FigureText
          x={layout.recordCaps.at.x}
          y={layout.recordCaps.at.y}
          kind='caps'
          anchor={layout.recordCaps.anchor}
          className='fill-ink/60'
          delay={800}
        >
          the record
        </FigureText>
        <g className={FADE} style={at(900)}>
          <StepGate
            from={5}
            otherwise={
              <StepGate from={3} otherwise={<RecordPill at={layout.pill} text='agreed at 4e1c' />}>
                <RecordPill at={layout.pill} text='stale since 9a07' isStale />
              </StepGate>
            }
          >
            <RecordPill at={layout.pill} text='agreed at 9a07' />
          </StepGate>
        </g>
      </Part>
      <Part steps={[1, 2, 5]}>
        <FigureText x={layout.commitsCaps.x} y={layout.commitsCaps.y} kind='caps' className='fill-ink/60' delay={600}>
          commits
        </FigureText>
        <Rail d={`M ${rail.x} ${rail.y} H ${rail.x + rail.width}`} delay={600} />
        <Commit {...agreed} label='4e1c' delay={800} />
        <StepGate until={2}>
          <HoldsRing {...agreed} delay={1000} />
        </StepGate>
        <StepGate from={2}>
          <Commit {...moved} kind='changed' label='9a07' delay={300} />
        </StepGate>
        <StepGate from={5}>
          <HoldsRing {...moved} delay={600} />
        </StepGate>
      </Part>
      <OnArrival actor='keeper' stop={0}>
        <ReadSweep x={line.x} y={line.y} width={line.width} height={line.height} corner={11} />
      </OnArrival>
      <OnArrival actor='keeper' stop={1}>
        <PopCheck x={layout.check.x} y={layout.check.y} delay={200} />
      </OnArrival>
      <Actor id='keeper' route={layout.route} stepStops={AGENT_STOPS} names={['a7f2']} />
    </>
  );
};

export const StayingTrue = () => (
  <Figure
    label={LABEL}
    summary={SUMMARY}
    steps={STEPS}
    wide={{ width: WIDE.width, height: WIDE.height, drawing: drawingOf(WIDE) }}
    tall={{ width: TALL.width, height: TALL.height, drawing: drawingOf(TALL) }}
    isNarrated={false}
  />
);
