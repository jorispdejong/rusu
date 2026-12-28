import { cn } from '@rusu/ui/class-names';

import { DiffLines, diffHeight } from '@/figure/acts/diff-lines';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { PopCheck, ReadSweep } from '@/figure/drawings/effects';
import { Comet } from '@/figure/drawings/flow';
import { Commit, HoldsRing, Rail } from '@/figure/drawings/history';
import { Pools } from '@/figure/drawings/pool';
import { Sheet, type SheetLine } from '@/figure/drawings/sheet';
import { LINE_CORNER, SHEET_HEAD, lineBoxes } from '@/figure/drawings/sheet-layout';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { FADE, at } from '@/figure/look/motion';
import { Part } from '@/figure/player/part';
import { StepGate } from '@/figure/player/step-gate';

import { DriftingSentence } from './drifting-sentence';
import { RecordPill } from './record-pill';
import { CODE_HEIGHT, type Layout, TALL, WIDE } from './staying-true-scene';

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

const LINES: SheetLine[] = [{ text: '' }, { text: 'a file in the trash never appears in search' }];

const CODE = 'src/upload.ts';

const CODE_LINES = { kept: 'checkSize(file)', added: 'checkType(file)' };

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
      <Pools pools={layout.pools} />
      <Sheet {...sheet} name='UPLOADS.md' owner='project' lines={LINES} delay={150}>
        <g className={FADE} style={at(240)}>
          <DriftingSentence line={line} />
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
        <ReadSweep x={line.x} y={line.y} width={line.width} height={line.height} corner={LINE_CORNER} />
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
