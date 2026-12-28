import { FlipMark, Mark } from '@/figure/acts/flip';
import { Rewrite } from '@/figure/acts/rewrite';
import { Actor } from '@/figure/agent/actor';
import { OnArrival } from '@/figure/agent/arrivals';
import { ABSENT } from '@/figure/agent/route';
import { Ping } from '@/figure/drawings/effects';
import { Pools } from '@/figure/drawings/pool';
import { Sheet } from '@/figure/drawings/sheet';
import { Figure } from '@/figure/frame/figure';
import type { FigureStep } from '@/figure/frame/step-rail';
import { FigureText } from '@/figure/look/figure-text';
import { Part } from '@/figure/player/part';
import { OnStep, StepGate } from '@/figure/player/step-gate';
import { stepsFrom } from '@/figure/player/step-sequence';
import { AGENT_NAMES } from '@/visual/pages/for-humans/example';

import { AtRest } from './at-rest';
import { Generation, GhostCopies } from './file-copies';
import { type CountPlace, FILES, type Layout, SHEET_HEIGHT, TALL, WIDE, markOf } from './mess-compounds-scene';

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

const CAREFUL_FROM = 5;

const WRITER_STOPS = [ABSENT, 1, 2, 2, 0, 2];

const GENERATION_DELAY = 900;

const LINE_INSET = 30;

const LINE_BASELINE = 76;

const SEED_LINE = 'fill-ink font-code text-[14px] font-medium';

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
      <Pools pools={layout.pools} />
      {layout.captions.map(caption => (
        <Part key={caption.text} steps={stepsFrom(caption.step, LAST_STEP)}>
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
        <Generation layout={layout} generation={1} isCareful={false} />
      </Part>
      <Part steps={[3, 4]} until={CAREFUL_FROM}>
        <Generation layout={layout} generation={2} isCareful={false} />
      </Part>
      <Part steps={[6]}>
        <Generation layout={layout} generation={1} isCareful />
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
      <Part steps={stepsFrom(1, LAST_STEP)}>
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
            <Part steps={stepsFrom(CAREFUL_FROM, LAST_STEP)}>
              <Rewrite x={seedLine.x} y={seedLine.y} before={seedFile.careless} after={seedFile.careful} />
            </Part>
          </StepGate>
          <Part steps={[1, 2, 3, 4]} until={CAREFUL_FROM}>
            <Mark x={seedMark.x} y={seedMark.y} kind='stale' />
          </Part>
          <Part steps={stepsFrom(CAREFUL_FROM, LAST_STEP)}>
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
      <Actor id='writer' route={layout.writer} stepStops={WRITER_STOPS} names={AGENT_NAMES} />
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
