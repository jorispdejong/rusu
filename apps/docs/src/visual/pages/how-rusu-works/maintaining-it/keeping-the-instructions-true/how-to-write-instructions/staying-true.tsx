import { cn } from '@rusu/ui/class-names';

import { Actor } from '@/figure/actor';
import { OnArrival } from '@/figure/arrivals';
import { DiffLines, diffHeight } from '@/figure/diff-lines';
import { PopCheck, ReadSweep } from '@/figure/effects';
import { Figure } from '@/figure/figure';
import { FigureText } from '@/figure/figure-text';
import { FlipMark, Mark } from '@/figure/flip';
import { Comet, Track } from '@/figure/flow';
import { FADE, at } from '@/figure/motion';
import { Part } from '@/figure/part';
import type { Point } from '@/figure/point';
import { Pool } from '@/figure/pool';
import { Rewrite } from '@/figure/rewrite';
import { ABSENT, type Route, legPaths } from '@/figure/route';
import { Sheet, type SheetLine } from '@/figure/sheet';
import { type LineBox, SHEET_HEAD, type SheetSpot, lineBoxes } from '@/figure/sheet-layout';
import { OnStep, StepGate } from '@/figure/step-gate';
import type { FigureStep } from '@/figure/step-rail';
import { type Moment, Timeline } from '@/figure/timeline';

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
  timeline: { x: number; y: number; width: number; first: number; second: number };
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
  timeline: { x: 120, y: 330, width: 700, first: 170, second: 470 },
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
  timeline: { x: 40, y: 580, width: 280, first: 70, second: 210 },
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

const timelineOf = (layout: Layout, phase: 'agreed' | 'moved' | 'holds'): Moment[] => [
  { offset: layout.timeline.first, label: '4e1c', holds: phase === 'agreed' },
  { offset: layout.timeline.second, label: '9a07', isAhead: phase === 'agreed', holds: phase === 'holds' },
];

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
  const { sheet, code, tie, timeline } = layout;
  const [line] = lineBoxes(sheet, LINES);
  if (!line) return null;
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
        <StepGate
          from={5}
          otherwise={
            <StepGate
              from={2}
              otherwise={<Timeline {...timeline} moments={timelineOf(layout, 'agreed')} delay={700} />}
            >
              <Timeline {...timeline} moments={timelineOf(layout, 'moved')} delay={700} />
            </StepGate>
          }
        >
          <Timeline {...timeline} moments={timelineOf(layout, 'holds')} delay={700} />
        </StepGate>
      </Part>
      <OnArrival actor='keeper' stop={0}>
        <ReadSweep x={line.x} y={line.y} width={line.width} height={line.height} corner={11} />
      </OnArrival>
      <OnArrival actor='keeper' stop={1}>
        <PopCheck x={layout.check.x} y={layout.check.y} delay={200} />
      </OnArrival>
      <Track d={legPaths(layout.route).join(' ')} owner='agent' comets={1} periodMs={8000} isDashed delay={1000} />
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
  />
);
